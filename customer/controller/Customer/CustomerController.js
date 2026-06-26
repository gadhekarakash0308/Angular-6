// Dependencies

var Promise = require('promise');
var customerModel = require('../../models/Customer_Master');
var paymentModel = require('../../models/Payment_History');
var CONSTANTS = require('../../utilities/Constant').CONSTANTS;
var InternalReqModel = require('../../models/Internal_Request');
var UserModel = require('../../models/User_Login_Master');
var ActionModel = require('../../models/User_Action');
var FeedbackModel = require('../../models/Feedback_Master');
var CustomerReferModel = require('../../models/Customer_Refer');
var NotificationModel = require('../../models/Notification_Master');

var mail = require('../../email/email').sendeMail;
var _ = require('lodash');
var QRCode = require('qrcode');
//var twilio = require('twilio');
const crypto = require("crypto");
var CONSTANTS = require('../../utilities/Constant').CONSTANTS;


function CustomerController() { }

CustomerController.prototype.getUserActions = function (userDetail) {
    return new Promise(function (resolve, reject) {
        UserModel.findOne({ 'username': userDetail.username }, function (err, user) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                console.log('user');
                ActionModel.find({ access: { $in: [user ? user.role : ''] } }, function (err, list) {
                    if (err) {
                        console.log('Error fetching branch');
                        reject(err);
                    } else {
                        resolve({
                            list: _.map(list, function (o) {
                                return { class: o.class, routerLink: o.routerLink, toolTip: o.toolTip }
                            }), user: {
                                name: user.name,
                                username: user.username,
                                customerId: user['_id'],
                                ro: user.role,
                                contact: user.contact
                            }
                        });
                    }
                })
            }
        })
    })
}

CustomerController.prototype.getCustomerInfo = function (user) {
    return new Promise(function (resolve, reject) {
        customerModel.find({ username: user.username }, function (err, customerObj) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                if (customerObj[0] && customerObj[0].address) {
                    resolve(customerObj[0]);
                } else if (customerObj[0]) {
                    customerObj[0].address = { houseNumber: "" };
                    resolve(customerObj[0]);
                }
            }
        });
    });
};

CustomerController.prototype.getCustomerData = function (user) {
    console.log(user)
    return new Promise(function (resolve, reject) {
        customerModel.findOne({ customerId: user.customerId }, function (err, customerObj) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                resolve(customerObj);
            }
        });
    });
};

CustomerController.prototype.getCustomerList = function (user) {
    //console.log(user)    
    return new Promise(function (resolve, reject) {
        customerModel.find({}, function (err, customerObj) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                resolve(customerObj);
            }
        });
    });
};

CustomerController.prototype.getNotifyList = function (user) {
    return new Promise(function (resolve, reject) {
        console.log('user', user);
        NotificationModel.findOne({ customerId: user.customerId }, function (err, customerObj) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                if (customerObj)
                    resolve(customerObj.notification.reverse());
                else {
                    resolve({ message: 'Error fetching branch' });
                }
            }
        });
    });
};

CustomerController.prototype.getMyPlans = function (user) {
    console.log(user.body)
    return new Promise(function (resolve, reject) {
        customerModel.find({ customerId: user.body.customerId }, function (err, external) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {

                InternalReqModel.find({ customerId: user.body.customerId }, function (err, internal) {
                    if (err) {
                        console.log('Error fetching branch');
                        resolve(err);
                    } else {
                        const externalReq = external && external[0] && external[0].vehicle ? external[0].vehicle : [];
                        const temp = internal && internal ? internal : [];
                        var internalReq = [];
                        _.each(temp, (obj) => {
                            _.each(obj.subscription, (intObj) => {
                                internalReq.push(intObj);
                            })
                        })
                        const response = { externalReq, internalReq }
                        resolve(response);
                    }
                });
            }
        });
    });
};

CustomerController.prototype.updateWalletOffer = function (user, username) {
    return new Promise(function (resolve, reject) {
        let total = 0;

        paymentModel.findOne({ customerId: user.customerId }, (err, result) => {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                total = result && result.walletAmount ? result.walletAmount : total;
                total = total + user.amount;
                console.log('total', total);
                paymentModel.findOneAndUpdate({ customerId: user.customerId },
                    {
                        walletAmount: total, $push: {
                            transaction:
                            {
                                transactionId: generateTransactionId(),
                                transactionStatus: "Success",
                                transactionTime: new Date(),
                                amount: user.amount,
                                modifiedBy: username,
                                transactionType: 'Offer',
                                subscriptionId: 'NA',
                                comment: user.comment
                            }
                        }
                    },
                    { upsert: true, new: true }, (err, result) => {
                        if (err) {
                            console.log('Error fetching branch');
                            resolve(err);
                        } else {
                            //console.log('success', result)
                            result.username = user.username;
                            mail.sendEmailClient(result, CONSTANTS.EMAILCONF.offer).done(function (obj) {
                                resolve(result);
                            });
                        }
                    });
            }
        });


    });
};

CustomerController.prototype.wallet = function (user) {
    return new Promise(function (resolve, reject) {
        paymentModel.findOne({ customerId: user.customerId }, function (err, result) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                if (result) {
                    resolve(result);
                }
            }
        })
    });
};

CustomerController.prototype.setCustomerInfo = function (customerDetail) {
    return new Promise(function (resolve, reject) {
        customerModel.findOneAndUpdate({ username: customerDetail.username }, customerDetail, { upsert: true, new: true }, function (err, obj) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                resolve(obj);
            }
        })
    });
};

CustomerController.prototype.addVehicle = function (vehicleObj) {
    return new Promise(function (resolve, reject) {
        let payload = vehicleObj.vehicle;
        payload.vehicleCode = generateVehicleCode();
        QRCode.toDataURL('External-Internal?' + payload.number + "-" + payload.vehicleCode, function (err, url) {
            payload.qrcode = url ? url : 'no code';
            console.log(payload.number);
            if (vehicleObj.username) {
                customerModel.findOne({ username: vehicleObj.username, vehicle: { $elemMatch: { number: payload.number } } }, (err, obj) => {
                    if (obj) {
                        resolve({ message: "Vehicle Number Already Exists.." });
                    } else {
                        customerModel.findOneAndUpdate({ username: vehicleObj.username }, {
                            $push: {
                                vehicle: payload
                            }
                        }, { upsert: false, new: true }, function (err, object) {
                            if (err) {
                                console.log('Error fetching branch');
                                resolve(err);
                            } else {
                                NotificationModel.findOneAndUpdate({ username: vehicleObj.username },
                                    { $push: { notification: { message: payload.number + " " + CONSTANTS.NOTIFY.ADDVEHICLE, date: new Date() } } },
                                    { upsert: false, new: true }, function (err, obj) {
                                        if (obj) {
                                            resolve(object.vehicle);
                                        }
                                    })
                            }
                        });
                    }
                })

            } else {
                resolve({ message: "Invalid Username" });
            }
        });
    });
};

CustomerController.prototype.deleteVehicle = function (vehicleObj) {
    console.log(vehicleObj);
    return new Promise(function (resolve, reject) {
        customerModel.findOneAndUpdate({ username: vehicleObj.username },
            { $pull: { vehicle: { number: vehicleObj.number } } },
            { upsert: true, new: true }, function (err, obj) {
                if (err) {
                    console.log('Error fetching branch');
                    resolve(err);
                } else {
                    if (obj)
                        NotificationModel.findOneAndUpdate({ username: vehicleObj.username },
                            { $push: { notification: { message: vehicleObj.number + " " + CONSTANTS.NOTIFY.DELETEVEHICLE, date: new Date() } } },
                            { upsert: false, new: true }, function (err, object) {
                                if (obj) {
                                    resolve(obj.vehicle);
                                }
                            })
                    else {
                        resolve({ obj: "No Record Found.." });
                    }
                }
            });
    });
};

CustomerController.prototype.updateVehicle = function (vehicleObj) {
    console.log(vehicleObj);
    return new Promise(function (resolve, reject) {
        customerModel.findOneAndUpdate({ username: vehicleObj.username, 'vehicle.number': vehicleObj.number },
            {
                $set: {
                    "vehicle.$.parking": vehicleObj.parking,
                    "vehicle.$.parkingType": vehicleObj.parkingType
                }
            },
            { upsert: true, new: true }, function (err, obj) {
                if (err) {
                    console.log('Error fetching branch');
                    resolve(err);
                } else {
                    console.log(obj);
                    NotificationModel.findOneAndUpdate({ username: vehicleObj.username },
                        { $push: { notification: { message: vehicleObj.number + " " + CONSTANTS.NOTIFY.UPDATEVEHICLE, date: new Date() } } },
                        { upsert: false, new: true }, function (err, object) {
                            if (obj)
                                resolve(obj.vehicle);
                            else {
                                resolve({ obj: "Nothing Modified.." });
                            }
                        })

                }
            });
    });
};

CustomerController.prototype.uploadImage = function (dataObj) {
    console.log(dataObj.file.path.split("\\"));
    return new Promise(function (resolve, reject) {
        const temp = dataObj.file.path.split("\\");
        const image = CONSTANTS.IPADDRESSURL + temp[temp.length - 2] + "\\" + temp[temp.length - 1];
        console.log('image', image)
        customerModel.findOneAndUpdate({ customerId: dataObj.body.customerId }, { image: image }, { upsert: true, new: true }, function (err, obj) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                NotificationModel.findOneAndUpdate({ customerId: dataObj.body.customerId },
                    { $push: { notification: { message: CONSTANTS.NOTIFY.UPLOAD, date: new Date() } } },
                    { upsert: false, new: true }, function (err, obj) {
                        if (obj) {
                            resolve({ message: 'File Uploaded Succesfully..' })
                        }
                    })
            }
        });

    })
};

CustomerController.prototype.subscribePlan = function (subsObj) {
    return new Promise(function (resolve, reject) {
        subsObj.subs.subscriptionId = generateId();

        if (subsObj && subsObj.subs && subsObj.subs.totalWash && subsObj.subs.totalWash > 1) {
            customerModel.findOneAndUpdate({ username: subsObj.username, 'vehicle.number': subsObj.subs.number },
                { $set: { "vehicle.$.subscription": subsObj.subs } },
                { upsert: false, new: true }, function (err, obj) {
                    if (err) {
                        console.log('Error fetching branch');
                        resolve(err);
                    } else {
                        if (obj) {
                            let response = obj.vehicle.find(object => object.number === subsObj.subs.number);
                            response.username = subsObj.username;
                            paymentModel.findOneAndUpdate({ customerId: subsObj.customerId },
                                {
                                    $inc: { walletAmount: subsObj.subs.totalAmount },
                                    $push: {
                                        transaction:
                                        {
                                            transactionId: generateTransactionId(), transactionStatus: "Success",
                                            transactionTime: new Date(),
                                            amount: subsObj.subs.totalAmount,
                                            modifiedBy: subsObj.username,
                                            transactionType: 'Add',
                                            subscriptionId: response.subscription.subscriptionId,
                                            comment: 'Amount Added with Subscribe'
                                        }
                                    }
                                },
                                { upsert: true, new: true }, (err, result) => {
                                    if (err) {
                                        console.log('Error fetching branch');
                                        resolve(err);
                                    } else {
                                        console.log('success', result)
                                        NotificationModel.findOneAndUpdate({ username: subsObj.username },
                                            { $push: { notification: { message: CONSTANTS.NOTIFY.PLANSUBSCRIBE +" "+response.subscription.subscriptionId, date: new Date() } } },
                                            { upsert: false, new: true }, function (err, obj) {
                                                mail.sendEmailClient(response, CONSTANTS.EMAILCONF.subscribePlan).done(function (obj) {
                                                    resolve(response);
                                                });
                                            })
                                        
                                    }
                                });
                        }
                        else {
                            resolve({ obj: "Nothing Modified.." });
                        }
                    }
                });
        } else {
            InternalReqModel.findOneAndUpdate({ customerId: subsObj.customerId, number: subsObj.subs.number },
                { customerId: subsObj.customerId, $push: { subscription: subsObj.subs } },
                { upsert: true, new: true }, function (err, obj) {
                    if (err) {
                        console.log('Error fetching branch');
                        resolve(err);
                    } else {
                        if (obj) {
                            let response = { subscription: {}, username: subsObj.username };
                            response.subscription = obj.subscription[obj.subscription.length - 1];
                            paymentModel.findOneAndUpdate({ customerId: subsObj.customerId },
                                {
                                    $inc: { walletAmount: subsObj.subs.totalAmount },
                                    $push: {
                                        transaction:
                                        {
                                            transactionId: generateTransactionId(), transactionStatus: "Success",
                                            transactionTime: new Date(),
                                            amount: subsObj.subs.totalAmount,
                                            modifiedBy: subsObj.username,
                                            transactionType: 'Add',
                                            subscriptionId: response.subscription.subscriptionId
                                        }
                                    }
                                },
                                { upsert: true, new: true }, (err, result) => {
                                    if (err) {
                                        console.log('Error fetching branch');
                                        resolve(err);
                                    } else {
                                        console.log('success', result)
                                        NotificationModel.findOneAndUpdate({ username: subsObj.username },
                                            { $push: { notification: { message: CONSTANTS.NOTIFY.INTERSUBSCRIBE +" "+response.subscription.subscriptionId, date: new Date() } } },
                                            { upsert: false, new: true }, function (err, obj) {
                                                mail.sendEmailClient(response, CONSTANTS.EMAILCONF.subscribePlan).done(function (obj) {
                                                    resolve(response);
                                                });
                                            })
                                        
                                    }
                                });
                        }
                        else {
                            resolve({ obj: "Nothing Modified.." });
                        }
                    }
                });
        }
    });
};

CustomerController.prototype.renewPlan = function (subsObj) {
    return new Promise(function (resolve, reject) {

        if (subsObj && subsObj && subsObj.totalWash && subsObj.totalWash > 1) {
            customerModel.findOneAndUpdate({ username: subsObj.username, 'vehicle.number': subsObj.number },
                {
                    $set: {
                        "vehicle.$.subscription.status": "Active",
                        "vehicle.$.subscription.totalRemainingWash": subsObj.totalWash,
                        "vehicle.$.subscription.totalAmountRemaining": subsObj.totalAmount
                    }
                },
                { upsert: false, new: true }, function (err, obj) {
                    if (err) {
                        console.log('Error fetching branch');
                        resolve(err);
                    } else {
                        if (obj) {
                            let response = obj.vehicle.find(object => object.number === subsObj.number);
                            response.username = subsObj.username;
                            paymentModel.findOneAndUpdate({ customerId: subsObj.customerId },
                                {
                                    $inc: { walletAmount: subsObj.totalAmount },
                                    $push: {
                                        transaction:
                                        {
                                            transactionId: generateTransactionId(), transactionStatus: "Success",
                                            transactionTime: new Date(),
                                            amount: subsObj.totalAmount,
                                            modifiedBy: subsObj.username,
                                            transactionType: 'Renew Plan',
                                            subscriptionId: response.subscription.subscriptionId,
                                            comment: 'Amount Added with Renew Plan'
                                        }
                                    }
                                },
                                { upsert: true, new: true }, (err, result) => {
                                    if (err) {
                                        console.log('Error fetching branch');
                                        resolve(err);
                                    } else {
                                        console.log('success', result)
                                        resolve({ message: "Plan Renewed" })
                                        /* mail.sendEmailClient(response, CONSTANTS.EMAILCONF.subscribePlan).done(function (obj) {
                                            resolve(response);
                                        }); */
                                    }
                                });
                        }
                        else {
                            resolve({ obj: "Nothing Modified.." });
                        }
                    }
                });
        }
    });
};

CustomerController.prototype.unSubscribePlan = function (req, user) {
    return new Promise(function (resolve, reject) {
        console.log(req)
        req.username = user.username;
        customerModel.findOneAndUpdate({
            customerId: req.customerId,
            'vehicle.number': req.number
        }, {
                $set: {
                    'vehicle.$.subscription.status': 'Inactive',
                    'vehicle.$.subscription.modifiedAt': new Date(),
                    'vehicle.$.subscription.actualEndDate': req.actualEndDate,
                    'vehicle.$.subscription.modifiedBy': req.username
                }
            },
            { upsert: true, new: true }, function (err, list) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    console.log('list'.list)
                    mail.sendEmailClient(req, CONSTANTS.EMAILCONF.unSubscribePlan).done(function (obj) {
                        //resolve(response);
                        resolve(list);
                    });

                }
            });
    });
};

CustomerController.prototype.sendFeedBack = function (details) {
    return new Promise(function (resolve, reject) {
        details.status = "OPEN";
        details.createdAt = new Date();
        details.feedbackId = generateId();
        const feedback = new FeedbackModel(details)
        feedback.save((err, user) => {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                console.log('user');
                mail.sendEmailClient(details, CONSTANTS.EMAILCONF.feedback).done(function (obj) {
                    resolve({ message: "Feedback Registered Successfully.." });
                });

            }
        })
    })
}

CustomerController.prototype.closeFeedBack = function (details, user) {
    return new Promise(function (resolve, reject) {
        details.status = "CLOSED";
        details.closedAt = new Date();
        details.modifiedBy = user.username;
        FeedbackModel.findOneAndUpdate({ feedbackId: details.feedbackId }, details, { upsert: false, new: true }, function (err, obj) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                mail.sendEmailClient(details, CONSTANTS.EMAILCONF.closefeedback).done(function (obj) {
                    resolve(details);
                });

            }
        })
    })
}

CustomerController.prototype.getFeedBack = function () {
    return new Promise(function (resolve, reject) {
        FeedbackModel.find({}, (err, response) => {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                resolve(response);
            }
        })
    })
}

CustomerController.prototype.referCustomer = function (details) {
    return new Promise(function (resolve, reject) {
        details.referredAt = new Date();
        const referCustomer = new CustomerReferModel(details)
        referCustomer.save((err, user) => {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                console.log('user');
                CONSTANTS.EMAILCONF.refercustomer.cc.push(details.referredBy);
                mail.sendEmailClient(details, CONSTANTS.EMAILCONF.refercustomer).done(function (obj) {
                    resolve({ message: "Reffered Customer Successfully.." });
                });
            }
        })
    })
};

CustomerController.prototype.getReferCustomer = function () {
    return new Promise(function (resolve, reject) {
        CustomerReferModel.find({}, (err, list) => {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                resolve(list)
            }
        })
    })
};

function generateVehicleCode() {
    return Math.floor(Math.random() * 899999 + 100000);
}

function generateId() {
    return crypto.randomBytes(8).toString("hex");
}

function generateTransactionId() {
    return crypto.randomBytes(16).toString("hex");
}

module.exports = { 'CustomerController': new CustomerController() };
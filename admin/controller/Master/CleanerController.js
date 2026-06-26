// Dependencies
var mongoose = require('mongoose');
var Promise = require('promise');
var EmployeeModel = require('../../models/Admin_Master');
var AllocationModel = require('../../models/Allocation_Master');
var CustomerModel = require('../../../customer/models/Customer_Master');
var InternalModel = require('../../../customer/models/Internal_Request');
var paymentModel = require('../../../customer/models/Payment_History');
var mail = require('../../email/email').sendeMail;
var CONSTANTS = require('../../utilities/Constant').CONSTANTS;
var WashModel = require('../../models/Wash_Info');
var CleanerReferModel = require('../../models/Cleaner_Refer');
var MaterialModel = require('../../models/Material_Master');

const crypto = require("crypto");
var _ = require('lodash');

function CleanerController() { }

CleanerController.prototype.getCleanerDetail = function (user) {
    return new Promise(function (resolve, reject) {
        if (user) {
            AllocationModel.findOne({ "allocation.customerId": user.customerId }, function (err, cleanerObj) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    if (cleanerObj && cleanerObj.empId) {
                        EmployeeModel.findOne({ empId: cleanerObj.empId }, function (err, cleanerObj) {
                            if (err) {
                                console.log('Error fetching branch');
                                reject(err);
                            } else {
                                const respObj = {
                                    skills: cleanerObj.skills,
                                    name: cleanerObj.name,
                                    empId: cleanerObj.empId,
                                    contact: cleanerObj.contact,
                                    email: cleanerObj.email,
                                    role: cleanerObj.role,
                                    rating: cleanerObj.rating,
                                    image: cleanerObj.image
                                }
                                resolve(respObj);
                            }
                        })
                    } else {
                        resolve({ message: "Not Cleaner Allocated Yet" });
                    }

                }
            })
        }

    })
};

CleanerController.prototype.viewMyPendingTaskToday = function (user) {
    return new Promise(function (resolve, reject) {
        if (user && user.empId) {
            AllocationModel.findOne({ empId: user.empId }, function (err, customer) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    if (customer && customer.allocation) {
                        Promise.all(customer.allocation.map(rider => {
                            return CustomerModel.findOne({ customerId: rider.customerId }).exec().catch(err => {
                                return null;
                            });
                        })).then(customerListObj => {
                            var tempObj = [];
                            _.each(customerListObj, (obj, key) => {
                                var customer = {
                                    name: obj.name,
                                    contact: obj.contact,
                                    vehicle: [],
                                    address: obj.address,
                                    customerId: obj.customerId,
                                    username: obj.username
                                }
                                if (obj.vehicle.length > 0) {
                                    _.each(obj.vehicle, (innerobj, key) => {
                                        if (_.has(innerobj, 'subscription') && _.has(innerobj.subscription, 'totalRemainingWash') &&
                                            innerobj.subscription.status.toLowerCase() == 'active' &&
                                            innerobj.subscription.totalRemainingWash > 0) {
                                            innerobj.subscription.cleanedToday = innerobj.subscription.cleanedToday === new Date().setHours(0, 0, 0, 0) ? innerobj.subscription.cleanedToday : null;
                                            customer.vehicle.push(innerobj);
                                        } else {
                                            console.log('No Subscription Found');
                                        }
                                    })
                                } else {
                                    console.log('No Vehicle Found');
                                }
                                tempObj.push(customer);
                            })
                            resolve(tempObj);
                        }).catch(err => {
                            // handle error here
                        });
                    } else {
                        resolve({ message: "No Allocation Found" });
                    }
                }
            });

        } else {
            resolve({ message: "Something Went Wrong, Please try again" });
        }
    })
};

CleanerController.prototype.viewMyInternalWash = function (user) {
    return new Promise(function (resolve, reject) {
        if (user && user.empId) {
            AllocationModel.findOne({ empId: user.empId }, function (err, customer) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    if (customer && customer.allocation) {
                        Promise.all(customer.allocation.map(rider => {
                            return InternalModel.find({ customerId: rider.customerId }).exec().catch(err => {
                                return null;
                            });
                        })).then(customerListObj => {
                            console.log('customerlist', customerListObj[0]);
                            var tempObj = [];                           

                            _.each(customerListObj[0], (obj, key) => {
                                CustomerModel.find({customerId: obj.customerId}, function (err, customerList) {
                                    if (err) {
                                        console.log('Error fetching branch');
                                        reject(err);
                                    } else {
                                        //resolve(customerList);
                                        console.log('test',customerList);
                                    }
                                });
                                
                                if (obj) {
                                    var customer = {
                                        // name: obj.name,
                                        // contact: obj.contact,
                                        vehicle: [],
                                        //address: obj.address,
                                        customerId: obj.customerId,
                                        //username: obj.username
                                    }
                                    if (obj.subscription.length > 0) {
                                        _.each(obj.subscription, (innerobj, key) => {
                                            if (innerobj.status.toLowerCase() == 'pending') {
                                                customer.vehicle.push(innerobj);
                                            } else {
                                                console.log('No Subscription Found');
                                            }
                                        })
                                    } else {
                                        console.log('No Vehicle Found');
                                    }
                                    tempObj.push(customer);
                                }

                            })
                            resolve(tempObj);
                        }).catch(err => {
                            // handle error here
                        });
                    } else {
                        resolve({ message: "No Allocation Found" });
                    }
                }
            });

        } else {
            resolve({ message: "Something Went Wrong, Please try again" });
        }
    })
};

CleanerController.prototype.viewAllPendingTaskToday = function (user) {
    return new Promise(function (resolve, reject) {
        CustomerModel.find({}, function (err, customerList) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                var tempObj = [];
                console.log(customerList);
                _.each(customerList, (obj, key) => {
                    var customer = {
                        name: obj.name,
                        contact: obj.contact,
                        vehicle: [],
                        address: obj.address
                    }
                    if (obj.vehicle.length > 0) {
                        _.each(obj.vehicle, (innerobj, key) => {
                            if (_.has(innerobj, 'subscription') && innerobj.subscription.status.toLowerCase() == 'active') {
                                customer.vehicle.push(innerobj);
                            }
                        })
                    }
                    tempObj.push(customer);
                })
                resolve(tempObj);
            }
        })
    })
};

/* CleanerController.prototype.viewAllPendingTaskToday = function (user) {
    return new Promise(function (resolve, reject) {
        CustomerModel.find({}, function (err, customerList) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                var tempObj = [];
                console.log(customerList);
                _.each(customerList, (obj, key) => {
                    var customer = {
                        name: obj.name,
                        contact: obj.contact,
                        vehicle: [],
                        address: obj.address
                    }
                    if (obj.vehicle.length > 0) {
                        _.each(obj.vehicle, (innerobj, key) => {
                            if (_.has(innerobj, 'subscription') && innerobj.subscription.status.toLowerCase() == 'active') {
                                customer.vehicle.push(innerobj);
                            }
                        })
                    }
                    tempObj.push(customer);
                })
                resolve(tempObj);
            }
        })
    })
}; */

CleanerController.prototype.viewAllInternalWash = function (user) {
    return new Promise(function (resolve, reject) {
        InternalModel.find({}, function (err, customerList) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                console.log(customerList);
                resolve(customerList);
            }
        })
    })
};

CleanerController.prototype.sendCleanerPayment = function (user, adminuser) {
    return new Promise(function (resolve, reject) {
        if (user && user.empId) {
            const transactionObj = {
                transactionId: generateId(),
                comment: user.comment,
                paymentAmount: user.paymentAmount,
                modifiedAt: new Date(),
                modifiedBy: adminuser.username
            }
            EmployeeModel.findOneAndUpdate({ empId: user.empId },
                { $push: { transaction: transactionObj } },
                { upsert: true, new: true }, function (err, obj) {
                    if (err) {
                        console.log('Error fetching branch');
                        reject(err);
                    } else {
                        resolve({ message: "Payment Received Successfully" });
                    }
                });
        } else {
            resolve({ message: "Something Went Wrong, Please try again" });
        }
    })
};

CleanerController.prototype.cleanerPaymentRecord = function (user, adminuser) {
    return new Promise(function (resolve, reject) {
        EmployeeModel.findOne({ empId: user.empId }, function (err, obj) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                console.log(obj);
                if (obj.transaction) {
                    resolve({ transaction: obj.transaction });
                }
            }
        });
    })
};

CleanerController.prototype.registerWash = function (user, cleaner) {

    return new Promise(function (resolve, reject) {
        console.log("u-----",user)
        if (user && user.empId && user.customerId && user.vehicleCode) {
            if (user.totalRemainingWash > 0) {
                paymentModel.findOne({ customerId: user.customerId }, function (err, result) {
                    if (err) {
                        console.log('Error fetching branch');
                        resolve(err);
                    } else {
                        console.log("u-----",result.walletAmount)
                        if (result && result.walletAmount && result.walletAmount > 0) {
                            
                            const registerWashObj = {
                                washId: generateId(),
                                empId: user.empId,
                                cleanedAt: new Date(),
                                cleanedBy: cleaner.username,
                                amount: user.costperwash,
                                vehicle: {
                                    number: user.number,
                                    planType: user.plaZnType,
                                    subscriptionId: user.subscriptionId,
                                    vehicleCode: user.vehicleCode,
                                    totalRemainingWash: user.totalRemainingWash - 1,
                                    //totalAmountRemaining: user.totalAmount - user.costperwash
                                },
                                customerId: user.customerId
                            }

                            CustomerModel.findOne({ username: user.username, customerId: user.customerId },
                                function (err, exists) {
                                    if (err) {
                                        console.log('Error fetching branch false');
                                        resolve(err);
                                    } else {
                                        if (exists) {
                                            const washModelObj = new WashModel(registerWashObj);
                                            washModelObj.save(function (err, obj) {
                                                if (err) {
                                                    console.log('Error fetching branch');
                                                    reject(err);
                                                } else {
                                                    console.log(obj);
                                                    CustomerModel.findOneAndUpdate({ username: user.username, 'vehicle.number': user.number },
                                                        {
                                                            $set: {
                                                                //'vehicle.$.subscription.totalAmountRemaining': obj.vehicle.totalAmountRemaining,
                                                                'vehicle.$.subscription.totalRemainingWash': obj.vehicle.totalRemainingWash,
                                                                'vehicle.$.subscription.cleanedToday': new Date().setHours(0, 0, 0, 0)
                                                            }
                                                        },
                                                        { upsert: false, new: true }, function (err, custobj) {
                                                            if (err) {
                                                                console.log('Error fetching branch');
                                                                resolve(err);
                                                            } else {
                                                                paymentModel.findOneAndUpdate({ customerId: user.customerId },
                                                                    {
                                                                        $inc: { walletAmount: -obj.amount },
                                                                        $push: {
                                                                            transaction:
                                                                            {
                                                                                transactionId: generateTransactionId(),
                                                                                transactionStatus: "Success",
                                                                                transactionTime: new Date(),
                                                                                amount: obj.amount,
                                                                                modifiedBy: cleaner.username,
                                                                                transactionType: 'Deduct',
                                                                                subscriptionId: obj.vehicle.subscriptionId,
                                                                                comment: 'Amount Deducted with Cleaner Wash'
                                                                            }
                                                                        }
                                                                    },
                                                                    { upsert: false, new: true }, (err, result) => {
                                                                        if (err) {
                                                                            console.log('Error fetching branch');
                                                                            resolve(err);
                                                                        } else {
                                                                            //console.log('success', result)
                                                                            CONSTANTS.EMAILCONF.scanwash.cc = cleaner.username;
                                                                            obj.username = user.username
                                                                            console.log(obj);
                                                                            mail.sendEmailClient(obj, CONSTANTS.EMAILCONF.scanwash).done(function (obj) {
                                                                                // resolve(response);
                                                                            });
                                                                        }
                                                                    });
                                                            }
                                                        });
                                                    resolve({ message: "Success", wash: obj });
                                                }
                                            });
                                        } else {
                                            resolve({ message: "Incorrect User Name or Customer Id" })
                                        }
                                    }
                                });
                        } else {
                            resolve({ message: "Insufficient Amount In Wallet" })
                        }
                    }
                })

            } else {
                resolve({ message: "Plan subscription Over Please Renew" });
            }

        }

    })
};


CleanerController.prototype.registerInternalWash = function (user, cleaner) {

    return new Promise(function (resolve, reject) {
        console.log("u-----",user)
        if (user && user.empId && user.customerId && user.vehicleCode) {
            if (user.totalRemainingWash > 0) {
                paymentModel.findOne({ customerId: user.customerId }, function (err, result) {
                    if (err) {
                        console.log('Error fetching branch');
                        resolve(err);
                    } else {

                        if (result && result.walletAmount && result.walletAmount > 0) {
                            const registerWashObj = {
                                washId: generateId(),
                                empId: user.empId,
                                cleanedAt: new Date(),
                                cleanedBy: cleaner.username,
                                amount: user.costperwash,
                                vehicle: {
                                    number: user.number,
                                    planType: user.planType,
                                    subscriptionId: user.subscriptionId,
                                    vehicleCode: user.vehicleCode,
                                    totalRemainingWash: user.totalRemainingWash - 1,
                                    //totalAmountRemaining: user.totalAmount - user.costperwash
                                },
                                customerId: user.customerId
                            }

                            InternalModel.findOne({ customerId: user.customerId, number: user.number },
                                function (err, exists) {
                                    if (err) {
                                        console.log('Error fetching branch false');
                                        resolve(err);
                                    } else {
                                        if (exists) {
                                            const washModelObj = new WashModel(registerWashObj);
                                            washModelObj.save(function (err, obj) {
                                                if (err) {
                                                    console.log('Error fetching branch');
                                                    reject(err);
                                                } else {
                                                    console.log(obj);
                                                    InternalModel.findOneAndUpdate({ customerId: user.customerId, 'subscription.number': user.number, 'subscription.subscriptionId': user.subscriptionId },
                                                        {
                                                            $set: {
                                                                'subscription.$.status': 'Completed',
                                                                'subscription.$.actualEndDate': new Date()
                                                            }
                                                        },
                                                        { upsert: false, new: true }, function (err, custobj) {
                                                            if (err) {
                                                                console.log('Error fetching branch');
                                                                resolve(err);
                                                            } else {
                                                                paymentModel.findOneAndUpdate({ customerId: user.customerId },
                                                                    {
                                                                        $inc: { walletAmount: -obj.amount },
                                                                        $push: {
                                                                            transaction:
                                                                            {
                                                                                transactionId: generateTransactionId(),
                                                                                transactionStatus: "Success",
                                                                                transactionTime: new Date(),
                                                                                amount: obj.amount,
                                                                                modifiedBy: cleaner.username,
                                                                                transactionType: 'Deduct',
                                                                                subscriptionId: obj.vehicle.subscriptionId,
                                                                                comment: 'Amount Deducted with On Demand Cleaner Wash'
                                                                            }
                                                                        }
                                                                    },
                                                                    { upsert: false, new: true }, (err, result) => {
                                                                        if (err) {
                                                                            console.log('Error fetching branch');
                                                                            resolve(err);
                                                                        } else {
                                                                            //console.log('success', result)
                                                                            //CONSTANTS.EMAILCONF.scanwash.cc = cleaner.username;
                                                                            //obj.username = user.username
                                                                            console.log(obj);
                                                                            /* mail.sendEmailClient(obj, CONSTANTS.EMAILCONF.scanwash).done(function (obj) {
                                                                                // resolve(response);
                                                                            }); */
                                                                        }
                                                                    });
                                                            }
                                                        });
                                                    resolve({ message: "Success", wash: obj });
                                                }
                                            });
                                        } else {
                                            resolve({ message: "Incorrect User Name or Customer Id" })
                                        }
                                    }
                                });
                        } else {
                            resolve({ message: "Insufficient Amount In Wallet" })
                        }
                    }
                })

            } else {
                resolve({ message: "Plan subscription Over Please Renew" });
            }

        }

    })
};

CleanerController.prototype.getWashHistory = function (user, adminuser) {
    return new Promise(function (resolve, reject) {
        WashModel.find({ customerId: user.customerId, 'vehicle.number': user.number }, function (err, obj) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                console.log(obj);
                resolve(obj);
            }
        });
    })
};

CleanerController.prototype.referCleaner = function (details) {
    return new Promise(function (resolve, reject) {
        details.referredAt = new Date();
        const referCleaner = new CleanerReferModel(details)
        referCleaner.save((err, user) => {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                console.log('user');
                CONSTANTS.EMAILCONF.refercleaner.cc.push(details.referredBy);
                mail.sendEmailClient(details, CONSTANTS.EMAILCONF.refercleaner).done(function (obj) {
                    resolve({ message: "Reffered Cleaner Successfully.." });
                });
            }
        })
    })
};

CleanerController.prototype.getReferCleaner = function () {
    return new Promise(function (resolve, reject) {
        CleanerReferModel.find({}, (err, list) => {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                resolve(list)
            }
        })
    })
};

CleanerController.prototype.sendMaterialRequest = function (details) {
    return new Promise(function (resolve, reject) {
        console.log('de', details);
        details.status = "OPEN";
        details.createdAt = new Date();
        details.requestId = generateId();
        const material = new MaterialModel(details)
        material.save((err, user) => {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                console.log('user');
                mail.sendEmailClient(details, CONSTANTS.EMAILCONF.material).done(function (obj) {
                    resolve({ message: "Material Request Registered Successfully.." });
                });

            }
        })
    })
}

CleanerController.prototype.closeMaterialRequest = function (details, user) {
    return new Promise(function (resolve, reject) {
        details.status = "CLOSED";
        details.closedAt = new Date();
        details.modifiedBy = user.username;
        MaterialModel.findOneAndUpdate({ requestId: details.requestId }, details, { upsert: false, new: true }, function (err, obj) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                /*  mail.sendEmailClient(details, CONSTANTS.EMAILCONF.closefeedback).done(function (obj) {
                     resolve(details);
                 }); */
                resolve({ message: 'Material Request Closed' });
            }
        })
    })
}

CleanerController.prototype.getMaterialRequest = function () {
    return new Promise(function (resolve, reject) {
        MaterialModel.find({}, (err, list) => {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                resolve(list);
            }
        })
    })
};

function generateId() {
    return crypto.randomBytes(4).toString("hex");
}

function generateTransactionId() {
    return crypto.randomBytes(16).toString("hex");
}

module.exports = { 'CleanerController': new CleanerController() };
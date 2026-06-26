// Dependencies
var mongoose = require('mongoose');
var Promise = require('promise');
var SubscriptionModel = require('../../models/Subscription_Master');
var MaterialModel = require('../../models/Admin_material_Request');
var CustomerModel = require('../../../customer/models/Customer_Master');
var DDModel = require('../../models/DD_Master');
var AdminModel = require('../../models/Admin_Login_Master');
var EmployeeModel = require('../../models/Admin_Master');
var AllocationModel = require('../../models/Allocation_Master');
var EmpIdModel = require('../../models/Employee_Id');
var mail = require('../../email/email').sendeMail;
var CONSTANTS = require('../../utilities/Constant').CONSTANTS;
var bcrypt = require('bcrypt-nodejs');
var _ = require('lodash');

function MasterController() { }

MasterController.prototype.setSubscription = function (subsDetail) {
    console.log('reqest ', subsDetail);
    return new Promise(function (resolve, reject) {
        const subsModel = new SubscriptionModel(subsDetail);
        subsModel.save((err, plans) => {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                console.log('reqest ', plans)
                resolve(plans);
            }
        })
    });
};



MasterController.prototype.deleteSubscription = function (id) {
    return new Promise(function (resolve, reject) {
        SubscriptionModel.findByIdAndDelete(id, function (err, result) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                resolve({ message: 'Plan Deleted Successfully' });
            }
        })
    });
};



MasterController.prototype.updateSubscription = function (req) {
    return new Promise(function (resolve, reject) {
        SubscriptionModel.findOneAndUpdate({ _id: req._id },
            req,
            { upsert: false, new: true }, function (err, obj) {
                if (err) {
                    console.log('Error fetching branch');
                    resolve(err);
                } else {
                    console.log(obj);
                    if (obj)
                        resolve(obj);
                    else {
                        resolve({ obj: "Nothing Modified.." });
                    }
                }
            });
    });
};



MasterController.prototype.getSubscription = function (req) {
    return new Promise(function (resolve, reject) {
        SubscriptionModel.find({}, function (err, plans) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                resolve(plans);
            }
        })
    });
};

MasterController.prototype.getMaterial = function (req) {
    return new Promise(function (resolve, reject) {
        MaterialModel.find({}, function (err, material) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                resolve(material);
            }
        })
    });
};

MasterController.prototype.addMaterials = function (matDetail) {
    console.log('reqest ', matDetail);
    return new Promise(function (resolve, reject) {
        matDetail.materialId = generateId()
        const matModel = new MaterialModel(matDetail);
        matModel.save((err, materials) => {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                console.log('reqest ', materials)
                resolve(materials);
            }
        })
    });
};

MasterController.prototype.updateMaterial = function (req) {
    return new Promise(function (resolve, reject) {
        MaterialModel.findOneAndUpdate({ materialId: req.materialId },
            req,
            { upsert: false, new: true }, function (err, obj) {
                if (err) {
                    console.log('Error fetching branch');
                    resolve(err);
                } else {
                    console.log(obj);
                    if (obj)
                        resolve(obj);
                    else {
                        resolve({ obj: "Nothing Modified.." });
                    }
                }
            });
    });
};

MasterController.prototype.deleteMaterial = function (id) {
    return new Promise(function (resolve, reject) {
        MaterialModel.findByIdAndDelete(id, function (err, result) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                resolve({ message: 'Material Deleted Successfully' });
            }
        })
    });
};

MasterController.prototype.getCleanerList = function (req) {
    return new Promise(function (resolve, reject) {
        EmployeeModel.find({ role: req.role, status: 'active' }, function (err, plans) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                resolve(plans);
            }
        })
    });
};

MasterController.prototype.sendGreeting = function (req) {
    return new Promise(function (resolve, reject) {
        CustomerModel.find({}, function (err, list) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                let greeting = { username: [] };
                _.each(list, (value, key) => {
                    greeting.username.push(value.username);
                    greeting.message = req.body.message;
                    console.log('greeting', greeting)
                })
                mail.sendEmailClient(greeting, CONSTANTS.EMAILCONF.greeting).done(function (obj) {
                    resolve({ message: "Success" });
                });
                //resolve('done');
            }
        })
    });
};

MasterController.prototype.getCleanerDetails = function (id, user) {
    return new Promise(function (resolve, reject) {
        if (id) {
            EmployeeModel.findOne({ empId: id }, function (err, user) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    resolve(user);
                }
            })
        } else {
            EmployeeModel.findOne({ email: user.username }, function (err, user) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    resolve(user);
                }
            })
        }

    });
};

MasterController.prototype.getDD = function (req) {
    console.log('req', req.query.key)
    return new Promise(function (resolve, reject) {
        // const query = req.query.key === 'profile' ? {profile:req.query.key} : {vehicle: req.query.key}
        DDModel.findOne({}, function (err, response) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                resolve(response);
            }
        })
    });
};

MasterController.prototype.setDD = function (req) {

    return new Promise(function (resolve, reject) {
        if (req.key == 'city') {
            DDModel.findOneAndUpdate({}, { $push: { "profile.city": { id: generateId(), city: req.city } } }, { upsert: true, new: true }, function (err, response) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    resolve(response.profile.city);
                }
            })
        } else if (req.key == 'area') {
            DDModel.findOneAndUpdate({}, { $push: { "profile.area": { id: generateId(), area: req.area, bindcity: req.bindcity } } }, { upsert: true, new: true }, function (err, response) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    resolve(response.profile.area);
                }
            })
        } else if (req.key == 'society') {
            const obj = {
                id: generateId(),
                society: req.society,
                bindarea: req.bindarea,
                address: req.address,
                chairmanName: req.chairmanName,
                contact: req.contact,
                pincode: req.pincode,
                gpslocation: req.gpslocation,
                city: req.city,
                area: req.area
            }
            DDModel.findOneAndUpdate({}, { $push: { "profile.society": obj } }, { upsert: true, new: true }, function (err, response) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    resolve(response.profile.society);
                }
            })
        }

    });
};

MasterController.prototype.updateSociety = function (req) {
    return new Promise(function (resolve, reject) {
        if (req.key == 'society') {

            DDModel.findOne({}, (err, doc) => {
                for (i = 0; i < doc.profile.society.length; i++) {
                    if (doc.profile.society[i].id == req.id) {
                        doc.profile.society[i] = req;
                        console.log('req', doc.profile.society[i])
                    }
                }

                DDModel.findOneAndUpdate({}, {
                    $set: {
                        "profile.society": doc.profile.society,
                    }
                }, { upsert: true, new: true }, (err, response) => {
                    if (err) {
                        console.log('Error fetching branch');
                        reject(err);
                    } else {
                        resolve(response.profile.society);
                    }
                })
            });
        }
    });
};

MasterController.prototype.deleteSociety = function (req) {
    return new Promise(function (resolve, reject) {
        if (req.key == 'society') {

            DDModel.findOne({}, (err, doc) => {
                for (i = 0; i < doc.profile.society.length; i++) {
                    if (doc.profile.society[i].id == req.id) {
                        doc.profile.society.splice(i, 1);
                        console.log('req', doc.profile.society[i])
                    }
                }

                DDModel.findOneAndUpdate({}, {
                    $set: {
                        "profile.society": doc.profile.society,
                    }
                }, { upsert: true, new: true }, (err, response) => {
                    if (err) {
                        console.log('Error fetching branch');
                        reject(err);
                    } else {
                        resolve(response.profile.society);
                    }
                })
            });
        }
    });
};


MasterController.prototype.setDDVehicle = function (req) {

    return new Promise(function (resolve, reject) {
        if (req.key == 'vtype') {
            DDModel.findOneAndUpdate({}, { $push: { "vehicle.vtype": { id: req.type.toLowerCase(), type: req.type } } }, { upsert: true, new: true }, function (err, response) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    resolve(response.vehicle.vtype);
                }
            })
        } else if (req.key == 'brand') {
            DDModel.findOneAndUpdate({}, { $push: { "vehicle.brand": { id: generateId(), brand: req.brand, bindtype: req.bindtype } } }, { upsert: false, new: true }, function (err, response) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    resolve(response.vehicle.brand);
                }
            })
        } else if (req.key == 'model') {
            DDModel.findOneAndUpdate({}, {
                $push: {
                    "vehicle.model": {
                        id: generateId(),
                        model: req.model,
                        bindbrand: req.bindbrand
                    }
                }
            }, { upsert: true, new: true }, function (err, response) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    resolve(response.vehicle.model);
                }
            })
        }
    });
};

MasterController.prototype.getUserDetail = function (id) {
    return new Promise(function (resolve, reject) {
        UserModel.findOne({ _id: id }, function (err, user) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                resolve(user);
            }
        })
    });
};

MasterController.prototype.updateUser = function (userDetail) {
    if (userDetail && _.has(userDetail, 'password') && userDetail.password.length < 50) {
        userDetail.password = bcrypt.hashSync(userDetail.password, bcrypt.genSaltSync(8), null);
    }
    return new Promise(function (resolve, reject) {
        AdminModel.findOneAndUpdate({ empId: userDetail.empId }, userDetail, { upsert: false, new: true }, function (err, visitor) {
            if (err) {
                console.log('Error while adding Branch.');
                reject(err);
            } else {
                EmployeeModel.findOneAndUpdate({ empId: userDetail.empId }, userDetail, { upsert: false, new: true }, function (err) {
                    if (err) {
                        console.log('Error fetching branch');
                        reject(err);
                    } else {
                        console.log('User Info updated successfully.');
                        resolve('done');
                    }
                });

                resolve(visitor);
            }
        });
    });
};

MasterController.prototype.updateUserDetails = function (userDetail) {
    if (userDetail && _.has(userDetail, 'password') && userDetail.password.length < 50) {
        userDetail.password = bcrypt.hashSync(userDetail.password, bcrypt.genSaltSync(8), null);
    }
    return new Promise(function (resolve, reject) {
        EmployeeModel.findOneAndUpdate({ empId: userDetail.empId }, userDetail, { upsert: false, new: true }, function (err, result) {
            if (err) {
                console.log('Error while adding Branch.');
                reject(err);
            } else {
                /* mail.sendEmailClient(userDetail).done(function (visitor) {
                    resolve(visitor);
                }); */
                resolve(result);
            }
        });
    });
};

MasterController.prototype.createUser = function (userDetail) {
    const pwd = userDetail.password;
    userDetail.password = bcrypt.hashSync(userDetail.password, bcrypt.genSaltSync(8), null);
    return new Promise(function (resolve, reject) {
        AdminModel.findOne({ username: userDetail.username }, function (err, userInfo) {
            let userData = { message: '' };
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                if (_.isNull(userInfo)) {
                    //console.log('if null', userInfo);                    
                    userData = EmpIdModel.findOneAndUpdate({ prefix: '123456789' },
                        { $inc: { count: 1 } },
                        { upsert: true, new: true }, function (err, obj) {
                            if (err) {
                                console.log('Error fetching branch');
                            } else {
                                console.log(obj);
                                userDetail.empId = obj.count;
                                let userObj = new AdminModel(userDetail);
                                userData = userObj.save(function (err, user) {
                                    if (err) {
                                        console.log('Error while adding User.');
                                        reject(err);
                                    } else {
                                        const obj = {
                                            name: userDetail.name,
                                            empId: userDetail.empId,
                                            contact: userDetail.contact,
                                            email: userDetail.username,
                                            role: userDetail.role,
                                            status: 'active'
                                        }
                                        const emp = new EmployeeModel(obj);
                                        emp.save(function (err) {
                                            if (err) {
                                                console.log('Error fetching branch');
                                                reject(err);
                                            } else {
                                                console.log('emailobj', userDetail);
                                                userDetail.pwd = pwd;
                                                mail.sendEmailClient(userDetail, CONSTANTS.EMAILCONF.newuser).done(function (obj) {
                                                    resolve(obj);
                                                });
                                                console.log('User Created successfully.');
                                            }
                                        })
                                    }
                                })
                            }
                        });
                    userData = { message: 'User Created successfully' };

                } else {
                    userData = { error: 'User Already Registered' };
                }
            }
            resolve(userData);
        });
    });
};

MasterController.prototype.deleteUser = function (userDetail) {
    return new Promise(function (resolve, reject) {
        AdminModel.findOneAndUpdate({ empId: userDetail.empId }, { status: 'inactive' }, function (err, user) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                EmployeeModel.findOneAndUpdate({ empId: userDetail.empId }, { status: 'inactive' }, { upsert: false, new: true }, function (err) {
                    if (err) {
                        console.log('Error fetching branch');
                        reject(err);
                    } else {
                        console.log('User Info updated successfully.');
                        mail.sendEmailClient(user, CONSTANTS.EMAILCONF.deleteuser).done(function (obj) {
                            resolve('done');
                        });

                    }
                })
                resolve({ message: 'User Is Inactive Now' });
            }
        });
    });
};

MasterController.prototype.getUserList = function () {
    return new Promise(function (resolve, reject) {
        AdminModel.find({ status: 'active' }, function (err, users) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                resolve(users);
            }
        })
    });
};

MasterController.prototype.uploadImage = function (dataObj) {
    console.log(dataObj.file.path.split("\\"));
    return new Promise(function (resolve, reject) {
        const temp = dataObj.file.path.split("\\");
        const image = CONSTANTS.IPADDRESSURL + temp[temp.length - 2] + "\\" + temp[temp.length - 1];
        console.log('image', image)
        EmployeeModel.findOneAndUpdate({ empId: dataObj.body.empId }, { image: image }, { upsert: true, new: true }, function (err, obj) {
            if (err) {
                console.log('Error fetching branch');
                resolve(err);
            } else {
                resolve({ message: 'File Uploaded Succesfully..' })
            }
        });
    })
};

MasterController.prototype.allocateUser = function (req, user) {
    return new Promise(function (resolve, reject) {
        console.log('req', req.body);
        _.each(req.body.society, (value, key) => {
            req.body.society[key]['allocationDate'] = new Date();
            req.body.society[key]['modifiedBy'] = user.username;
        });

        AllocationModel.findOneAndUpdate({ empId: req.body.empId, role: req.body.role },
            { $push: { allocation: { $each: req.body.society } } },
            { upsert: true, new: true }, function (err, obj) {
                if (err) {
                    console.log('Error fetching branch');
                    resolve(err);
                } else {
                    console.log(obj);
                    if (obj)
                        resolve(obj);
                    else {
                        resolve({ obj: "Nothing Modified.." });
                    }
                }
            });

    });
};

MasterController.prototype.customerActivationList = function () {
    return new Promise(function (resolve, reject) {
        CustomerModel.find({}, function (err, list) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                let userObject = [];
                _.each(list, (value, key) => {
                    let tempObj = { vehicle: [] };
                    _.each(value.vehicle, (obj) => {
                        if (obj && obj.subscription && obj.subscription.status.toLowerCase() === 'pending') {
                            tempObj.vehicle.push(obj);
                        }
                    })
                    if (tempObj.vehicle.length > 0) {
                        tempObj.customerId = value.customerId;
                        tempObj.username = value.username;
                        userObject.push(tempObj);
                    }
                });

                resolve(userObject);
            }
        })

    });
};

MasterController.prototype.planActivate = function (user, adminuser) {
    return new Promise(function (resolve, reject) {
        console.log(user)
        CustomerModel.findOneAndUpdate({
            customerId: user.customerId,
            'vehicle.number': user.number
        }, {
                $set: {
                    'vehicle.$.subscription.status': 'Active',
                    'vehicle.$.subscription.modifiedAt': new Date(),
                    'vehicle.$.subscription.actualStartDate': user.actualStartDate,
                    'vehicle.$.subscription.modifiedBy': adminuser.username
                }
            },
            { upsert: true, new: true }, function (err, list) {
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    console.log('list'.list)
                    resolve(list);
                }
            });
    });
};

MasterController.prototype.sendRating = function (user) {
    return new Promise(function (resolve, reject) {
        EmployeeModel.findOneAndUpdate({ empId: user.empId },
            { $push: { customerRating: { username: user.username, rating: user.rating, ratedAt: new Date() } } },
            { upsert: true, new: true }, function (err, obj) {
                if (err) {
                    console.log('Error fetching branch');
                    resolve(err)
                } else {
                    console.log(obj);
                    resolve({ message: "Rating Registered Suceesfully" })
                }
            });
    })
}

MasterController.prototype.getRating = function (user) {
    return new Promise(function (resolve, reject) {
        EmployeeModel.findOne({ empId: user.empId }, (err, list) => {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                let rating = 0; let responseObj = {}

                if (list.customerRating.length > 1) {
                    _.each(list.customerRating, (value, key) => {
                        rating = rating + value.rating;
                    });
                    responseObj.average = Math.round(rating / list.customerRating.length);
                    responseObj.customerRating = list.customerRating;
                    resolve(responseObj);
                } else {
                    responseObj.average = list.customerRating[0].rating;
                    responseObj.customerRating = list.customerRating[0];
                    resolve(responseObj);
                }


            }
        })
    })
}

/* MasterController.prototype.sendInvoice = function (req) {
    return new Promise(function (resolve, reject) {
        CustomerModel.find({}, function (err, list) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                let greeting = { username: [] };
                _.each(list, (value, key) => {
                    greeting.username.push(value.username);
                    greeting.message = req.body.message;
                    console.log('greeting', greeting)
                    setDelay(greeting);
                })
                
                //resolve('done');
            }
        })
    });
};

function setDelay(greeting) {
    setTimeout(()=>{
        mail.sendEmailClient(greeting, CONSTANTS.EMAILCONF.greeting).done(function (obj) {
            resolve({ message: "Success" });
        });
    }, 1000)
} */

function generateId() {
    return Math.floor(Math.random() * 899999 + 100000);
}

module.exports = { 'MasterController': new MasterController() };
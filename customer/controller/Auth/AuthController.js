// Dependencies
var mongoose = require('mongoose');
var Promise = require('promise');
var UserModel = require('../../models/User_Login_Master');
var VerificationModel = require('../../models/Customer_Verification');
var CustomerModel = require('../../models/Customer_Master');
var NotificationModel = require('../../models/Notification_Master');
var CONSTANTS = require('../../utilities/Constant').CONSTANTS;
const jwt = require('jsonwebtoken');
var bcrypt = require('bcrypt-nodejs');
var mail = require('../../email/email').sendeMail;
var http = require('http');
function AuthController() { }
var admin = require("firebase-admin");


AuthController.prototype.auth = function (userDetail) {
    return new Promise(function (resolve, reject) {
        console.log(userDetail);
        UserModel.findOne({ username: userDetail.username, role: 'customer' }, function (err, user) {
            console.log(user);
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                if (user && bcrypt.compareSync(userDetail.password, user.password)) {
                    var token = jwt.sign({ username: user.username }, (process.env.JWT_TOKEN || CONSTANTS.UNITS), { expiresIn: '12h' });
                    resolve({ token });
                }
                else {
                    resolve({ message: 'Invalid User' });
                }
            }
        })
    });
};

AuthController.prototype.register = function (userDetail) {
    return new Promise(function (resolve, reject) {
        UserModel.findOne({ username: userDetail.username }, function (err, obj) {
            if (obj) {
                resolve({ message: "User Already Registered" });
            } else {
                VerificationModel.findOne({ username: userDetail.username }, function (err, savedObj) {
                    console.log('saveObj', savedObj);
                    if (savedObj) {
                        let message = 'Hi,' + savedObj.otp + ' is your OTP(One Time Password).' +
                            'Please Enter OTP to proceed' + 'Thanks ..!'
                        http.get(CONSTANTS.MESSAGEURL + userDetail.customerNumber + '&msgtxt=' + message, (resp) => {
                            mail.sendEmailClient(savedObj, CONSTANTS.EMAILCONF.otp).done(function (obj) {
                                resolve({ message: "success" });   
                            });
                        }).on("error", (err) => {
                            console.log("Error: " + err.message);
                        });
                    } else {
                        var OTPInfo = new VerificationModel({
                            username: userDetail.username,
                            customerNumber: userDetail.customerNumber,
                            otp: generateOTPCode()
                        });
                        OTPInfo.save(function (err, user) {
                            console.log(user);
                            if (err) {
                                console.log('Error fetching branch');
                                reject(err);
                            } else {
                                let message = 'Hi,' + user.otp + ' is your OTP(One Time Password).' +
                                    'Please Enter OTP to proceed' + 'Thanks ..!'
                                http.get(CONSTANTS.MESSAGEURL + userDetail.customerNumber + '&msgtxt=' + message, (resp) => {
                                    mail.sendEmailClient(user, CONSTANTS.EMAILCONF.otp).done(function (obj) {
                                        resolve({ message: "success" });
                                    });
                                }).on("error", (err) => {
                                    console.log("Error: " + err.message);
                                });
                            }
                        })
                    }
                    setTimeout(function () {
                        VerificationModel.findOneAndDelete({ username: userDetail.username }, function (err, savedObj) {
                            console.log('deleted');
                        })
                    }, 120000)
                });
            }
        });
    });
};

AuthController.prototype.changePassword = function (userDetail) {
    return new Promise(function (resolve, reject) {
        if (userDetail.otp) {
            VerificationModel.findOne({ username: userDetail.username }, function (err, savedObj) {
                console.log(savedObj);
                if (savedObj) {
                    if (userDetail.otp === savedObj.otp) {
                        UserModel.findOneAndUpdate({ username: userDetail.username }, {
                            $set: {
                                password: bcrypt.hashSync(userDetail.password, bcrypt.genSaltSync(8), null)
                            }
                        },
                            { upsert: false, new: true },
                            function (err, obj) {
                                if (obj) {
                                    resolve({ message: "Password Updated" });
                                } else {
                                    resolve({ message: "Password Not Updated" });
                                }
                            });
                    } else {
                        resolve({ message: "Invalid Otp" });
                    }
                }
            });
        }
        else {
            UserModel.findOneAndUpdate({ username: userDetail.username }, {
                $set: {
                    password: bcrypt.hashSync(userDetail.password, bcrypt.genSaltSync(8), null)
                }
            },
                { upsert: false, new: true },
                function (err, obj) {
                    if (obj) {
                        resolve({ message: "Password Updated" });
                    } else {
                        resolve({ message: "Password Not Updated" });
                    }
                });
        }

    });
};

AuthController.prototype.resetOtp = function (userDetail) {
    return new Promise(function (resolve, reject) {
        const otp= generateOTPCode();
        VerificationModel.findOneAndUpdate({ username: userDetail.username },
            {
                username: userDetail.username,
                customerNumber: userDetail.customerNumber,
                otp:otp
                
            },{upsert:true,new:true}, function (err, user) {
                console.log(user);
                if (err) {
                    console.log('Error fetching branch');
                    reject(err);
                } else {
                    let message = 'Hi,' + user.otp + ' is your OTP(One Time Password).' +
                        'Please Enter OTP to proceed' + 'Thanks ..!'
                    http.get(CONSTANTS.MESSAGEURL + userDetail.customerNumber + '&msgtxt=' + message, (resp) => {
                        mail.sendEmailClient(user, CONSTANTS.EMAILCONF.otp).done(function (obj) {
                            resolve({ message: "success" });
                        });
                    }).on("error", (err) => {
                        console.log("Error: " + err.message);
                    });

                    setTimeout(function () {
                        VerificationModel.findOneAndDelete({ username: userDetail.username }, function (err, savedObj) {
                            console.log('deleted');
                        })
                    }, 120000)
                }

            });
        //OTPInfo.save()
    });
};

AuthController.prototype.confirm = function (userDetail) {
    return new Promise(function (resolve, reject) {
        VerificationModel.findOne({ username: userDetail.username }, function (err, savedObj) {
            if (savedObj) {
                if (userDetail.otp === savedObj.otp) {
                    var customer = new UserModel({
                        username: userDetail.username,
                        password: bcrypt.hashSync(userDetail.password, bcrypt.genSaltSync(8), null),
                        contact: userDetail.customerNumber,
                        name: userDetail.name,
                        role: 'customer',
                        status: 'active'
                    });
                    customer.save(function (err, user) {
                        console.log(user);
                        if (err) {
                            console.log('Error fetching branch');
                            reject(err);
                        } else {
                            var customerDetail = CustomerModel({
                                username: user.username,
                                name: user.name,
                                customerId: user['_id'],
                                contact: user.contact,
                                address: { houseNumber: "" },
                            });
                            console.log('customer', customerDetail);
                            customerDetail.save(function (err, user) {
                                var notify = NotificationModel({
                                    notification: [{ message: "Registration Successful", date: new Date() }],
                                    username: user.username,
                                    name: user.name,
                                    customerId: user.customerId
                                });
                                notify.save(function (err, user) {
                                    resolve({ message: "Registration Successful" });
                                });
                                // resolve(user.otp);
                            });

                        }
                    })
                    resolve({ message: "Registration Succesful" });
                } else {
                    resolve({ message: "Invalid OTP" });
                }
            } else {
                resolve({ message: "Something Went Wrong, Please click resend OTP" });
            }
        });
    });
};

function generateOTPCode() {
    return Math.floor(Math.random() * 899999 + 100000);
}

module.exports = { 'AuthController': new AuthController() };
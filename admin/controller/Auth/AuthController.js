// Dependencies
var Promise = require('promise');
var AdminModel = require('../../models/Admin_Login_Master');
//var VerificationModel = require('../../models/Customer_Verification');
//var CustomerModel = require('../../models/Customer_Master');
var CONSTANTS = require('../../utilities/Constant').CONSTANTS;
const jwt = require('jsonwebtoken');
var bcrypt = require('bcrypt-nodejs');
var mail = require('../../email/email').sendeMail;

function AuthController() { }

AuthController.prototype.auth = function (userDetail) {
    return new Promise(function (resolve, reject) {
        console.log(userDetail);
        AdminModel.findOne({ username: userDetail.username, role: 'admin' }, function (err, user) {
            console.log(user);
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                if (user && bcrypt.compareSync(userDetail.password, user.password)) {
                    var token = jwt.sign({ username: user.username }, ( process.env.JWT_TOKEN || CONSTANTS.UNITS), { expiresIn: '12h' });
                    resolve({ token });
                }
                else {
                    resolve({ message: 'Invalid User' });
                }
            }
        })
    });
};

AuthController.prototype.cauth = function (userDetail) {
    return new Promise(function (resolve, reject) {
        console.log(userDetail);
        AdminModel.findOne({ username: userDetail.username, role: 'cleaner' }, function (err, user) {
            console.log(user);
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                if (user && bcrypt.compareSync(userDetail.password, user.password)) {
                    var token = jwt.sign({ username: user.username }, ( process.env.JWT_TOKEN || CONSTANTS.UNITS), { expiresIn: '12h' });
                    resolve({ token });
                }
                else {
                    resolve({ message: 'Invalid User' });
                }
            }
        })
    });
};

module.exports = { 'AuthController': new AuthController() };
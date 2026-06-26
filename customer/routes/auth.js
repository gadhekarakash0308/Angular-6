var CONSTANT = require('../utilities/Constant').CONSTANTS;
var authController = require('../controller/Auth/AuthController').AuthController;

module.exports.auth = function (req, res) {  
    authController.auth(req.body).done(function (user) {
        res.send(user);
    });
};

module.exports.register = function (req, res) {  
    authController.register(req.body).done(function (user) {
        res.send(user);
    });
};

module.exports.confirm = function (req, res) {  
    authController.confirm(req.body).done(function (user) {
        res.send(user);
    });
};

module.exports.changePassword = function (req, res) {  
    authController.changePassword(req.body).done(function (user) {
        res.send(user);
    });
};

module.exports.resetOtp = function (req, res) {  
    authController.resetOtp(req.body).done(function (user) {
        res.send(user);
    });
};
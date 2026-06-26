var CONSTANT = require('../utilities/Constant').CONSTANTS;
var authController = require('../controller/Auth/AuthController').AuthController;

module.exports.auth = function (req, res) {  
    authController.auth(req.body).done(function (user) {
        res.send(user);
    });
};

module.exports.cauth = function (req, res) {  
    authController.cauth(req.body).done(function (user) {
        res.send(user);
    });
};


/* module.exports.register = function (req, res) {  
    authController.register(req.body).done(function (user) {
        res.send(user);
    });
};

module.exports.confirm = function (req, res) {  
    authController.confirm(req.body).done(function (user) {
        res.send(user);
    });
}; */
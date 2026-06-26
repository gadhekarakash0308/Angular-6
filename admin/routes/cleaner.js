var CONSTANT = require('../utilities/Constant').CONSTANTS;
var CleanerController = require('../controller/Master/CleanerController').CleanerController;
var jwt_decode = require('jwt-decode');

module.exports.getCleanerDetail = function (req, res) {
    CleanerController.getCleanerDetail(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.viewMyPendingTaskToday = function (req, res) {
    CleanerController.viewMyPendingTaskToday(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.viewAllInternalWash = function (req, res) {
    CleanerController.viewAllInternalWash().done(function (response) {
        res.send(response);
    });
};

module.exports.viewMyInternalWash = function (req, res) {
    CleanerController.viewMyInternalWash(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.viewAllPendingTaskToday = function (req, res) {
    CleanerController.viewAllPendingTaskToday(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.sendCleanerPayment = function (req, res) {
    CleanerController.sendCleanerPayment(req.body, getUser(req)).done(function (response) {
        res.send(response);
    });
};

module.exports.cleanerPaymentRecord = function (req, res) {
    CleanerController.cleanerPaymentRecord(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.registerWash = function (req, res) {
    CleanerController.registerWash(req.body,getUser(req)).done(function (response) {
        res.send(response);
    });
};

module.exports.registerInternalWash = function (req, res) {
    CleanerController.registerInternalWash(req.body,getUser(req)).done(function (response) {
        res.send(response);
    });
};

module.exports.getWashHistory = function (req, res) {
    CleanerController.getWashHistory(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.referCleaner = function (req, res) {
    CleanerController.referCleaner(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.getReferCleaner = function (req, res) {
    CleanerController.getReferCleaner().done(function (response) {
        res.send(response);
    });
};

module.exports.sendMaterialRequest = function (req, res) {
    CleanerController.sendMaterialRequest(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.getMaterialRequest = function (req, res) {
    CleanerController.getMaterialRequest(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.closeMaterialRequest = function (req, res) {
    CleanerController.closeMaterialRequest(req.body,getUser(req)).done(function (response) {
        res.send(response);
    });
};

function getUser(req) {
    return req.headers.authorization ? jwt_decode(req.headers.authorization.split(' ')[1]) : '';
}
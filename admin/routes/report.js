var CONSTANT = require('../utilities/Constant').CONSTANTS;
var ReportController = require('../controller/Report/ReportController').ReportController;
var jwt_decode = require('jwt-decode');

module.exports.getCustomerReport = function (req, res) {
    ReportController.getCustomerReport(req.body).done(function (response) {
        res.send(response);
    });
};

function getUser(req) {
    return req.headers.authorization ? jwt_decode(req.headers.authorization.split(' ')[1]) : '';
}
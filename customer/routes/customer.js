var CONSTANT = require('../utilities/Constant').CONSTANTS;
var CustomerController = require('../controller/Customer/CustomerController').CustomerController;
var QRCode = require('qrcode');
var jwt_decode = require('jwt-decode');
    
module.exports.getCustomerInfo = function (req, res) {
    CustomerController.getCustomerInfo(getUser(req)).done(function (customerList) {
        res.send(customerList);
    });
};

module.exports.getCustomerData = function (req, res) {
    console.log('data',req);
    CustomerController.getCustomerData(req.body).done(function (customerList) {
        res.send(customerList);
    });
};

module.exports.getCustomerList = function (req, res) {
    CustomerController.getCustomerList().done(function (customerList) {
        res.send(customerList);
    });
};

module.exports.getMyPlans = function (req, res) {
    CustomerController.getMyPlans(req).done(function (response) {
        res.send(response);
    });
};

module.exports.wallet = function (req, res) {
    CustomerController.wallet(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.updateWalletOffer = function (req, res) {
    CustomerController.updateWalletOffer(req.body, getUser(req).username).done(function (response) {
        res.send(response);
    });
};

module.exports.getUserActions = function (req, res) {
    CustomerController.getUserActions(getUser(req)).done(function (userAction) {
        res.send(userAction);
    });
};

module.exports.getAllInvitor = function (req, res) {
    CustomerController.getAllInvitor(getUser(req)).done(function (responses) {
        res.send(responses);
    });
};

module.exports.getVisitorDetail = function (req, res) {
    CustomerController.getVisitorDetail(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.setCustomerInfo = function (req, res) {
    CustomerController.setCustomerInfo(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.addVehicle = function (req, res) {
    CustomerController.addVehicle(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.deleteVehicle = function (req, res) {
    CustomerController.deleteVehicle(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.updateVehicle = function (req, res) {
    CustomerController.updateVehicle(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.subscribePlan = function (req, res) {
    CustomerController.subscribePlan(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.renewPlan = function (req, res) {
    CustomerController.renewPlan(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.unSubscribePlan = function (req, res) {
    CustomerController.unSubscribePlan(req.body, getUser(req)).done(function (response) {
        res.send(response);
    });
};

module.exports.getNotifyList = function (req, res) {
    CustomerController.getNotifyList(req.body).done(function (list) {
        res.send(list);
    });
};

module.exports.uploadImage = function (req, res) {
    console.log('test',req.file);
    CustomerController.uploadImage(req).done(function (response) {
        res.send(response);
    });
   
};

module.exports.getCustomerCleaningSchedule = function (req, res) {
    CustomerController.getCustomerCleaningSchedule(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.checkOutVisitor = function (req, res) {
    let visitorDetail = { ...req.body, status: 'Checked Out', checkOutTime: new Date() };
    CustomerController.checkOutVisitor(visitorDetail, req.body._id).done(function (response) {
        res.send(response);
    });
};

module.exports.confirmVisitor = function (req, res) {
    let visitorDetail = { ...req.body };
    CustomerController.confirmVisitor(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.getInvitedVisitorByCode = function (req, res) {
    CustomerController.getInvitedVisitorByCode(req.body.code).done(function (response) {
        res.send(response);
    });
};

module.exports.getFeedBack = function (req, res) {
    CustomerController.getFeedBack().done(function (response) {
        res.send(response);
    });
};

module.exports.sendFeedBack = function (req, res) {
    CustomerController.sendFeedBack(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.closeFeedBack = function (req, res) {
    CustomerController.closeFeedBack(req.body, getUser(req)).done(function (response) {
        res.send(response);
    });
};

module.exports.referCustomer = function (req, res) {
    CustomerController.referCustomer(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.getReferCustomer = function (req, res) {
    CustomerController.getReferCustomer().done(function (response) {
        res.send(response);
    });
};

function getUser(req) {
    return req.headers.authorization ? jwt_decode(req.headers.authorization.split(' ')[1]) : '';
}

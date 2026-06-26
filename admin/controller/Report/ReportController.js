// Dependencies
var Promise = require('promise');
var WashModel = require('../../models/Wash_Info');
var CONSTANTS = require('../../utilities/Constant').CONSTANTS;

function ReportController() { }

ReportController.prototype.getCustomerReport = function (queryObj) {
    return new Promise(function (resolve, reject) {
        console.log('obj', queryObj);
        let queryConditon = createQuery(queryObj);
        console.log(queryConditon);
        WashModel.find(queryConditon, function (err, list) {
            if (err) {
                console.log('Error fetching branch');
                reject(err);
            } else {
                /* list.sort((obj)=>{
                    obj.vehicle.number
                }) */
                resolve(list);
            }
        })
    });
};

function createQuery(queryObj) {
    var queryConditon = {}
    /* if (queryObj.nameofVisitor) {
        queryConditon.nameofVisitor = { $regex: queryObj.nameofVisitor, $options: "i" };
    } */
    if (queryObj.date) {
        queryConditon.cleanedAt = { $gte: new Date(queryObj.date.fromDate), $lte: new Date(queryObj.date.toDate) };
    }
    if (queryObj.number) {
        queryConditon['vehicle.number'] = queryObj.number;
    }
    if (queryObj.customerId) {
        queryConditon['customerId'] = queryObj.customerId;
    }

    if (queryObj.empId) {
        queryConditon['empId'] = queryObj.empId;
    }
    return queryConditon;
}

module.exports = { 'ReportController': new ReportController() };
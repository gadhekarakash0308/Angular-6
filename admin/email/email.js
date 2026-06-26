const nodemailer = require('nodemailer');
var Promise = require('promise');
var moment = require('moment');
var fs = require('fs');
var _ = require('lodash');
var CONSTANTS = require('../utilities/Constant').CONSTANTS;

function sendeMail() { }

sendeMail.prototype.sendEmailClient = function (responseObj, keyObj) {
  return new Promise(function (resolve, reject) {
    let emailObj = createEmailFormat(responseObj, keyObj);
    let transporter = {};

    transporter = nodemailer.createTransport({
      host: 'mx1.hosting24.com',
      port: 587,
      secure: false, // use SSL
      auth: {
        user: 'admin@qexsolutions.co.in',
        pass: 'admin@1234'
      }
    });
    //}

    var mailOptions = {
      from: 'admin@qexsolutions.co.in',
      to: emailObj.to,
      cc: emailObj.cc,
      subject: emailObj.subject,
      html: emailObj.html,
      /* attachments: [
        {filename: responseObj.nameofVisitor + '.png', path : responseObj.capturedImage}
        //{filename: 'qrcode.png',path : responseObj.qrcode}
      ] */
    };

    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
        resolve(error);
      } else {
        console.log('Email sent: ' + info.response);
        resolve(info.response);
      }
    });
  });
}

function createEmailFormat(responseObj, keyObj) {
  //console.log(responseObj.subscription)
  let obj = {};
  if (keyObj.key == 'otp') {
    obj = {
      html: createEmailContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'newuser') {
    obj = {
      html: createNewUserContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'deleteuser') {
    obj = {
      html: createDeleteUserContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'greeting') {
    obj = {
      html: createGreetingContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      //cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'scanwash') {
    obj = {
      html: createWashContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      //cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'refercleaner') {
    obj = {
      html: createReferContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.email],
      cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'material') {
    obj = {
      html: createMaterialContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.email],
      cc: keyObj.cc ? keyObj.cc : ''
    }
  }

  return obj;
}

function createEmailContent(responseObj) {
  return '<h3>Hi,</h3>' +
    '<span>' + responseObj.otp + ' is your OTP(One Time Password).</span><br>' +
    '<span>Please Enter OTP to proceed</span><br>' +
    '<span>Thanks ..!</span><br>'
}

function createNewUserContent(responseObj) {
  return '<h3>Hi Team,</h3>' +
    '<span>User <strong>' + responseObj.username + '</strong> created successfully.</span><br>' +
    '<span>Name <strong>' + responseObj.name + '</strong></span><br>' +
    '<span>User Id <strong>' + responseObj.empId + '</strong></span><br>' +
    '<span>Password <strong> ' + responseObj.pwd + '</strong></span><br>' +
    '<span>Please reply to this email to confirm ..</span><br>' +
    '<span>Then Admin Team will get back to you soon for further action</span><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Thanks ..!</span><br>'
}

function createDeleteUserContent(responseObj) {
  return '<h3>Hi Team,</h3>' +
    '<span>The below user is deleted succesfully..</span><br>' +
    '<span>User <strong>' + responseObj.username + '</strong> deleted successfully.</span><br>' +
    '<span>Name <strong>' + responseObj.name + '</strong></span><br>' +
    '<span>User Id <strong>' + responseObj.empId + '</strong></span><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Thanks ..!</span><br>'
}

function createGreetingContent(responseObj) {
  return '<h3>Dear Customer,</h3>' +
    '<span><strong>' + responseObj.message + '</strong></span><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Curo Team, Thanks ..!</span><br>'
}

function createWashContent(responseObj) {
  return '<h3>Dear Customer,</h3>' +
    '<span><strong>Vehicle Number: ' + responseObj.vehicle.number + '</strong></span><br>' +
    '<span><strong>Subscription Id: ' + responseObj.vehicle.subscriptionId + '</strong></span><br>' +
    '<span><strong>Wash Id: ' + responseObj.washId + '</strong></span><br>' +
    '<span><strong>Cleaned At : ' + responseObj.cleanedAt + '</strong></span><br>' +
    '<span><strong>Cleaned By : ' + responseObj.cleanedBy + '</strong></span><br>' +
    '<span><strong>Remaining Wash : ' + responseObj.vehicle.totalRemainingWash + '</strong></span><br>' +
    '<span><strong>Amount Deducted: ' + responseObj.amount + '</strong></span><br>' +
    '<span><strong>Amount Remaining : ' + responseObj.vehicle.totalAmountRemaining + '</strong></span><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Curo Team, Thanks ..!</span><br>'
}

function createReferContent(responseObj) {
  return '<h3>Dear Sir/Mam,</h3>' +
    '<span>You have been reffered for Car Curo Cleaner Position</span><br>' +
    '<span>Admin Team will get back to you soon for further action</span><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Thanks ..!</span><br>'
}

function createMaterialContent(responseObj) {
  return '<h3>Dear Sir/Mam,</h3>' +
    '<span>New Request for material</span><br>' +     
    '<span>Request Id:'+ responseObj.requestId  +'</span><br>' +
    '<span>Admin Team will get back to you soon for further action</span><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Thanks ..!</span><br>'
}

module.exports = { 'sendeMail': new sendeMail() };
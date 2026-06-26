const nodemailer = require('nodemailer');
var Promise = require('promise');
var moment = require('moment');
var fs = require('fs');
var _ = require('lodash');
var CONSTANTS = require('../utilities/Constant').CONSTANTS;

function sendeMail() { }

sendeMail.prototype.sendEmailClient = function (customerDetail, keyObj) {
  return new Promise(function (resolve, reject) {
    let emailObj = createEmailFormat(customerDetail, keyObj);
    let transporter = {};

    transporter = nodemailer.createTransport({
      host: 'mx1.hosting24.com',
      port: 587,
      secure: false, // use SSL
      auth: {
        user: 'akki.mongo@gmail.com',
        pass: 'admin@1234'
      }
    });
    //}

    var mailOptions = {
      from: 'akki.mongo@gmail.com',
      to: emailObj.to,
      cc: emailObj.cc,
      subject: emailObj.subject,
      html: emailObj.html,
      /* attachments: [
        {filename: customerDetail.nameofVisitor + '.png', path : customerDetail.capturedImage}
        //{filename: 'qrcode.png',path : customerDetail.qrcode}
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
  let obj = {};
  if (keyObj.key == 'otp') {
    obj = {
      html: createEmailContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'subscribe') {
    obj = {
      html: createSubscribeContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      cc: keyObj.cc ? keyObj.cc : ''
    }

  } else if (keyObj.key == 'offer') {
    obj = {
      html: createOfferContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'feedback') {
    obj = {
      html: createFeedbackContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'closefeedback') {
    obj = {
      html: createFeedbackClose(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'unSubscribePlan') {
    obj = {
      html: createunSubscribePlanContent(responseObj),
      subject: keyObj.subject,
      to: [responseObj.username],
      cc: keyObj.cc ? keyObj.cc : ''
    }
  } else if (keyObj.key == 'refercustomer') {
    obj = {
      html: createReferContent(responseObj),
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
    '<span>kindly use this to complete transction.</span><br>' +
    '<span>Please do not share with anyone'+
    '<span>Thanks ..!</span><br>'
}

function createSubscribeContent(responseObj) {
  return '<h3>Dear Customer,</h3>' +
    '<span>You Just Subscribe for <strong>' + responseObj.subscription.planType.toUpperCase() + '</strong> plan.</span><br>' +
    '<span>Subscription Id :<strong>' + responseObj.subscription.subscriptionId + '</strong></span><br>' +
    '<span>Vehicle Number :<strong>' + responseObj.subscription.number + '</strong></span><br><br>' +
    '<span>Thanks for choosing your preferred car cleaning plan</span><br>' +
    '<span>Our Team will get back to shortly</span><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Thanks ..!</span><br>'
}

function createOfferContent(responseObj) {
  let lastTransaction = responseObj.transaction;
  return '<h3>Dear Customer,</h3>' +
    '<span>Your updated wallet amount is <h3>' + responseObj.walletAmount + '</h3> </span>' +
    '<span>Transaction Id: <strong>' + _.last(responseObj.transaction.transactionId) + '</strong></span><br>' +
    '<span>Amount Added: <strong>' + _.last(responseObj.transaction.amount) + '</strong></span><br>' +
    '<span>Remarks: <strong>' + _.last(responseObj.transaction.comment) + '</strong></span><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Thanks ..!</span><br>'
}

function createFeedbackContent(responseObj) {
  return '<h3>Dear Customer,</h3>' +
  '<span>FeedbackId: ' + responseObj.feedbackId + '.</span><br>' +
    '<span>Comments: ' + responseObj.feedback + '.</span><br>' +
    '<span>Admin will get back soon on this</span><br><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Thanks ..!</span><br>'
}

function createFeedbackClose(responseObj) {
  return '<h3>Dear Customer,</h3>' +
  '<span>FeedbackId: ' + responseObj.feedbackId + '.</span><br>' +
    '<span>Comments: ' + responseObj.feedback + '.</span><br>' +
    '<span>Close Comments: ' + responseObj.comment + '.</span><br>' +    
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Thanks ..!</span><br>'
}

function createunSubscribePlanContent(responseObj) {
  return '<h3>Dear Customer,</h3>' +
    '<span>Your services has been stopped.</span><br>' +
    '<span>You Just Subscribe for <strong>' + responseObj.planType.toUpperCase() + '</strong> plan.</span><br>' +
    '<span>Subscription Id :<strong>' + responseObj.subscriptionId + '</strong></span><br>' +
    '<span>Vehicle Number :<strong>' + responseObj.number + '</strong></span><br><br>' +
    '<span>Admin will get back soon on this</span><br><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Thanks ..!</span><br>'
}

function createReferContent(responseObj) {
  return '<h3>Dear Sir/Mam,</h3>' +
    '<span>You have been reffered for Car Curo</span><br>' +
    '<span>Please signup to avail the services.</span><br>' +
    '<span>Link :<strong>http://localhost:4201/signup</strong></span><br>' +    
    '<span>Play Store :<strong>https://play.google.com/store/apps/details?id=com.twitter.android&referrer=utm_source%3Dweb%26utm_medium%3Ddownload</strong></span><br>' +
    '<img src="http://carcuro.in/assets/frontend/images/logo.png" alt="img"/><br>' +
    '<span>Thanks ..!</span><br>'
}


module.exports = { 'sendeMail': new sendeMail() };
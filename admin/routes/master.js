var CONSTANT = require('../utilities/Constant').CONSTANTS;
var MasterController = require('../controller/Master/MasterController').MasterController;
var QRCode = require('qrcode');
var jwt_decode = require('jwt-decode');
const checksum_lib = require('../../checksum/checksum.js');
const qs = require('querystring');
const http = require('http');
const https = require('https');

module.exports.getSubscription = function (req, res) {
	MasterController.getSubscription(req).done(function (response) {
		res.send(response);
	});
};

module.exports.getMaterial = function (req, res) {
	MasterController.getMaterial(req).done(function (response) {
		res.send(response);
	});
};

module.exports.setSubscription = function (req, res) {
	let subsDetail = {
		...req.body,
		createdBy: getUser(req).username,
		createdAt: new Date()
	}
	MasterController.setSubscription(subsDetail).done(function (response) {
		res.send(response);
	});
};

module.exports.addMaterials = function (req, res) {
	MasterController.addMaterials(req.body).done(function (response) {
		res.send(response);
	});
};

module.exports.deleteSubscription = function (req, res) {
	MasterController.deleteSubscription(req.body.id).done(function (response) {
		res.send(response);
	});
};

module.exports.deleteMaterial = function (req, res) {
	MasterController.deleteMaterial(req.body.id).done(function (response) {
		res.send(response);
	});
};

module.exports.updateSubscription = function (req, res) {
	MasterController.updateSubscription(req.body).done(function (response) {
		res.send(response);
	});
};

module.exports.updateMaterial = function (req, res) {
	MasterController.updateMaterial(req.body).done(function (response) {
		res.send(response);
	});
};

module.exports.getDD = function (req, res) {
	MasterController.getDD(req).done(function (response) {
		res.send(response);
	});
};

module.exports.setDD = function (req, res) {
	MasterController.setDD(req.body).done(function (response) {
		res.send(response);
	});
};

module.exports.updateSociety = function (req, res) {
	MasterController.updateSociety(req.body).done(function (response) {
		res.send(response);
	});
};

module.exports.deleteSociety = function (req, res) {
	MasterController.deleteSociety(req.body).done(function (response) {
		res.send(response);
	});
};

module.exports.getCleanerList = function (req, res) {
	MasterController.getCleanerList(req.body).done(function (response) {
		res.send(response);
	});
};

module.exports.sendGreeting = function (req, res) {
	MasterController.sendGreeting(req).done(function (response) {
		res.send(response);
	});
};

module.exports.getCleanerDetails = function (req, res) {
	MasterController.getCleanerDetails(req.body.empId, getUser(req)).done(function (user) {
		res.send(user);
	});
};
module.exports.getUserDetail = function (req, res) {
	MasterController.getUserDetail(req.body.id).done(function (user) {
		res.send(user);
	});
};

module.exports.updateUser = function (req, res) {
	MasterController.updateUser({
		...req.body,
		modifiedBy: getUser(req).username,
		modifiedAt: new Date()
	}).done(function (user) {
		res.send(user);
	});
};

module.exports.updateUserDetails = function (req, res) {
	MasterController.updateUserDetails({
		...req.body,
		modifiedBy: getUser(req).username,
		modifiedAt: new Date()
	}).done(function (user) {
		res.send(user);
	});
};

module.exports.createUser = function (req, res) {
	let userDetail = {
		...req.body,
		status: 'active',
		modifiedBy: getUser(req).username,
		modifiedAt: new Date(),
	};
	MasterController.createUser(userDetail).done(function (user) {
		res.send(user);
	});
};

module.exports.deleteUser = function (req, res) {
	let userDetail = {
		...req.body,
		status: 'inactive',
		modifiedBy: getUser(req).username,
		modifiedAt: new Date()
	};
	MasterController.deleteUser(userDetail).done(function (user) {
		res.send(user);
	});
};

module.exports.getUserList = function (req, res) {
	MasterController.getUserList().done(function (user) {
		res.send(user);
	});
};

module.exports.uploadImage = function (req, res) {
	MasterController.uploadImage(req).done(function (response) {
		res.send(response);
	});
};

module.exports.allocateUser = function (req, res) {
	MasterController.allocateUser(req, getUser(req)).done(function (response) {
		res.send(response);
	});
};

module.exports.customerActivationList = function (req, res) {
	MasterController.customerActivationList().done(function (response) {
		res.send(response);
	});
};

module.exports.planActivate = function (req, res) {
	MasterController.planActivate(req.body, getUser(req)).done(function (response) {
		res.send(response);
	});
};

module.exports.getRating = function (req, res) {
    MasterController.getRating(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.sendRating = function (req, res) {
    MasterController.sendRating(req.body).done(function (response) {
        res.send(response);
    });
};

module.exports.setDDVehicle = function (req, res) {
    MasterController.setDDVehicle(req.body).done(function (response) {
        res.send(response);
    });
};

function getUser(req) {
	return req.headers.authorization ? jwt_decode(req.headers.authorization.split(' ')[1]) : '';
}

module.exports.proceed = function (req, res) {	
	var PaytmConfig = {
		mid: "CKXFqx65356317442532",
		key: "jwk0j6x9Dal4AVMj",
		website: "http://localhost:4201/"
	}
	switch (req.url) {
		case "/proceed":
			var params = {};
			params['MID'] = PaytmConfig.mid;
			params['WEBSITE'] = PaytmConfig.website;
			params['CHANNEL_ID'] = 'WEB';
			params['INDUSTRY_TYPE_ID'] = 'Retail';
			params['ORDER_ID'] = 'TEST_' + new Date().getTime();
			params['CUST_ID'] = req.body.customerId;
			params['TXN_AMOUNT'] = '1.00';
			params['CALLBACK_URL'] = 'http://localhost:4201/dashboard/user';
			params['EMAIL'] = 'viraj@qexsolutions.co.in';
			params['MOBILE_NO'] = '9561593849';

			checksum_lib.genchecksum(params, PaytmConfig.key, function (err, checksum) {

				var txn_url = "https://securegw-stage.paytm.in/theia/processTransaction"; // for staging
				const obj = {
					params,
					checksum
				}
				res.send(obj);
				// var txn_url = "https://securegw.paytm.in/theia/processTransaction"; // for production

				/* var form_fields = "";
				for (var x in params) {
					form_fields += "<input type='hidden' name='" + x + "' value='" + params[x] + "' >";
				}
				form_fields += "<input type='hidden' name='CHECKSUMHASH' value='" + checksum + "' >";

				//res.writeHead(200, { 'Content-Type': 'text/html' });
				res.send({ message: '<html><head><title>Merchant Checkout Page</title></head><body><center><h1>Please do not refresh this page...</h1></center><form method="post" action="' + txn_url + '" name="f1">' + form_fields + '</form><script type="text/javascript">document.f1.submit();</script></body></html>' }); */
				//res.end();
			});
			break;

		case "/callback":

			var body = '';

			 req.on('data', function (data) {
				console.log('on data',data)
				body += data;
			});
			req.on('end', function () {
				var html = "";
				console.log('on data',body)
				var post_data = qs.parse(body);
				console.log('post_data',post_data)
			});

			res.send({resp:body});

			/*req.on('end', function () {
				var html = "";
				var post_data = qs.parse(body);


				// received params in callback
				console.log('Callback Response: ', post_data, "\n");
				html += "<b>Callback Response</b><br>";
				for (var x in post_data) {
					html += x + " => " + post_data[x] + "<br/>";
				}
				html += "<br/><br/>";


				// verify the checksum
				var checksumhash = post_data.CHECKSUMHASH;
				// delete post_data.CHECKSUMHASH;
				var result = checksum_lib.verifychecksum(post_data, PaytmConfig.key, checksumhash);
				console.log("Checksum Result => ", result, "\n");
				html += "<b>Checksum Result</b> => " + (result ? "True" : "False");
				html += "<br/><br/>";



				// Send Server-to-Server request to verify Order Status
				var params = { "MID": PaytmConfig.mid, "ORDERID": post_data.ORDERID };

				checksum_lib.genchecksum(params, PaytmConfig.key, function (err, checksum) {

					params.CHECKSUMHASH = checksum;
					post_data = 'JsonData=' + JSON.stringify(params);

					var options = {
						hostname: 'securegw-stage.paytm.in', // for staging
						// hostname: 'securegw.paytm.in', // for production
						port: 443,
						path: '/merchant-status/getTxnStatus',
						method: 'POST',
						headers: {
							'Content-Type': 'application/x-www-form-urlencoded',
							'Content-Length': post_data.length
						}
					};


					// Set up the request
					var response = "";
					var post_req = https.request(options, function (post_res) {
						post_res.on('data', function (chunk) {
							response += chunk;
						});

						post_res.on('end', function () {
							console.log('S2S Response: ', response, "\n");

							var _result = JSON.parse(response);
							html += "<b>Status Check Response</b><br>";
							for (var x in _result) {
								html += x + " => " + _result[x] + "<br/>";
							}

							res.writeHead(200, { 'Content-Type': 'text/html' });
							res.write(html);
							res.end();
						});
					});

					// post the data
					post_req.write(post_data);
					post_req.end();
				});
			}); */

			break;
	}
}
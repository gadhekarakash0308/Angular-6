// Get dependencies
const express = require('express');
const path = require('path');
const http = require('http');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const expressJwt = require('express-jwt');
const multer = require('multer');
const CONSTANT = require('./customer/utilities/Constant').CONSTANTS;
const routeLogin = require('./customer/routes/auth');
const routerCustomer = require('./customer/routes/customer');
const routerReport = require('./admin/routes/report');
const webpush = require("web-push");


//Admin
const routeAdminLogin = require('./admin/routes/auth');
const routerMaster = require('./admin/routes/master');
const routerCleaner = require('./admin/routes/cleaner');

const fs = require('fs')
const cors = require('cors');
//const https = require('https')

const app = express();
app.use(express.static(path.join(__dirname, 'dist/newApp')));


var admin = require("firebase-admin");

var serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://car-app-b6023.firebaseio.com"
});

//var registerationTOken = "dzdPLcNs9bc:APA91bHcB1pE92_tgwyqvostkIOwO8n5hLYHTiW_br1Bdd96KDlpI8BxjlUHhn19EsCxozh2Vg9Ihn1kMD6b2Cddgbbcy7kQy_ceTOfHvTFV_e7NA0vyU-phUdgc67sGX-y0Hep7QD6_";
var registerationTOken = "cZysz312BYs:APA91bHmOsHJWk4KzDitx4gzvAb5G4PnH8nTqvV_Fc7aaDBF7p5y4JC-adVUJNIachCek8z41G82uqltmsO9vEAoq73Ccor96EA9WL_ERKPKaUs9KkGejCXi6c_6NnFTv6P1DQblvF5R"
var payload = {
	data :{
		title : "New Message",
		body:"Test Mesage Android"
	}
}

var options = {
	priority : "high",
	timeToLive:60*60*24
}

admin.messaging().sendToDevice(registerationTOken,payload,options).then(response => {
	console.log('response',response)
})
.catch(err =>{	
	console.log('error',err.results[0].error)
})

/* admin.messaging().sendToDevice(registerationTOken,payload,options).then(response => {
	console.log('response',response)
})
.catch(err =>{	
	console.log('error',err.results[0].error)
}) */

const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		//console.log('req ----', file);
		cb(null, './dist/newApp/uploads');
	},
	filename: function (req, file, cb) {
		//console.log('req ----', req.body);
		id = req.body.empId ? req.body.empId : req.body.customerId ? req.body.customerId : '';
		cb(null, id + "_" + file.originalname);
	}
});

const fileFilter = (req, file, cb) => {
	// reject a file
	if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
		cb(null, true);
	} else {
		cb(null, false);
	}
};

const upload = multer({
	storage: storage,
	limits: {
		fileSize: 1024 * 1024 * 5
	},
	fileFilter: fileFilter
});

//DB Connection
const mongoDB = 'mongodb://127.0.0.1/curo-app';
const option = {
	socketTimeoutMS: 30000,
	keepAlive: true,
	reconnectTries: 30000
};
mongoose.connect(mongoDB, option);
mongoose.Promise = global.Promise;
const db = mongoose.connection;

db.on('open', function () {
	console.log('DB Connected');
});
db.on('error', console.error.bind(console, 'MongoDB connection error:'));

app.use(cors());
// Parsers for POST data
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: false }));

// Point static path to dist

// Customer

//Login
app.post('/auth', routeLogin.auth);
app.post('/register', routeLogin.register);
app.post('/confirm', routeLogin.confirm);
app.post('/resetOtp', routeLogin.resetOtp);
app.post('/changePassword', routeLogin.changePassword);

//Application
app.get(CONSTANT.API.getCustomerInfo, routerCustomer.getCustomerInfo);
app.get(CONSTANT.API.getCustomerList, routerCustomer.getCustomerList);
app.post(CONSTANT.API.getCustomerData, routerCustomer.getCustomerData); //temprorary fix
app.post(CONSTANT.API.getMyPlans, routerCustomer.getMyPlans);
app.post(CONSTANT.API.wallet, routerCustomer.wallet);
app.post(CONSTANT.API.updateWalletOffer, routerCustomer.updateWalletOffer);
app.post(CONSTANT.API.setCustomerInfo, routerCustomer.setCustomerInfo);
app.post(CONSTANT.API.addVehicle, routerCustomer.addVehicle);
app.post(CONSTANT.API.deleteVehicle, routerCustomer.deleteVehicle);
app.post(CONSTANT.API.updateVehicle, routerCustomer.updateVehicle);
app.post(CONSTANT.API.subscribePlan, routerCustomer.subscribePlan);
app.post('/sendFeedBack', routerCustomer.sendFeedBack);
app.post('/closeFeedBack', routerCustomer.closeFeedBack);
app.get('/getFeedBack', routerCustomer.getFeedBack);
app.post('/unSubscribePlan', routerCustomer.unSubscribePlan);
app.post('/renewPlan', routerCustomer.renewPlan);
app.post('/referCustomer', routerCustomer.referCustomer);
app.get('/getReferCustomer', routerCustomer.getReferCustomer);
app.post('/getNotifyList', routerCustomer.getNotifyList);
app.post(CONSTANT.API.uploadImage, upload.single(CONSTANT.LABELS.profile), routerCustomer.uploadImage);

//Admin
app.post('/admin', routeAdminLogin.auth);
app.post(CONSTANT.API.createUser, routerMaster.createUser);
app.post(CONSTANT.API.deleteUser, routerMaster.deleteUser);
app.post(CONSTANT.API.updateUser, routerMaster.updateUser);
app.post(CONSTANT.API.updateUserDetails, routerMaster.updateUserDetails);
app.post(CONSTANT.API.sendGreeting, routerMaster.sendGreeting);
app.get(CONSTANT.API.getUserList, routerMaster.getUserList);
app.post(CONSTANT.API.getCleanerList, routerMaster.getCleanerList);
app.post(CONSTANT.API.getCleanerDetails, routerMaster.getCleanerDetails);
app.post(CONSTANT.API.uploadCleanerImage, upload.single(CONSTANT.LABELS.profile), routerMaster.uploadImage);

app.get(CONSTANT.API.getSubscription, routerMaster.getSubscription);
app.post(CONSTANT.API.setSubscription, routerMaster.setSubscription);
app.post(CONSTANT.API.updateSubscription, routerMaster.updateSubscription);
app.post(CONSTANT.API.deleteSubscription, routerMaster.deleteSubscription);
app.get(CONSTANT.API.getDD, routerMaster.getDD);
app.post(CONSTANT.API.setDD, routerMaster.setDD);
app.post('/updateSociety', routerMaster.updateSociety);
app.post('/deleteSociety', routerMaster.deleteSociety);
app.get('/customerActivationList', routerMaster.customerActivationList);
app.post('/planActivate', routerMaster.planActivate);
app.post('/proceed', routerMaster.proceed);
app.post('/callback', routerMaster.proceed);
app.post('/allocateUser', routerMaster.allocateUser);
app.post('/sendRating', routerMaster.sendRating);
app.post('/getRating', routerMaster.getRating);
app.post('/setDDVehicle', routerMaster.setDDVehicle);
app.post('/addMaterials', routerMaster.addMaterials);
app.get('/getMaterial', routerMaster.getMaterial);
app.post('/updateMaterial', routerMaster.updateMaterial);
app.post('/deleteMaterial', routerMaster.deleteMaterial);

//Cleaner
app.post('/cauth', routeAdminLogin.cauth);
app.post('/getCleanerDetail', routerCleaner.getCleanerDetail);
app.post('/viewMyPendingTaskToday', routerCleaner.viewMyPendingTaskToday);
app.post('/viewMyInternalWash', routerCleaner.viewMyInternalWash);
app.get('/viewAllInternalWash', routerCleaner.viewAllInternalWash);
app.get('/viewAllPendingTaskToday', routerCleaner.viewAllPendingTaskToday);
app.post('/cleanerPaymentRecord', routerCleaner.cleanerPaymentRecord);
app.post('/sendCleanerPayment', routerCleaner.sendCleanerPayment);
app.post('/registerWash', routerCleaner.registerWash);
app.post('/registerInternalWash', routerCleaner.registerInternalWash);
app.post('/getWashHistory', routerCleaner.getWashHistory);
app.post('/referCleaner', routerCleaner.referCleaner);
app.get('/getReferCleaner', routerCleaner.getReferCleaner);
app.get('/getMaterialRequest', routerCleaner.getMaterialRequest);
app.post('/sendMaterialRequest', routerCleaner.sendMaterialRequest);
app.post('/closeMaterialRequest', routerCleaner.closeMaterialRequest);

//Report
app.post('/getCustomerReport', routerReport.getCustomerReport);

app.use(expressJwt({ secret: process.env.JWT_TOKEN || CONSTANT.UNITS }).unless({
	path: CONSTANT.PATH
}));

app.get(CONSTANT.API.getUserActions, routerCustomer.getUserActions);

// Catch all other routes and return the index file
app.get('*', (req, res) => {
	console.log('Loading App..')
	//res.sendFile(path.join(__dirname, 'index.html'));
	const index = path.join(__dirname, 'dist/newApp', 'index.html');
	res.sendFile(index);
});

const httpsOptions = {
	key: fs.readFileSync('./security/cert.key'),
	cert: fs.readFileSync('./security/cert.pem')
}// Get port from environment and store in Express.

//console.log('process.env',process.env);

//const port = process.env.PORT || '4201';
const port = '4201';
app.set('port', port);

/* const server = https.createServer(httpsOptions, app)
    .listen(port, () => {
        console.log('Server Running At ' + port);
}) */

const server = http.createServer(app).listen(port, () => console.log(`APP running on localhost:${port}`));
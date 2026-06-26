var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({  
  username: String,
  name: String,
  customerId: String,
  address: Object,
  gpsLocation:String,
  contact: {type: String, index: true},
  image: { type: String},
  vehicle:Array
});
module.exports = mongoose.model('Customer_Master', userSchema);
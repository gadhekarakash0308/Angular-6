var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({
    name: String,
    email: String,
    contact:String,
    referredBy:String,
    referredAt:Date
  });
  module.exports = mongoose.model('Customer_Refer', userSchema);
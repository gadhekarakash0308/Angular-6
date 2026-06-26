// Dependencies
var mongoose = require('mongoose');

// Model Definition
var userSchema = new mongoose.Schema({
    username: String,
    customerNumber: String,    
    otp: String,
    isValid: Boolean
});

// Export module.
module.exports = mongoose.model('Customer_Verification', userSchema);
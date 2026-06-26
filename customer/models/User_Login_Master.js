// Dependencies
var mongoose = require('mongoose');
var CONSTANT = require('../utilities/Constant').CONSTANTS;

// Model Definition
var userSchema = new mongoose.Schema({
    username: String,
    password: String,
    contact:String,
    role: { type: String, enum: ['superadmin', 'cleaner','customer'] },
    status: String,
    modifiedAt: Date,
    customerId:String,
    name:String
});

// Export module.
module.exports = mongoose.model('User_Login_Master', userSchema);
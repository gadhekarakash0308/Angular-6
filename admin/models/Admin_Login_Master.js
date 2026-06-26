// Dependencies
var mongoose = require('mongoose');
var CONSTANT = require('../utilities/Constant').CONSTANTS;

// Model Definition
var userSchema = new mongoose.Schema({
    username: String,
    password: String,
    name:String,
    contact:String,
    role: { type: String, enum: ['superadmin','admin', 'supervisor','cleaner'] },
    status: String,
    modifiedBy:String,
    modifiedAt: Date,
    empId:String,
});

// Export module.
module.exports = mongoose.model('Admin_Login_Master', userSchema);
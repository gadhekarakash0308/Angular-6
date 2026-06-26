// Dependencies
var mongoose = require('mongoose');
var CONSTANT = require('../utilities/Constant').CONSTANTS;

// Model Definition
var userSchema = new mongoose.Schema({
    empId: String,
    role:{ type: String, enum: ['supervisor','cleaner'] },
    allocation:Object,
    status:String
});

// Export module.
module.exports = mongoose.model('Allocation_Master', userSchema);
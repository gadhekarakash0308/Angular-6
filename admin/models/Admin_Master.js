// Dependencies
var mongoose = require('mongoose');
var CONSTANT = require('../utilities/Constant').CONSTANTS;

// Model Definition
var userSchema = new mongoose.Schema({
    email: String,
    contact:String,
    alternateContact:Number,
    empId:String,
    name:String,
    address:Object,
    bank:Object,
    IdType:String,
    IdNumber:String,
    skills:Array,
    rating:Number,
    role:String,
    joiningDate:Date,
    image: { type: String},
    status:String,
    customerRating: Array,
    average:Number,
    transaction:Array
});

// Export module.
module.exports = mongoose.model('Admin_Master', userSchema);
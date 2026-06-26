var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({
    email: String,
    empId: String,
    status:String,
    createdAt:Date,
    closedAt:Date,
    requestId:String,
    comment:Array,
    modifiedBy:String,
    adminComment:String

  });
  module.exports = mongoose.model('Material_Master', userSchema);
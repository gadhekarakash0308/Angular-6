var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({
    username: String,
    feedback: String,
    status:String,
    createdAt:Date,
    closedAt:Date,
    feedbackId:String,
    comment:String,
    modifiedBy:String

  });
  module.exports = mongoose.model('Feedback_Master', userSchema);
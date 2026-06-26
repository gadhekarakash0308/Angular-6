var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({  
  username: String,
  name: String,
  customerId: String,
  notification:Array
});
module.exports = mongoose.model('Notification_Master', userSchema);
var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({
    customerId:String,
    number:String,
    type:String,
    subscription:Array
});
module.exports = mongoose.model('internal_request', userSchema);
var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({  
    type : String,
    description : String,
    createdBy : String,
    createdAt : Date,
    total:Number,
    small:Number,
    medium:Number,
    large:Number,
    premium:Number,
    tw:Number
});
module.exports = mongoose.model('Subscription_Master', userSchema);
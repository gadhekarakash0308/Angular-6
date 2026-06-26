var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({  
    type : String,
    description : String,
    createdBy : String,
    createdAt : Date,
    amountPerWash : Number,
    totalAmount:Number
});
module.exports = mongoose.model('Subscription_Master', userSchema);
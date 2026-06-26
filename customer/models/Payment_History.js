var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({  
  customerId: String,
  transaction: {  
    transactionId: String,
    transactionStatus: String,
    transactionTime: Date,
    amount:Number,
    modifiedBy:String,
    transactionType:String,
    subscriptionId:String,
    comment:String    
  },
  walletAmount:Number   
});
module.exports = mongoose.model('Payment_History', userSchema);
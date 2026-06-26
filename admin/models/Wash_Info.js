var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({
    username: String,
    customerId: String,
    empId: String,
    vehicle: Object,
    washId: String,
    cleanedAt: Date,
    cleanedBy: String,
    amount: Number,
});
module.exports = mongoose.model('Wash_Info', userSchema);
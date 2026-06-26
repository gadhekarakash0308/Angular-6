// Dependencies
var mongoose = require('mongoose');

// Model Definition
var userSchema = new mongoose.Schema({
    prefix: { type: Number, required: true, index: { unique: true } },
    count:  { type: Number, required: true }
});

// Export module.
module.exports = mongoose.model('Employee_Id', userSchema);
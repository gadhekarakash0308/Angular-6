// Dependencies
var mongoose = require('mongoose');

// Model Definition
var userSchema = new mongoose.Schema({
    routerLink: String,
    toolTip: String,    
    class: String,
    access: Object
});

// Export module.
module.exports = mongoose.model('User_Action', userSchema);
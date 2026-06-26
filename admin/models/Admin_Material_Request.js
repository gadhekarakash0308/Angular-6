var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({  
    description : String,
    materialId: String,
    price:Number,
});
module.exports = mongoose.model('Admin_Material_Master', userSchema);
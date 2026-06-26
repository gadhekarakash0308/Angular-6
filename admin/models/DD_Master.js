var mongoose = require('mongoose');

var userSchema = new mongoose.Schema({
    vehicle: {
        type: Object,
        vtype: Array,
        brand: Array,
        model: Array
    },
    profile: {
        type: Object,
        city: Array,
        area: Array,
        society: Array
    },
});
module.exports = mongoose.model('dd_Master', userSchema);
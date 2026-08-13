const mongoose = require('mongoose'); 


const menuSchema = mongoose.Schema({
    name : {
        type: String,
        required: true
    },
     description: {
        type: String,
        required: true
    },
     price: {
        type: Number,
        required: true
    },
     category: {
        type: String,
        required: true
    },
     isAvailable : {
        type: String,
        required: true
    }
}, {timeStamp: true});

const menuModel = mongoose.model('menuItems', menuSchema);

module.exports = menuModel;
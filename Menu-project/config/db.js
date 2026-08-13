const mongoose = require('mongoose');


const database = () => {
    mongoose.connect('mongodb://localhost:27017').then(() => {
        console.log('database connected successfully');
    }).catch((err) => {
        console.log('database not connected');
    });
}

// database();

module.exports = database;
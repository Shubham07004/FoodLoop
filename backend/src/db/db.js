const mongoose = require('mongoose');

function connectDB() {
    mongoose.connect(process.env.MONGO_URI, {
        dbName: 'food-view-new'
    })
        .then(() => {
            console.log("MongoDB Atlas connected");
        })
        .catch((err) => {
            console.log("MongoDB connection error:", err);
        });
}

module.exports = connectDB;
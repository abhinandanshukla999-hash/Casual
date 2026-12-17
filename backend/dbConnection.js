const mongoose = require('mongoose');

const connectDb = async () => {
    try {
       await mongoose.connect("mongodb://127.0.0.1:27017/studentData");
        console.log("DB connected successfully")
            

    }
    catch (e) {
        console.log("Something error occured at DB connection",e);
    }
}


module.exports = { connectDb }
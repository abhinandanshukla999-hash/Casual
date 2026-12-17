const mongoose = require('mongoose');

const studentData = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    dob: {
        type: Date,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    roll_no: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    pincode: {
        type: String,
        required: true
    },
    city: {
        type: String,

    },
    state: {
        type: String
    },
    department: {
        type: String
    },
    course: {
        type: String
    },
    address: {
        type: String
    },
    year: {
        type: String
    }



}, { timestamps: true });

const student = mongoose.model("studentData", studentData)
module.exports = student
const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    first_name: String,
    last_name: String,
    dob: Date,
    ph_no: String,
    email:{type:String,unique:true},
    aadhar_no : String,
    adress:String
})
module.exports = mongoose.model('User',userSchema);
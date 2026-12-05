const mongoose = require("mongoose")

const UserDataSchema = new mongoose.Schema({
    name:String,
    phone:{type:String, unique:true, sparse:true},
    email:{type:String, unique:true},
    password:String,
    googleId:String
});

const UserDataModel = mongoose.model("Register",UserDataSchema)
module.exports = UserDataModel
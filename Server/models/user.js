const mongoose = require('mongoose');

 const user = mongoose.Schema({
    name  : String,
    emial : String,
    age : Number
 });

 const userModel = mongoose.model("CRUD",user);

 module.exports  = userModel;
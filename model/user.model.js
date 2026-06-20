const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        // trim:true
    },
    number:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true,
        minlength:6
    },
    age:{
        type:String,
        required:true,
    },
    
    gender:{
        type:String,
        required:true
    },goal:{
        type:String,
        required:true
    },
    weight:{
        type:String,
        required:true
        
    },height:{
        type:String,
        required:true
        
    }
    
// name, email, number, password, age,gender,goal,weight, height   

});

const User = mongoose.model("users", userSchema);

module.exports = User;
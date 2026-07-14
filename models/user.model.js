const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
    },

    role:{
        type:String,
        enum:["Admin","Sales Representative","Manager"],
        default:"Sales Representative"
    }

}
);
const user = mongoose.model("CRMusers",userSchema);
module.exports=user;


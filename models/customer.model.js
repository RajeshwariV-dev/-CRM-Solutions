const mongoose=require("mongoose");

const customerSchema=new mongoose.Schema({

    firstName:{
        type:String,
        required:true
    },

    lastName:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    phone:{
        type:String
    },

    company:{
        type:String
    },

    address:{
        type:String
    },

    city:{
        type:String
    },

    state:{
        type:String
    },

    country:{
        type:String
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "CRMusers"
    }

});


const CustomerTask = mongoose.model("Customer",customerSchema);
module.exports=CustomerTask;

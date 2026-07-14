const mongoose = require("mongoose");

const dbConnection = async()=>{
    try {
        await mongoose.connect(process.env.DBPORT);
        console.log("DataBase got connected");
    }
    catch(err){
     console.log(err);
     process.exit(1);
    }

};
module.exports=dbConnection;
const express = require("express");
const app =express();
require("dotenv").config();
const dbConnection = require("./config/dbConnection.config");

const userRouter = require("./routes/user.route");
const customerRouter = require("./routes/customer.route");

const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

app.use(express.json());
app.use("/user",userRouter);
app.use("/customer",customerRouter);

dbConnection();
app.listen(process.env.PORT,() =>{
console.log(`server up and running ${process.env.PORT}`);
});


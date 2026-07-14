const userModel = require("../models/user.model");

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

//registerAPi
const registerApi = async (req, res)=>{
    try{
        if(!req.body){
            res.status(400).json({message:"request is required"});
        }
  const {name,email,password,role}= req.body;
  //emailcheck
   const emailCheck = await userModel.findOne({email});

   if(emailCheck){
   return  res.status(400).json({message:"User already exist "});
   }

   //process & salt num=10
   const hashPassword = await bcrypt.hash(password,10);


   const newUser = await userModel.create({name,email,password:hashPassword,role});
   res.status(201).json({newUser});
    }catch(err){
        res.status(500).json({message:"Internal server error"});
    }

};

const loginApi = async (req, res) => {
    try {
        // login logic

        const { email, password } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User account not found" });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({ message: "Invalid Password" });
        };
        const token = jwt.sign(
            { userId: user._id, username: user.username, email: user.email, role:user.role },
            process.env.jwt_secret,
            { expiresIn: '24h' }
        );

        res.status(200).json({ message: "Login Successful", token });

    } catch (err) {
        res.status(500).json({ message: "User login failed" });
    }
}


module.exports ={registerApi,loginApi};
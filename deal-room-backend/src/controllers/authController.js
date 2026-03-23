const User=require("../models/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

const register=async(req,res)=>{
    try{
        const {name,email,password,role}=req.body;
        const isMatch=await User.findOne({email});

        if(isMatch){
            return res.status(400).json({message:"User already exist"})
        }
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const user=await User.create({
            name ,email,password:hashedPassword ,role
        })

        res.status(201).json({
            message:"User registered Successfully",
            user
        })

    }
    catch(error){

        return res.status(500).json({message:error.message})

    }
}

const login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        const isUser=await User.findOne({email});

        if(!isUser){
            return res.status(400).json({message : "Invalid Credentials"})
        }

        const isMatch=await bcrypt.compare(password,isUser.password);
        if(!isMatch){
            return res.status(400).json({message :"Invalid Credentials"});
        }
        const token=jwt.sign(
            {id:isUser._id,role:isUser.role},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
    
        )

        res.status(201).json({
            message:"Login Successfull",
            token
        })
    }
    catch(error){

        return res.status(500).json({message:error.message});

    }
}

module.exports={register,login}
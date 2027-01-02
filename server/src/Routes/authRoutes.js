const {Router}=require('express');
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const User=require("../models/user");
const { signupValidation, loginValidation } = require('../middleware/validateBody');
const { signupLimiter, loginLimiter } = require('../middleware/rateLimiter');

const router=Router();

router.post('/signup', signupLimiter, signupValidation, async(req,res)=>{
    const {username,email,password1,password2}=req.body;
    if(password1!==password2){
        return res.status(200).json({message:"Password Does Not Match"});
    }
    const ispresent=await User.findOne({email:email});
    if(ispresent){
        return res.status(200).json({message:"Email Already Exists"});
    }
    const password=await bcrypt.hash(password1,10);
    const user=await User.create({username,email,password});
    user.save();
    return res.status(200).json({message:`Success`});
})

router.post("/login", loginLimiter, loginValidation, async(req,res)=>{
    const {email,password}=req.body;
    const user=await User.findOne({email:email});
    if(user)
    {
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch)
            return res.status(400).json({message:"Invalid Crendentials"});
    }
    else
        return res.status(400).json({message:"Invalid Crendentials"});
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1d'});
    return res.json({"user":user.username, token:token, message:"Success"});
})

module.exports=router;
const express = require("express");
const router = express.Router();
const authMiddleware=require("../middlewares/authMiddleware");
const roleMiddleware=require("../middlewares/roleMiddleware");

router.get("/protected",authMiddleware,(req,res)=>{
    res.json({
    message: "You are authorized",
    user: req.user,
  });

})

router.get("/seller",authMiddleware,roleMiddleware("seller"),(req,res)=>{
    return res.status(201).json({message : "Seller Request Granted"})

})

router.get("/buyer",authMiddleware,roleMiddleware("buyer"),(req,res)=>{
    return res.status(201).json({message : "Buyer Request Granted"})

})

module.exports=router;
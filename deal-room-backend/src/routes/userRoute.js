const {register,login}=require("../controllers/authController");
const express=require("express");
const router=express.Router();
router.post("/reg",register);
router.post("/log",login);
module.exports=router;
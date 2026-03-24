const express=require("express");
const router=express.Router();

const authMiddleware=require("../middlewares/authMiddleware");
const roleMiddleware=require("../middlewares/roleMiddleware");
const {createDeal , updateDeal , getDeal}=require("../controllers/dealController");

//buyer create deal
router.post("/",authMiddleware,roleMiddleware("buyer"),createDeal);

router.get("/",authMiddleware,roleMiddleware,getDeal);

router.put("/:id",authMiddleware,roleMiddleware("seller"),updateDeal);
module.exports=router;
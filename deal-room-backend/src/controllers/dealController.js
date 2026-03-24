const Deal=require("../models/Deal");
exports.createDeal=async(req,res)=>{
    try{

        const {title,description,price,sellerId}=req.body;
        const deal=await Deal.create({
            title,description,price,seller:sellerId
        })

        res.status(201).json({
            message:"Deal Created Successfully",
            deal
        })
    }
    catch(error){
        return res.status(500).json({message:error.message})
    }

}

exports.getDeal=async()=>{
    try{
        const deals=await Deal.find({
            $or:[{buyer:req.user._id},{seller:req.user._id}],
        }).populate("buyer seller","name email")

        res.json(deals)

    }
    catch(error){
        return res.status(500).json({
            message:error.message
        })
    }
}

exports.updateDeal=async(req,res)=>{
    try{
        const status=req.body;

        const deal=await Deal.findById(req.params.id);

        if(!deal){
            return res.status(404).json({message:"Deal not found"})
        }

        if(req.user.role!=="seller"){
            return res.status(403).json({message:"Only seller can update the deal"})

        }

        deal.status=status;
        await deal.save();
        res.status(201).json({
            message :"Deal updated",
            deal
        })

    }
    catch(error){
        return res.status(500).json({message:error.message})
    }
}
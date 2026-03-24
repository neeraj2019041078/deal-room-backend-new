const mongoose=require("mongoose");
const dealSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description :String,
    price:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        enum:["pending","negotiating","accepted","rejected"],
        default:"pending"
    },
    buyer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    seller:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }

},{
    timestamps:true
})

module.exports=mongoose.model("Deal",dealSchema);
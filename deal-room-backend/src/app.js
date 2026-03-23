const express=require("express");
const authRoutes=require("./routes/userRoute");
const testRoutes=require("./routes/testRoute");
const logger=require("./middlewares/logger")
const app=express();


app.use(express.json());
app.use(logger);

app.use("/api/auth",authRoutes);
app.use("/api/test",testRoutes);

app.get("/",(req,res)=>{
    console.log("API is running ............")
    res.send("API is running")
})
app.get("/api/health",(req,res)=>{
    res.json({status: "OK"})
})

module.exports=app;
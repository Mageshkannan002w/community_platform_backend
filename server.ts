
import express from "express";
import dotenv from "dotenv"
import cors from "cors"
dotenv.config();
const PORT = process.env.PORT || 3000;
const app=express();
app.use(cors({
    origin:"*",
    allowedHeaders:"*",
    methods:"*"
}))
app.use(express.json());
app.get("/health",(req,res)=>{
    return res.json({"message":{
        "status":"ok"
    }})
})
app.listen(PORT,()=>{
    console.log(`Server is running in port ${PORT}`);
    
})
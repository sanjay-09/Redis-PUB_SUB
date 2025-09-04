import express from "express";
import axios from "axios"
import connect from "./db/index.js";
import Note from "./Model/note.js";
import bodyParser from "body-parser";
import cors from "cors";
import {redis, redisPub, redisSub} from "./client/index.js"
import { subscribe } from "diagnostics_channel";
import initiateRedisPubSub from "./redis.js";




const app=express();
app.use(bodyParser.json());
app.use(cors({
    origin:"*"
}))


initiateRedisPubSub();

app.get("/",async(req,res)=>{
    try{
     
     const value=await redis.hgetall("bike:1");
     return res.status(500).json({
        value:value
     })
        

    }
    catch(err){
        return res.status(500).json({
            msg:"ok"

        })
    }
})





app.post("/create/note",async(req,res)=>{
    try{
        const data=await Note.create(req.body);
        return res.status(200).json(
           {
             data:data,
            message:"successfull"
           }
        )

    }
    catch(err){
        return res.status(500).json({
            message:"err"
        })
    }
})

app.get("/get/note",async(req,res)=>{
    try{
        const data=await Note.find();
        return res.status(200).json({
            data:data,
            msg:"success"
        })

    }
    catch(err){
         return res.status(500).json({
            message:"err"
        })
        
    }
})



app.listen(3000,async()=>{
    console.log(`listening on the port 3000`)
    await connect();
    console.log("db us connected");
    console.log(new Date())

   

})
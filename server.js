const express=require("express");
const  apiClient = require('./apiClient');
require("dotenv").config();
const app=express();
const port = process.env.PORT || 3001;


app.get(("/api/fun-fact"),async(req,res)=>{
    try{
const response=await apiClient.get("/random");

  res.json({fact: response.data.text});
    }
    catch(error){
       console.error("Error fetching fun fact:", error.message);
      res.status(500).json({ error: "Could not fetch fun fact" });
    
    }
})


app.listen(port,()=>{
    console.log(`listening to https//:localhost:${port}`);
})
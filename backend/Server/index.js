const express  = require('express')
const mongoose = require('mongoose')


const app = express()
mongoose.connect("mongodb://localhost:27017/Aman")
    .then(()=>{
        console.log("Mongodb Connected")
    })
    .catch((err)=>{
        console.log(err)
    });
require("dotenv").config();
const express =require('express');
const connectdb=require('./utils/db')
const cors=require('cors')

const app =express();
app.use(cors({
  origin: process.env.FRONT_URL
}));
const todorouter=require('./routers/todo-router');
const { config } = require('dotenv');

app.use(express.json());

app.use('/', todorouter);

connectdb();
const port=process.env.PORT || 3000;
app.listen(port,()=>{
    console.log(`server is running on port${port}`)
})
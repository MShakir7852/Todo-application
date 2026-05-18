const mongoose= require('mongoose');

const connectdb=()=>{
    try {
        const conn=mongoose.connect(process.env.MONGO_URI)
        console.log(`db is connected`);
    } catch (error) {
        console.log(error);
    }
} 

module.exports=connectdb;
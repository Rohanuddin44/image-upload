import mongoose from "mongoose";

let isConnected=false

const connectDb=async() =>{
    try {
       if(!isConnected){
        console.log("Db is connected");
        return
       } 
       const con =await mongoose.connect(process.env.MONGO_URI)
       isConnected =true
       console.log("DB connected =>",con.connection.host)



    } catch (error) {
        console.log("DB connection Error =>",error)
    }
}
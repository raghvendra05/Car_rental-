import mongoose from "mongoose"
// import url from  process.env.MONGODB_URL

const connectDB = async ()=>{
    try{
        mongoose.connection.on("connected",()=>console.log("Database connected"));
        
        const connection=await mongoose.connect(`${process.env.MONGODB_URL}/car-rental`)
    }catch(error){
        console.log(error.message)
    }
}


export default connectDB
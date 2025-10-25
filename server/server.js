import "dotenv/config";
import db from"./configs/db.js"
// When frontend tries to call backend, the browser blocks it unless CORS is enabled.
import cors from "cors"
import express from "express";
import userRouter from "./routes/userRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";



const app = express()




// coonected data
await db() 

app.use(cors())
app.use(express.json())

app.get("/",(req,res)=>{
    res.send("server is runing")
})

app.use('/api/user',userRouter)
app.use('/api/owner',ownerRouter)
app.use('/api/bookings',bookingRouter)



app.listen(3000,()=>{
    console.log("server is runing at 3000")
})





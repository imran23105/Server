import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import { PORT } from './config/config.js'
import userRoutes from './routes/user.js'
import BusRoutes from './routes/bus.js'
import ticketRoutes from './routes/ticket.js'
import { buildAdminJS } from './config/setup.js'

dotenv.config()

const app=express()

// Routes
app.use("/user",userRoutes);
app.use("/bus",BusRoutes);
app.use("/ticket",ticketRoutes);

const corsOptions={
    origin:'*',
    methods:["GET", "POST", "PUT", "DELETE"],
    allowedHeaders:['Content-Type',"Authorization"]
}
app.use(cors(corsOptions))

app.use(express.json())

const start=async()=>{
    try{
        await connectDB(process.env.MONGO_URI);
        await buildAdminJS(app);
        app.listen(PORT ,"0.0.0.0",()=>{
            console.log(`Server started at http://localhost:${PORT}/admin`);
        })
    }
    catch(err){
            console.log("ERRor",err)
    }
} 

start();
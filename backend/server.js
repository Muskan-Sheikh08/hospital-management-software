import express from 'express';
import dotenv from "dotenv";
import connectDb from './utilities/connectDB.js';
import router from "./routes/patient-route.js"
dotenv.config();
let PORT = process.env.PORT || 8000;
let DATABASE = process.env.DATABASE;
let server = express();


connectDb(DATABASE)

server.get("/", (req,res)=>{
res.send("Welcome to Hospital Management System")
})


server.use("/api",router)



server.listen(8000,()=>{
console.log(`server is running at http://localhost:${PORT}`);
});
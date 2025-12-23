import express from 'express';
import dotenv from "dotenv";
import connectDb from './utilities/connectDB.js';
import router from "./routes/patient-route.js"
import cors from "cors"
dotenv.config();
let PORT = process.env.PORT || 8000;
let DATABASE = process.env.DATABASE;
let server = express();

server.use(cors({origin:true}))

server.use(express.urlencoded())
server.use(express.json())

connectDb(DATABASE)

server.get("/", (req,res)=>{
res.send("Welcome to Hospital Management System")
})


server.use("/api",router)



server.listen(8000,()=>{
console.log(`server is running at http://localhost:${PORT}`);
});
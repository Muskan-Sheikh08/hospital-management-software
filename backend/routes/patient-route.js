import express from "express";
import { getAllPatients } from "../controllers/patient-controller.js";

let router = express.Router()



router.get("/patients",getAllPatients)


export default router;
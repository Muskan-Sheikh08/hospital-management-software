import express from "express";
import { getAllPatients, AddPatients, EditPatients,DeletePatients } from "../controllers/patient-controller.js";

let router = express.Router()



router.get("/patients",getAllPatients)
router.post("/add-patients" , AddPatients)
router.put("/edit-patients" , EditPatients)
router.delete("/delete-patients" , DeletePatients)

export default router; 
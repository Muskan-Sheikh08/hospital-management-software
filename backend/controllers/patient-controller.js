import Patients from "../models/patient-model.js"

let getAllPatients = async () =>{
    try {
        let patients = await Patients.find({}); 
        res.json({
            success: true,
            message: "Patients Data retrieved successfully"
        })
    } catch (error) {
    res.json({
         success: false,
            message: " Failed to retrieved Patients Data"
    })    
    }
}



export {getAllPatients}
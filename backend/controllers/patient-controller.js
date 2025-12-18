import Patients from "../models/patient-model.js"

let getAllPatients = async (req,res) =>{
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


let AddPatients = async (req,res) =>{
    let {name ,age,gender, BloodGroup ,Phone,email} = req.body;
    try {
        await Patients.create(id , {
           name ,
           age,
           gender,
            BloodGroup ,
            Phone,
            email 
        }).then(() => {
        res.json({
            success: true,
            message: "Patients Data Added successfully"
        });
        }) ;      
    } 
    catch (error) {
    res.json({
         success: false,
            message: " Failed to Add Patients Data"
    })    
    }
};


let EditPatients = async (req,res) =>{
    let {name ,age,gender, BloodGroup ,Phone,email} = req.body;
    try {
        await Patients.findByIdAndUpdate(id , {
           name ,
           age,
           gender,
            BloodGroup ,
            Phone,
            email 
        }).then(() => {
        res.json({
            success: true,
            message: "Patients Data Updated successfully"
        });
        }) ;      
    } 
    catch (error) {
    res.json({
         success: false,
            message: " Failed to update Patients Data"
    })    
    }
};


let DeletePatients = async (req,res) =>{
    let {name ,age,gender, BloodGroup ,Phone,email} = req.body;
    try {
        await Patients.findByIdAndDelete(id , {
           name ,
           age,
           gender,
            BloodGroup ,
            Phone,
            email 
        }).then(() => {
        res.json({
            success: true,
            message: "Patients Data deleted successfully"
        });
        }) ;      
    } 
    catch (error) {
    res.json({
         success: false,
            message: " Failed to delete Patients Data"
    })    
    }
};


export {getAllPatients , AddPatients , EditPatients ,DeletePatients}
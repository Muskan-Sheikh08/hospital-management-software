import React from 'react'
import './App.css';
import Dashboardpage from './pages/Dashboardpage';
import Navbar from './components/common/Navbar';
import {Routes , Route} from "react-router-dom"
import Login from './components/Login';
import Patientspage from './pages/Patientspage';
import Messagespage from './pages/Messagespage';
import Appointmentspage from './pages/Appointmentspage';
import EducationContentpage from './pages/EducationContentpage';
import MedicineInvestorpage from './pages/MedicineInvestorpage';
import Settingspage from './pages/Settingspage';
import Doctorspage from './pages/Doctorspage';

const App = () => {
  return (
    <div>
      
    {/* <Dashboardpage/> */}
    <Routes>
      <Route  path="/" element={<Login/>} /> 
      <Route  path="/dashboard" element={<Dashboardpage/>} /> 
      <Route  path="/patients" element={<Patientspage/>} /> 
      <Route  path="/messages" element={<Messagespage/>} /> 
      <Route  path="/appointments" element={<Appointmentspage/>} /> 
      <Route  path="/doctors" element={<Doctorspage/>} /> 
      <Route  path="/education-content" element={<EducationContentpage/>} /> 
      <Route  path="/medicine-inventory" element={<MedicineInvestorpage/>} /> 
      <Route  path="/settings" element={<Settingspage/>} /> 
    </Routes>
    
    </div>
  )
}

export default App

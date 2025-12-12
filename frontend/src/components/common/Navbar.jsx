import React from 'react'
import { BsSpeedometer2 } from "react-icons/bs";
import { BsFillPeopleFill } from "react-icons/bs";
import { CgFileDocument } from "react-icons/cg";
import { LuMessageSquareText } from "react-icons/lu";
import { BiSolidSchool } from "react-icons/bi";
import { RiMedicineBottleFill } from "react-icons/ri";
import { IoSettingsOutline } from "react-icons/io5";
import { FiLogOut } from "react-icons/fi";
import { NavLink } from 'react-router-dom';
import { IoPersonSharp } from "react-icons/io5";



const Navbar = () => {
  return (
    <div>

      <div>
        <img src="/Logo.jpeg" alt="logo" />
      </div>

      <ul style={{listStyle:"none"}} className='m-4 p-2 '>

        <li>
       <NavLink to={'/dashboard'}>
      <div>
       <BsSpeedometer2 size={25}/> Dashboard
      </div>
       </NavLink>
        </li>
     <br />
        <li>
       <NavLink to={"/patients"}>
      <div>
       <BsFillPeopleFill size={25}/> Patients
      </div>
       </NavLink>
        </li>
     <br />
      
        <li>
       <NavLink to={"/appointments"}>
      <div>
       <CgFileDocument size={25}/> Appointments
      </div>
       </NavLink>
        </li>
     <br />
          <li>
       <NavLink to="/doctors">
      <div>
       <IoPersonSharp size={25}/> Doctors
      </div>
       </NavLink>
        </li>
     <br /> 
        <li>
       <NavLink to="/messages">
      <div>
       <LuMessageSquareText size={25}/> Messages
      </div>
       </NavLink>
        </li>
     <br />
      
        <li>
       <NavLink to={"/education-content"}>
      <div>
       <BiSolidSchool size={25}/> Education Content
      </div>
       </NavLink>
        </li>
     <br />
        
        <li>
       <NavLink to={"/medicine-inventory"}>
      <div>
       <RiMedicineBottleFill size={25}/> Medicine Inventory
      </div>
       </NavLink>
        </li>
     <br />
      
        <li>
       <NavLink to={"/settings"}>
      <div>
       <IoSettingsOutline size={25}/> Settings
      </div>
       </NavLink>
        </li>
     <br />
     
        <li>
       <NavLink to={"/"}>
     <button className='btn btn-danger'> <FiLogOut/>Logout</button>
       </NavLink>
        </li>

      </ul>
    </div>
  )
}

export default Navbar

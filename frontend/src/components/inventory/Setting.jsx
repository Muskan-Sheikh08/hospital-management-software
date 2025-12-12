import React from 'react'
import { CgProfile } from "react-icons/cg";
import { IoEye } from "react-icons/io5";
import { MdDelete } from "react-icons/md";



const Setting = () => {
  return (
    <div className='m-2 p-4 '>

{/* container1 */}
      <div className='shadow-lg rounded p-2 d-flex' style={{height:"20vh" , width:"90%", }}>
<div className='m-4'> <CgProfile size={80} color='blue'/></div>
<div>
<h2 className='m-4' style={{color:"blue"}}>Account Settings</h2>
<h6 className='m-4 ' style={{color:"black"}}>Edit your Account Details & Change Password</h6>
</div>
      </div>
<br />
{/* container2 */}
      <div className='shadow-lg rounded p-2 d-flex ' style={{height:"20vh" , width:"90%" }}>
<div className='m-4'> <IoEye size={80} color='blue'/></div>
<div>
<h2 className='m-4' style={{color:"blue"}}>View Account Details</h2>
<h6 className='m-4 ' style={{color:"black"}}>View Personal Information about your account</h6>
</div>
      </div>
<br />
      {/* container3 */}
      <div className='shadow-lg rounded p-2 d-flex' style={{height:"20vh" , width:"90%" }}>
        <div className='m-4'> <MdDelete size={80} color='blue'/></div>
<div>
<h2 className='m-4' style={{color:"blue"}}>Delete Account</h2>
<h6 className='m-4 ' style={{color:"black"}}>Will permanently delete your Account</h6>
</div>
      </div>
      
    </div>
  )
}

export default Setting

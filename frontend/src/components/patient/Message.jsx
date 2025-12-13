import React from 'react'
import { FaRegSmileBeam } from "react-icons/fa";
import { GrAttachment } from "react-icons/gr";
import { IoMdSend } from "react-icons/io";


const Message = () => {
  return (
    <div className='d-flex '>
      
{/* doctors */}
<div className=' rounded shadow-lg p-2 m-2 ' style={{height:"90vh" , width:"25vw"}}>
     <div className="col-md-6 rounded">
    <input
      type="text"
      className="form-control"
      placeholder="Search …"
      style={{
        padding: "5px",
        borderRadius: "20px",
        width:"100%"
      }}
    />
  </div>
  <hr />
  
  <div className='d-flex gap-2 '>
  <div className='d-flex '>
     <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>
</div>
<div className='d-flex gap-4'>
            <div>
            <div>Dr.John Paulliston</div>
            <div style={{fontSize:"12px",color:"grey"}}>Sent Attachment</div>
            </div>
            <div className='mx-4 p-2' style={{color:"grey"}}>9.00am</div>
            </div>
  </div>
  <hr />

<div className='d-flex gap-2 '>
  <div className='d-flex '>
     <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>
</div>
<div className='d-flex gap-4'>
            <div>
            <div>Dr.Joel Paulliston</div>
            <div style={{fontSize:"12px",color:"grey"}}>Sent Attachment</div>
            </div>
            <div className='mx-4 p-2' style={{color:"grey"}}>9.00am</div>
            </div>
  </div>
  <hr />
  <div className='d-flex gap-2 '>
  <div className='d-flex '>
     <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>
</div>
<div className='d-flex gap-4'>
            <div>
            <div>Dr.Butani</div>
            <div style={{fontSize:"12px",color:"grey"}}>Sent Attachment</div>
            </div>
            <div className='mx-4 p-2' style={{color:"grey"}}>9.00am</div>
            </div>
  </div>
  <hr />
  <div className='d-flex gap-2 '>
  <div className='d-flex '>
     <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>
</div>
<div className='d-flex gap-4'>
            <div>
            <div>Dr.Philips</div>
            <div style={{fontSize:"12px",color:"grey"}}>Sent Attachment</div>
            </div>
            <div className='mx-4 p-2' style={{color:"grey"}}>9.00am</div>
            </div>
  </div>
  <hr />
<div className='d-flex gap-2 '>
  <div className='d-flex '>
     <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>
</div>
<div className='d-flex gap-4'>
            <div>
            <div>Dr.Elizabeth</div>
            <div style={{fontSize:"12px",color:"grey"}}>Sent Attachment</div>
            </div>
            <div className='mx-4 p-2' style={{color:"grey"}}>9.00am</div>
            </div>
  </div>
  <hr />
</div>


{/* message box */}
<div className='rounded shadow-lg p-2 m-2' style={{height:"90vh" , width:"50vw"}}>
    
<div className='msg rounded'>
    <div className='d-flex gap-2 p-1 '>
  <div className='d-flex '>
     <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>
</div>
<div className='d-flex gap-4'>
            <div>
            <div>Dr.Philips</div>
            <div style={{fontSize:"12px",color:"white"}}>Sent Attachment</div>
            </div>
            </div>
  </div>
</div>

<div>
<div className='p-2 m-2 rounded ' style={{height:"15%", width:"50%", background:"aliceblue" ,color:"black"}}>
  Hi, I need to meet Dr.Joel Tommorow Urgently, <br />
  Please arrange an Appointment.
</div>
  <div className=" m-2" style={{fontSize:"15px",color:"grey"}}>9.00am</div>
</div>

<div >
<div style={{float:"right",height:"10%", width:"50%", background:"aliceblue"}} className='rounded m-2 p-2'>
  Dr.Joel has agreed to see you on tomorrow <br /> at 9.00am .
</div>
<br />
<br />
<br />
<div className="m-2 p-2 " style={{fontSize:"15px",color:"grey",float:"right" , textAlign:"right"}}>11.25am</div>
</div>
<br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><hr />

{/* Type  */}
<div className='d-flex  justify-content-between align-items-center rounded shadow-lg' style={{height:"5vh" , width:"45vw"}}>
 <div className='m-2 p-2 ' >
  <div  style={{color:"grey"}}>
      <FaRegSmileBeam className='m-2'/> Type a Message......</div>
  </div>
  
  <div className='m-2 p-2' >  
     <GrAttachment size={20} className='m-3'/>
    <IoMdSend size={25} color='blue'/>
  </div>
</div>


    </div>
    </div>
  )
}

export default Message

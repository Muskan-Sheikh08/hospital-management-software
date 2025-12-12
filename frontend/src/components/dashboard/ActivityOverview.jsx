import React from 'react'
import { GiMedicines } from "react-icons/gi";
import { IoPeople } from "react-icons/io5";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { GiSpellBook } from "react-icons/gi";



const ActivityOverview = () => {
  return (

<div className='Parentcontainer shadow-lg rounded p-3  m-2 bg-white  ' style={{ width: "40%",  height:"100%"}}>
 <div className='d-flex'>
      <h3>Activity Overview</h3>

<div className="btn-group ">
  <button type="button" className="btn  dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
   Select
  </button>
  <ul className="dropdown-menu">
    <li><a className="dropdown-item" href="#">Daily</a></li>
    <li><a className="dropdown-item" href="#">Weekly</a></li>
    <li><a className="dropdown-item" href="#"> Monthly</a></li>
    <li><a className="dropdown-item" href="#">All</a></li>
  </ul>
</div>
</div>
{/* <div className='d-flex justify-content-between align-items-center'>

<div className='container1 d-flex justify-content-center align-items-center rounded h-25 w-50 p-3'>
  <div >
  <div className='text-center'><HiOutlineClipboardDocumentList  size={ 25}/>
  </div>
    <div className='text-center '>Appointment</div>
</div>
 <div className='container2 d-flex justify-content-center align-items-center rounded h-25 w-50 p-3'>
  <div >
  <div className='text-center'>< IoPeople  size={ 25}/>
  </div>
    <div className='text-center '>Patients</div>
</div>
</div>
<div className='d-flex justify-content-between align-items-center'>
<div className='container3 d-flex justify-content-between align-items-center rounded h-25 w-50 p-3'>
  <div >
  <div className='text-center'><GiMedicines  size={ 25}/>
  </div>
    <div className='text-center '>Medicine Sold</div>
</div>
<div className='container4 d-flex justify-content-between align-items-center rounded h-25 w-50 p-3'>
  <div >
  <div className='text-center'><GiSpellBook  size={ 25}/>
  </div>
    <div className='text-center '>Education Content</div>
</div>
</div>
</div>

</div>
</div>

</div> */}


<div className='d-flex justify-content-between align-items-center '>
  <div className='container1  rounded  m-1 p-3 text-center'>
    <HiOutlineClipboardDocumentList  size={ 25}/>
<div className='text-center'>    Appointments</div>
    </div>
  <div  className='container2  rounded  m-1 p-3 text-center'>
    < IoPeople  size={ 25}/>
    <div className='text-center'>Patient</div>
    </div>
</div>

<div className='d-flex justify-content-between align-items-center'>
  <div className='container3  rounded  m-1 p-3 text-center'>
    <GiMedicines  size={ 25}/>
    <div className='text-center'>Medicine Sold</div>
    </div>
  <div className='container4  rounded m-1 p-3 text-center'>
    <GiSpellBook  size={ 25}/>
    <div className='text-center'>Education Content</div>
    </div>
</div>

    </div>
  )
}

export default ActivityOverview

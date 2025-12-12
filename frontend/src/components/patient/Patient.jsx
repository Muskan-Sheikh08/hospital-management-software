import React from 'react'
import { FiMessageCircle } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { IoInformationOutline } from "react-icons/io5";


const Patient = () => {
  return (
    <div className='shadow-lg rounded'>
      <div className='d-flex justify-content-between align-items-center  m-3 p-2 '>
        <h5>Patient Info</h5>
      <button className='btn btn-primary'>
        + New Patient
      </button>
      </div>
<hr />

  <div className='d-flex'>
    {/* Search Bar */}
  <div className="col-md-6">
    <input
      type="text"
      className="form-control"
      placeholder="Search Patients…"
      style={{
        padding: "5px",
        borderRadius: "4px",
       
      }}
    />
  </div>

  {/* Date Filter */}
  <div className="col-md-3 mx-5">
    <input
      type="date"
      className="form-control"
      style={{
        padding: "5px",
        borderRadius: "4px",
       
      }}/>

  </div>
  </div>

 
      
<div className='m-4'>
    <table class="table table-hover">
  <thead>
    <tr>
      <th scope="col"> Patient Name</th>
      <th scope="col">Age</th>
      <th scope="col">Gender</th>
      <th scope="col">Blood Group</th>
      <th scope="col">Phone</th>
      <th scope="col">E-mail</th>
      <th scope="col">Action</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td> <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/> John</td>
      <td>25</td>
      <td>Male</td>
      <td>AB+</td>
      <td>9158785454</td>
      <td>john@gmail.com</td>
      <td ><button className='btn btn-primary mx-1'><FiMessageCircle size={20}/></button>
      <button className='btn btn-danger mx-1'><RxCross2/></button>
      <button className='btn btn-success mx-1'><IoInformationOutline/></button>
      </td>
    </tr>

 <tr>
      <td> <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>John</td>
      <td>25</td>
      <td>Male</td>
      <td>AB+</td>
      <td>9158785454</td>
      <td>john@gmail.com</td>
      <td><button className='btn btn-primary mx-1'><FiMessageCircle size={20}/></button>
      <button className='btn btn-danger mx-1'><RxCross2/></button>
      <button className='btn btn-success mx-1'><IoInformationOutline/></button></td>
    </tr> 
    
    <tr>
      <td>  <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>John</td>
      <td>25</td>
      <td>Male</td>
      <td>AB+</td>
      <td>9158785454</td>
      <td>john@gmail.com</td>
      <td><button className='btn btn-primary mx-1'><FiMessageCircle size={20}/></button>
      <button className='btn btn-danger mx-1'><RxCross2/></button>
      <button className='btn btn-success mx-1'><IoInformationOutline/></button></td>
    </tr> 
    
    <tr>
      <td> <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>John</td>
      <td>25</td>
      <td>Male</td>
      <td>AB+</td>
      <td>9158785454</td>
      <td>john@gmail.com</td>
      <td><button className='btn btn-primary mx-1'><FiMessageCircle size={20}/></button>
      <button className='btn btn-danger mx-1'><RxCross2/></button>
      <button className='btn btn-success mx-1'><IoInformationOutline/></button></td>
    </tr> 
    
    <tr>
      <td> <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>John</td>
      <td>25</td>
      <td>Male</td>
      <td>AB+</td>
      <td>9158785454</td>
      <td>john@gmail.com</td>
      <td><button className='btn btn-primary mx-1'><FiMessageCircle size={20}/></button>
      <button className='btn btn-danger mx-1'><RxCross2/></button>
      <button className='btn btn-success mx-1'><IoInformationOutline/></button></td>
    </tr> 
    
    <tr>
      <td> <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>John</td>
      <td>25</td>
      <td>Male</td>
      <td>AB+</td>
      <td>9158785454</td>
      <td>john@gmail.com</td>
      <td><button className='btn btn-primary mx-1 '><FiMessageCircle size={20}/></button>
      <button className='btn btn-danger mx-1'><RxCross2/></button>
      <button className='btn btn-success mx-1'><IoInformationOutline/></button></td>
    </tr>
  </tbody>
</table>
</div>


<nav aria-label="Page navigation example">
  <ul class="pagination justify-content-end">
    <li class="page-item disabled">
      <a class="page-link" href="#" tabindex="-1" aria-disabled="true">Previous</a>
    </li>
    <li class="page-item"><a class="page-link" href="#">1</a></li>
    <li class="page-item"><a class="page-link" href="#">2</a></li>
    <li class="page-item"><a class="page-link" href="#">3</a></li>
    <li class="page-item">
      <a class="page-link" href="#">Next</a>
    </li>
  </ul>
</nav>

    </div>
  )
}

export default Patient

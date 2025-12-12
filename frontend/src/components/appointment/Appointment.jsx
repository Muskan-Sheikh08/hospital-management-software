import React from 'react'

const Appointment = () => {
  return (
    <div className='rounded shadow-lg  m-4 p-4'>
        {/* title */}
      <div className='d-flex justify-content-between align-items-center  '>
        <h5>NEW APPOINTMENT</h5>
        <br />
        <h5>COMPLETED APPOINTMENT</h5>
        <br />
      <button className='btn btn-primary'>
        + New Appointment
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

{/* table */}
<table class="table table-hover">
  <thead>
    <tr>
      <th scope="col">Time</th>
      <th scope="col">Date</th>
      <th scope="col">Patient Name</th>
      <th scope="col">Patient Age </th>
      <th scope="col">Doctor</th>
      <th scope="col">Fees Status</th>
      <th scope="col">User Action</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>9.30AM</td>
      <td>08/09/2025</td>
      <td> <img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Mercan</td>
      <td>30</td>
      <td>Dr.Joel</td>
      <td style={{color:"red"}}>Unpaid</td>
      <td style={{color:"blue"}}>Request Fee</td>
    </tr>
     <tr>
      <td>9.30AM</td>
      <td>08/09/2025</td>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Mercan</td>
      <td>30</td>
      <td>Dr.Joel</td>
      <td style={{color:"green"}}>Paid</td>
      <td style={{color:"grey"}}>Request Fee</td>
    </tr>
     <tr>
      <td>9.30AM</td>
      <td>08/09/2025</td>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Mercan</td>
      <td>30</td>
      <td>Dr.Joel</td>
      <td style={{color:"green"}}>Paid</td>
      <td style={{color:"grey"}}>Request Fee</td>
    </tr>
     <tr>
      <td>9.30AM</td>
      <td>08/09/2025</td>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Mercan</td>
      <td>30</td>
      <td>Dr.Joel</td>
      <td style={{color:"red"}}>Unpaid</td>
      <td style={{color:"blue"}}>Request Fee</td>
    </tr>
     <tr>
      <td>9.30AM</td>
      <td>08/09/2025</td>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Mercan</td>
      <td>30</td>
      <td>Dr.Joel</td>
      <td style={{color:"green"}}>Paid</td>
      <td style={{color:"grey"}}>Request Fee</td>
    </tr>
     <tr>
      <td>9.30AM</td>
      <td>08/09/2025</td>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Mercan</td>
      <td>30</td>
      <td>Dr.Joel</td>
      <td style={{color:"green"}}>Paid</td>
      <td style={{color:"grey"}}>Request Fee</td>
    </tr>
     <tr>
      <td>9.30AM</td>
      <td>08/09/2025</td>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Mercan</td>
      <td>30</td>
      <td>Dr.Joel</td>
      <td style={{color:"red"}}>Unpaid</td>
      <td style={{color:"blue"}}>Request Fee</td>
    </tr>
    

  </tbody>
</table>

    </div>
  )
}

export default Appointment

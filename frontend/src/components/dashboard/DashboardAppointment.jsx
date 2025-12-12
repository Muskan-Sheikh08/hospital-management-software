import React from 'react'
import { CgProfile } from "react-icons/cg";


const DashboardAppointment = () => {
  return (


<div className='Dashboardparent  shadow-lg rounded p-3 m-2 bg-white' style={{ width: "60%",  height:"50%"}}>
  <h3>Appointment</h3>
  <table className="table table-hover">
    <thead>
      <tr>
        <th scope="col">Time</th>
        <th scope="col">Date</th>
        <th scope="col">Patient Name</th>
        <th scope="col">Doctor</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>9am - 10am</td>
        <td>8/9/2025</td>
        <td>
          <CgProfile size={20}/> John</td>
        <td>Alex</td>
      </tr>
      <tr>
        <td>9am - 10am</td>
        <td>8/9/2025</td>
        <td> <CgProfile size={20}/>John</td>
        <td>Alex</td>
      </tr>
      <tr>
        <td>9am - 10am</td>
        <td>8/9/2025</td>
        <td> <CgProfile size={20}/>John</td>
        <td>Alex</td>
      </tr>
      <tr>
        <td>9am - 10am</td>
        <td>8/9/2025</td>
        <td> <CgProfile size={20}/>John</td>
        <td>Alex</td>
      </tr>
    </tbody>
  </table>
  </div>

  )
}

export default DashboardAppointment

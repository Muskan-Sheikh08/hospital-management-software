import React from 'react'

const Doctors = () => {
  return (
    <div className='rounded shadow-lg m-2'>
     <div className='p-2 m-2'> <h4>DOCTORS</h4></div>
<hr />

<div className='d-flex p-2 m-1'>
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
  </div>


<div className='p-4'>
    <table class="table table-striped ">
  <thead>
    <tr>
      <th scope="col">Doctor Name</th>
      <th scope="col">Specialization</th>
      <th scope="col">Conatct no.</th>
      <th scope="col">Available Days</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Isabel Conklin</td>
      <td>Dentist</td>
      <td>946782135</td>
      <td>Mon-Fri</td>
    </tr>
    <tr>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Isabel Conklin</td>
      <td>Dentist</td>
      <td>946782135</td>
      <td>Mon-Fri</td>
    </tr>
    <tr>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Isabel Conklin</td>
      <td>Dentist</td>
      <td>946782135</td>
      <td>Mon-Fri</td>
    </tr>
    <tr>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Isabel Conklin</td>
      <td>Dentist</td>
      <td>946782135</td>
      <td>Mon-Fri</td>
    </tr>
    <tr>
      <td><img src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
            alt="diet plan" style={{width:30, height:30, borderRadius: 50}}/> Isabel Conklin</td>
      <td>Dentist</td>
      <td>946782135</td>
      <td>Mon-Fri</td>
    </tr>
   
  </tbody>
</table>
</div>
    </div>
  )
}

export default Doctors

import React from 'react'

const DashboardPatient = () => {
  return (
    <div className=' bg-white shadow-lg p-2 m-2 rounded 'style={{height:"90%" , width:"40%"}}>
      
      <div className='m-2 p-1'>
        <h5>Patient Fee</h5>
      </div>

      <ul className="ps-0" style={{listStyle:"none"}}>
        <li className='d-flex justify-content-between  align-items-center'>
          <div>
            <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>
          </div>

          <div>
        <div>John David</div>
        <div style={{fontSize:"12px",color:"red"}}>Doctor Fee Pending</div>
      </div>

      <button className='btn btn-primary'>Request Fee</button>
        </li>
      </ul>
<hr />
       <ul className="ps-0" style={{listStyle:"none"}}>
        <li className='d-flex justify-content-between  align-items-center'>
          <div>
            <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}}/>
          </div>

          <div>
        <div>John David</div>
        <div style={{fontSize:"12px" ,color:"red"}}>Doctor Fee Pending</div>
      </div>

      <button className='btn btn-primary'>Request Fee</button>
        </li>
      </ul>
<hr />
       <ul className="ps-0" style={{listStyle:"none"}}>
        <li className='d-flex justify-content-between  align-items-center'>
          <div>
            <img src="https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80" 
            alt="diet plan" style={{width:50, height:50, borderRadius: 50}} />
          </div>

          <div>
        <div>John David</div>
        <div style={{fontSize:"12px",color:"red"}}>Doctor Fee Pending</div>
      </div>

      <button className='btn btn-primary'>Request Fee</button>
        </li>
      </ul>

    </div>
  )
}

export default DashboardPatient

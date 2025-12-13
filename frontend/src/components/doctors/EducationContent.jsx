import React from 'react'

const EducationContent = () => {
  return (
    <div className='rounded shadow-lg m-4 p-2'>

        {/* title  */}
 <div className='d-flex justify-content-between align-items-center m-2 p-2'>
      <h1 style={{fontSize:"30px"}}>Education Content</h1>
       <button className='btn btn-primary'>
        + New Appointment
      </button>
</div>

{/* container */}
<div className='m-2 p-4'>

{/* container1 */}
<div className='shadow-lg rounded p-2 d-flex m-2' style={{height:"20vh" , width:"90%", }}>
<div >
    <img src="https://img.freepik.com/premium-vector/balanced-healthy-meal-with-various-food-items-arranged-plate_1209223-27.jpg?semt=ais_hybrid&w=740&q=80"
            alt="diet plan" style={{width:120, height:120,borderRadius:10}}/> </div>
            <div className='m-2 p-2'>
              <div style={{fontSize:"20px"}}>4 Nutritions to take Daily</div>
              <div style={{fontSize:"15px" , color:"grey"}} className='m-2'>By Dr.Muskan</div>
            </div>
            </div>

{/* container2 */}
<div className='shadow-lg rounded p-2 d-flex m-2' style={{height:"20vh" , width:"90%", }}>
   <div>
     <img src="https://cdn.prod.website-files.com/65302a23c6b1d938427b07fe/666c4a49e519be9e21c75d64_yoga%20blog%20photo.jpg"
            alt="diet plan" style={{width:120, height:120,borderRadius:10 }}/></div>
             <div className='m-2 p-2'>
              <div style={{fontSize:"20px"}}>4 Nutritions to take Daily</div>
              <div style={{fontSize:"15px" , color:"grey"}} className='m-2'>By Dr.Muskan</div>
            </div>
            </div>

{/* container3 */}
<div className='shadow-lg rounded p-2 d-flex m-2' style={{height:"20vh" , width:"90%", }}>
    <div>
    <img src="https://www.safeena.org.uk/Safeena/wp-content/uploads/2023/03/food-pyrami-im.jpg"
            alt="diet plan" style={{width:120, height:120,borderRadius:10}}/></div>
             <div className='m-2 p-2'>
              <div style={{fontSize:"20px"}}>4 Nutritions to take Daily</div>
              <div style={{fontSize:"15px" , color:"grey"}} className='m-2'>By Dr.Muskan</div>
            </div>
            </div>


</div>


    </div>
  )
}

export default EducationContent

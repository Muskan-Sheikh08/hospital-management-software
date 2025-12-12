import React from 'react'

const DashboardEducation = () => {
  return (
    <div className=' bg-white shadow-lg p-2 m-2 rounded 'style={{height:"90%" , width:"40%"}}>
      <div className='m-2 p-1'>
        <h5>Education Content</h5>
      </div>

      <ul  className="ps-0" style={{listStyle:"none"}}>
        <li className='d-flex justify-content-between  align-items-center'>
          <div >
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXpazCriesp3oQWkZCByjwMW9QARz8A9aCMw&s" alt="diet plan" 
            style={{width:50, height:50, borderRadius: 50  }}/>
          </div>

          <div >
        <div>4 Nutritions to take daily</div>
        <div style={{fontSize:"12px"}}>By Conrad Fisher</div>
      </div>

      <button className='btn btn-primary'>Assign</button>
        </li>
      </ul>
      <hr />

      <ul className="ps-0" style={{listStyle:"none"}}>
        <li className='d-flex justify-content-between  align-items-center'>
          <div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXpazCriesp3oQWkZCByjwMW9QARz8A9aCMw&s" alt="diet plan"
              style={{width:50, height:50, borderRadius: 50}} />
          </div>

          <div>
        <div>4 Nutritions to take daily</div>
        <div style={{fontSize:"12px"}}>By Conrad Fisher</div>
      </div>

      <button className='btn btn-primary'>Assign</button>
        </li>
      </ul>
      <hr />
      <ul className="ps-0" style={{listStyle:"none"}}>
        <li className='d-flex justify-content-between  align-items-center'>
          <div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXpazCriesp3oQWkZCByjwMW9QARz8A9aCMw&s" alt="diet plan" 
              style={{width:50, height:50, borderRadius: 50}}/>
          </div>

          <div>
        <div>4 Nutritions to take daily</div>
        <div style={{fontSize:"12px"}}>By Conrad Fisher</div>
      </div>

      <button className='btn btn-primary'>Assign</button>
        </li>
      </ul>
      
      
    </div>
  )
}

export default DashboardEducation

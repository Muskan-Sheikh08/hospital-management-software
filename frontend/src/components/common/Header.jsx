import React from 'react'
import { MdNotifications } from "react-icons/md";
import { CgProfile } from "react-icons/cg";


const Header = () => {
  return (
    <div className='d-flex  justify-content-between align-items-center bg-color '>
{/* container1 */}
      <div>
        <h3>Dashboard</h3>
        </div>

{/* container2 */}
      <div className='d-flex justify-content-between align-items-center mx-1' >
        <div>
            <MdNotifications size={30}/>
        </div>

        <div className='d-flex justify-content-between align-items-center mx-1'>
            <CgProfile size={30}/>
        <div>
           <div>Muskan Sheikh</div>
           <div>Admin</div> 
        </div>
        </div>
      </div>




    </div>
  )
}

export default Header

import React from 'react'
import ActivityOverview from '../components/dashboard/ActivityOverview'
import DashboardAppointment from '../components/dashboard/DashboardAppointment'
import Layout from '../components/common/Layout'
import DashboardEducation from '../components/dashboard/DashboardEducation'
import DashboardPatient from '../components/dashboard/DashboardPatient'
import MedicineGraph from '../components/dashboard/MedicineGraph'

const Dashboardpage = () => {
  return (
   <Layout>
     <div className='bg-color d-flex  justify-content-between ' style={{width: "70vw"}}>
      <ActivityOverview/>
      <DashboardAppointment/>
      </div>

      <div className='bg-color d-flex justify-content-between ' style={{width: "70vw"}}>

      <DashboardEducation/> 
      <MedicineGraph/>
       <DashboardPatient/>
    </div>
    </Layout>
  )
}

export default Dashboardpage

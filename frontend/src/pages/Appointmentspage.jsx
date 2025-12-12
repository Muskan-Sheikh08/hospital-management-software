import React from 'react'
import Layout from '../components/common/Layout'
import Appointment from '../components/appointment/Appointment'

const Appointmentspage = () => {
  return (
<Layout>
  <div style={{width: "70vw"}}>
    <Appointment/>
  </div>
</Layout>
  )
}

export default Appointmentspage

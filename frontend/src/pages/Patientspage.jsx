import React from 'react'
import Layout from '../components/common/Layout'
import Patient from '../components/patient/Patient'

const Patientspage = () => {
  return (
<Layout>
 <div style={{width: "70vw"}}>
      <Patient/>
 </div>
    </Layout>
  )
}

export default Patientspage

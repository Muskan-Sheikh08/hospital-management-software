import Layout from '../components/common/Layout'
import React from 'react'
import Doctors from '../components/doctors/Doctors'

const Doctorspage = () => {
  return (
    <Layout> 
<div style={{width: "70vw"}}>
        <Doctors/>

  </div>   
   </Layout>
  )
}

export default Doctorspage

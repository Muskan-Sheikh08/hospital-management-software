import Layout from '../components/common/Layout'
import React from 'react'
import Inventory from '../components/inventory/Inventory'

const MedicineInvestorpage = () => {
  return (
    <Layout>
     <div style={{width: "70vw"}}>
      <Inventory/>
      </div> 
    </Layout>
  )
}

export default MedicineInvestorpage

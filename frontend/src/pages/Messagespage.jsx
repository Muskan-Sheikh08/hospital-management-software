import React from 'react'
import Layout from '../components/common/Layout'
import Message from '../components/patient/Message'

const Messagespage = () => {
  return (
   <Layout >
     <div   style={{width: "70vw"}}>
<Message/>
</div>
   </Layout>
  )
}

export default Messagespage

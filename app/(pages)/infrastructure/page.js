import CommonBanner from '@/app/components/CommonBanner'
import Footer from '@/app/components/Footer'
import Header from '@/app/components/Header'
import Infrastructure from '@/app/components/infrastructurePage/InfraDetail'
import React from 'react'

function page() {
  return (
    <>
      <Header />
      <div className="bg-gray-100 ">
        <CommonBanner title="Our Infrastructure" />
        <Infrastructure />
      </div>
      <Footer />
    </>

  )
}

export default page
import CommonBanner from '@/app/components/CommonBanner'
import Footer from '@/app/components/Footer'
import H2Heading from '@/app/components/H2Heading'
import Header from '@/app/components/Header'
import React from 'react'

function page() {
  return (
    <>
      <Header />
      <div className='bg-gray-100'>
        <CommonBanner title="Achievement" />
        <div className=" py-10 ">
          <H2Heading title="Page is Under Construction" />
        </div>
      </div>
      <Footer />
    </>

  )
}

export default page
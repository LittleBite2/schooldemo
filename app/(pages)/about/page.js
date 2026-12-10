import AboutDetail from '@/app/components/aboutPage/AboutDetail'
import Footer from '@/app/components/Footer'
import Header from '@/app/components/Header'
import React from 'react'

function page() {
  return (
    <>
      <Header />
      <div className="bg-gray-100">
        <div>
          <img src='/images/about/about-bg.jpg' alt='banner' />
        </div>
        <AboutDetail />
      </div>
      <Footer />
    </>

  )
}

export default page
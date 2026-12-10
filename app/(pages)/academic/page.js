"use client"
import AcademicDetail from '@/app/components/academicPage/AcademicDetail'
import CommonBanner from '@/app/components/CommonBanner'
import Footer from '@/app/components/Footer'
import Header from '@/app/components/Header'
import React from 'react'

function page() {
  return (
    <>
      <Header />
      <div className='bg-gray-100'>
        <CommonBanner title="Academic" />
        <div>
        <AcademicDetail />

        </div>
      </div>
      <Footer />
    </>

  )
}

export default page
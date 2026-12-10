import CommonBanner from '@/app/components/CommonBanner'
import Footer from '@/app/components/Footer'
import Gallery from '@/app/components/galleryPage/GalleryDetail'
import Header from '@/app/components/Header'
import React from 'react'

function page() {
  return (
    <div>
      <Header />
      <CommonBanner title="Event Gallery" />
      <Gallery />
      <Footer />
    </div>
  )
}

export default page
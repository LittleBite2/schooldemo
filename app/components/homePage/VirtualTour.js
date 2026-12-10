"use client"
import React, { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';

function VirtualTour() {
    useEffect(() => {
        AOS.init({
          once: false,
          mirror: true,
        });
        AOS.refresh();
      }, []);
  return (
    <div>
          <div className="py-5 sm:py-10 bg-[#eee]">
        <h2
          className=" text-primary text-2xl sm:text-3xl font-serif font-bold leading-normal text-center py-5 "
          data-aos="fade-down"
          data-aos-duration="2000"
          data-aos-easing="ease-in-out"
        >
          School Virtual Tour
        </h2>
        <div className="px-0 sm:px-14 flex justify-center ">
          <iframe
            className=" mb-2   items-center justify-center shadow-xl"

            width="900"
            height="515"
            src="https://www.youtube.com/embed/cuIFuOVG9eA"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  )
}

export default VirtualTour
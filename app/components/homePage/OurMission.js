"use client"
import React, { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';

function OurMission() {
  useEffect(() => {
    AOS.init({
      once: false,
      mirror: true,
    });
    AOS.refresh();
  }, []);
  return (
    <div>
      <div className='bg-[url(/images/home/bg-building.jpg)] bg-no-repeat bg-cover'>
        <div className='container mx-auto grid  grid-cols-1 sm:grid-cols-2 py-10' >
          <div></div>
          <div
            data-aos="fade-in"
            data-aos-duration="2000"
            data-aos-easing="ease-in-out"
            className='bg-primary/90 opacity-80 p-7 text-white'>
            <h2 className='font-bold text-4xl mb-5'>Our Mission</h2>
            <p className='text-justify'>We seek to make our children confident and creative builders of their future. Our focus is on the child as a whole entity. We work towards an integrated curriculum that reaches across disciplines and age levels. The students will be encouraged to meet academics challenges with openness, enthusiasm and willingness to solve problems. We strive to inspire our students to achieve the highest standards of intellectual and personal development through a satisfactory and stimulating and comprehensive programme. We aim for an atmosphere of cooperation and endeavour to create compassionate, responsible and innovative global citizens, committed to the development of India and the world.</p>

          </div>

        </div>
      </div>
    </div>
  )
}

export default OurMission
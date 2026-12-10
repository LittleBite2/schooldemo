"use client"
import React, { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';

function Welcome() {
    useEffect(() => {
        AOS.init({
          once: false,
          mirror: true,
        });
        AOS.refresh();
      }, []);
  return (
    <div>
        <div className="container mx-auto px-2 md:px-0  py-2 md:py-12 grid grid-cols-1 md:grid-cols-2">
        <div className="flex gap-x-5 justify-between">
          <div className="">
            <img
              data-aos="fade-in"
              data-aos-duration="1500"
              data-aos-easing="ease-in-out"
              alt=""
              src="./images/home/home-welcome-1.jpg"
              className="mr-10 hover:scale-110 transition duration-1000 ease-in-out mt-10"
             

            />
          </div>
          <div className="">
            <img
              data-aos="fade-in"
              data-aos-duration="1500"
              data-aos-easing="ease-in-out"
              alt=""
              src="./images/home/home-welcome-2.jpg"
              className="mr-10 hover:scale-110 transition duration-1000 ease-in-out"
             

            />
          </div>
        </div>
        <div className="p-5 sm:p-14 text-center">
          <h2
            className="text-red-700 text-2xl sm:text-3xl font-serif font-bold leading-normal mb-2"
            data-aos="fade-in"
            data-aos-duration="2000"
            data-aos-easing="ease-in-out"

          >
            Welcome to <br />
            <span className="text-blue-900">Bhondawe Patil Public School</span>
          </h2>
          <p
            className="text-gray-500"
            data-aos="fade-in"
            data-aos-duration="2000"
            data-aos-easing="ease-in-out"

          >
            Welcome to the abode of intellect where the purpose of education is
            to equip the child with the most excellent technological
            proficiency; to empower him with the skills in order to realize his
            God gifted potential; to creole the light climate so that the child
            may develop fully as a complete human being at BHONDAWE PATIL PUBLIC
            SCHOOL, one&apos;s intellect is I transformed into an illuminated
            reflection of knowledge and broad outlook towards life.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Welcome
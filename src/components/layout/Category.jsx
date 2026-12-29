
import React from 'react'
import {
  FiSmartphone,
  FiMonitor,
  FiWatch,
  FiCamera,
  FiHeadphones,
  FiArrowLeft,
  FiArrowRight
} from 'react-icons/fi'

import { IoGameControllerOutline } from 'react-icons/io5'

const Category = () => {
  return (
    <section className="max-w-[1170px] mx-auto px-5 py-12">

      {/* Category Heading */}
      <div className="flex items-center gap-4 mb-5">
        <div className="w-5 h-10 bg-[#DB4444] rounded"></div>
        <p className="text-[#DB4444] font-semibold">Categories</p>
      </div>

      {/* Title and Arrows */}
      <div className="flex justify-between items-center mb-10">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
          Browse By Category
        </h2>

        <div className="flex gap-3">
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#DB4444] hover:text-white transition-all duration-300">
            <FiArrowLeft size={20} />
          </button>

          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#DB4444] hover:text-white transition-all duration-300">
            <FiArrowRight size={20} />
          </button>
        </div>

      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">

        {/* Phones */}
        <div className="border border-gray-300 rounded flex flex-col items-center justify-center gap-5 py-7 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 ease-in-out cursor-pointer">
          <FiSmartphone size={40} />
          <p>Phones</p>
        </div>

        {/* Computers */}
        <div className="border border-gray-300 rounded flex flex-col items-center justify-center gap-5 py-7 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 ease-in-out cursor-pointer">
          <FiMonitor size={40} />
          <p>Computers</p>
        </div>

        {/* SmartWatch */}
        <div className="border border-gray-300 rounded flex flex-col items-center justify-center gap-5 py-7 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 ease-in-out cursor-pointer">
          <FiWatch size={40} />
          <p>SmartWatch</p>
        </div>

        {/* Camera */}
        <div className="border border-gray-300 rounded flex flex-col items-center justify-center gap-5 py-7 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 ease-in-out cursor-pointer">
          <FiCamera size={40} />
          <p>Camera</p>
        </div>

        {/* HeadPhones */}
        <div className="border border-gray-300 rounded flex flex-col items-center justify-center gap-5 py-7 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 ease-in-out cursor-pointer">
          <FiHeadphones size={40} />
          <p>HeadPhones</p>
        </div>

        {/* Gaming */}
        <div className="border border-gray-300 rounded flex flex-col items-center justify-center gap-5 py-7 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300 ease-in-out cursor-pointer">
          <IoGameControllerOutline size={40} />
          <p>Gaming</p>
        </div>

      </div>

      <hr className="border-gray-300 mt-16" />

    </section>
  )
}

export default Category

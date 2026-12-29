
import React from 'react'
import { FaTruckFast, FaHeadphonesSimple, FaShieldHalved } from 'react-icons/fa6'

const Services = () => {
  return (
    <section className="max-w-[1170px] mx-auto px-5 py-16">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

       
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-5">
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
              <FaTruckFast size={25} />
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2">
            FREE AND FAST DELIVERY
          </h3>

          <p className="text-sm">
            Free delivery for all orders over $140
          </p>
        </div>

       
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-5">
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
              <FaHeadphonesSimple size={25} />
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2">
            24/7 CUSTOMER SERVICE
          </h3>

          <p className="text-sm">
            Friendly 24/7 customer support
          </p>
        </div>

  
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-5">
            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
              <FaShieldHalved size={25} />
            </div>
          </div>

          <h3 className="text-lg font-bold mb-2">
            MONEY BACK GUARANTEE
          </h3>

          <p className="text-sm">
            We return money within 30 days
          </p>
        </div>

      </div>

    </section>
  )
}

export default Services

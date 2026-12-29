
import React from 'react'
import Image from '../../Image'

import FillHeart from '../../assets/Fill-Heart.png'
import FillEye from '../../assets/Fill-Eye.png'
import FiveStar from '../../assets/Five-star.png'
import FourStar from '../../assets/Four-Star.png'

import our1 from '../../assets/Our1.png'
import our2 from '../../assets/Our2.png'
import our3 from '../../assets/Our3.png'
import our4 from '../../assets/Our4.png'

const OurProduct = () => {
  return (
    <section className="max-w-[1170px] mx-auto px-5 py-12">

    
      <div className="flex items-center gap-3 mb-5">
        <div className="w-4 h-8 bg-[#DB4444] rounded"></div>
        <p className="text-[#DB4444] font-semibold">Our Products</p>
      </div>

    
      <div className="flex justify-between items-center mb-10">

        <h2 className="text-2xl sm:text-3xl font-semibold">
          Explore Our Products
        </h2>

        <div className="flex gap-3">
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#DB4444] hover:text-white transition-all duration-300">
            ←
          </button>

          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#DB4444] hover:text-white transition-all duration-300">
            →
          </button>
        </div>

      </div>

    
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">

      
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px] group overflow-hidden">

            <Image ImgSrc={our1} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

            <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              Add To Cart
            </button>

          </div>

          <h3 className="font-medium mt-3">Breed Dry Dog Food</h3>

          <div className="flex items-center gap-2 mt-2">
            <p className="text-[#DB4444]">$100</p>
            <Image ImgSrc={FourStar} />
            <span className="text-gray-500 text-sm">(35)</span>
          </div>
        </div>

        {/* Product 2 */}
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px] group overflow-hidden">

            <Image ImgSrc={our2} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

            <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              Add To Cart
            </button>

          </div>

          <h3 className="font-medium mt-3">CANON EOS DSLR Camera</h3>

          <div className="flex items-center gap-2 mt-2">
            <p className="text-[#DB4444]">$360</p>
            <Image ImgSrc={FiveStar} />
            <span className="text-gray-500 text-sm">(95)</span>
          </div>
        </div>

        {/* Product 3 */}
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px] group overflow-hidden">

            <Image ImgSrc={our3} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

            <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              Add To Cart
            </button>

          </div>

          <h3 className="font-medium mt-3">ASUS FHD Gaming Laptop</h3>

          <div className="flex items-center gap-2 mt-2">
            <p className="text-[#DB4444]">$700</p>
            <Image ImgSrc={FiveStar} />
            <span className="text-gray-500 text-sm">(325)</span>
          </div>
        </div>

        {/* Product 4 */}
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px] group overflow-hidden">

            <Image ImgSrc={our4} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

            <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              Add To Cart
            </button>

          </div>

          <h3 className="font-medium mt-3">Curology Product Set</h3>

          <div className="flex items-center gap-2 mt-2">
            <p className="text-[#DB4444]">$500</p>
            <Image ImgSrc={FourStar} />
            <span className="text-gray-500 text-sm">(145)</span>
          </div>
        </div>

        {/* Product 5 */}
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px] group overflow-hidden">
            <Image ImgSrc={our1} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

            <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              Add To Cart
            </button>
          </div>

          <h3 className="font-medium mt-3">Breed Dry Dog Food</h3>
          <div className="flex items-center gap-2 mt-2">
            <p className="text-[#DB4444]">$100</p>
            <Image ImgSrc={FourStar} />
            <span className="text-gray-500 text-sm">(35)</span>
          </div>
        </div>

        {/* Product 6 */}
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px] group overflow-hidden">
            <Image ImgSrc={our2} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

            <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              Add To Cart
            </button>
          </div>

          <h3 className="font-medium mt-3">CANON EOS DSLR Camera</h3>
          <div className="flex items-center gap-2 mt-2">
            <p className="text-[#DB4444]">$360</p>
            <Image ImgSrc={FiveStar} />
            <span className="text-gray-500 text-sm">(95)</span>
          </div>
        </div>

        {/* Product 7 */}
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px] group overflow-hidden">
            <Image ImgSrc={our3} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

            <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              Add To Cart
            </button>
          </div>

          <h3 className="font-medium mt-3">ASUS FHD Gaming Laptop</h3>
          <div className="flex items-center gap-2 mt-2">
            <p className="text-[#DB4444]">$700</p>
            <Image ImgSrc={FiveStar} />
            <span className="text-gray-500 text-sm">(325)</span>
          </div>
        </div>

        {/* Product 8 */}
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px] group overflow-hidden">
            <Image ImgSrc={our4} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

            <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              Add To Cart
            </button>
          </div>

          <h3 className="font-medium mt-3">Curology Product Set</h3>
          <div className="flex items-center gap-2 mt-2">
            <p className="text-[#DB4444]">$500</p>
            <Image ImgSrc={FourStar} />
            <span className="text-gray-500 text-sm">(145)</span>
          </div>
        </div>

      </div>

      {/* View All Products Button */}
      <div className="text-center mt-12">
        <button className="bg-[#DB4444] text-white px-10 py-4 rounded hover:bg-red-600 transition-all duration-300">
          View All Products
        </button>
      </div>

    </section>
  )
}

export default OurProduct

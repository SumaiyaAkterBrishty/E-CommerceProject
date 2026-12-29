
import Image from '../../Image'
import { Link } from 'react-router-dom'
import FiveStar from '../../assets/Five-star.png'
import FourHalfStar from '../../assets/Four-Half-Star.png'
import FourStar from '../../assets/Four-Star.png'
import FillHeart from '../../assets/Fill-Heart.png'
import FillEye from '../../assets/Fill-Eye.png'
import sell1 from '../../assets/sell1.png'
import sell2 from '../../assets/sell2.png'
import sell3 from '../../assets/sell3.png'
import sell4 from '../../assets/sell4.png'

const BestSelling = () => {
  return (
    <section className="max-w-[1170px] mx-auto px-5 py-12">

    
      <div className="flex items-center gap-3 mb-5">
        <div className="w-4 h-8 bg-[#DB4444] rounded"></div>
        <p className="text-[#DB4444] font-semibold">This Month</p>
      </div>

     
      <div className="flex justify-between items-center mb-10">

        <h2 className="text-2xl sm:text-3xl font-semibold">
          Best Selling Products
        </h2>

        <button className="bg-[#DB4444] text-white px-7 py-3 rounded hover:bg-red-600 transition-all duration-300">
         
           View All
       
        </button>

      </div>

     
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

      
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px]">

            <Image ImgSrc={sell1} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>

              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

          </div>

          <h3 className="font-medium mt-3">The north coat</h3>

          <div className="flex gap-3 mt-2">
            <p className="text-[#DB4444] font-medium">$260</p>
            <p className="text-gray-400 line-through">$360</p>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <Image ImgSrc={FiveStar} />
            <span className="text-gray-500 text-sm">(65)</span>
          </div>
        </div>

        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px]">

            <Image ImgSrc={sell2} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>

              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

          </div>

          <h3 className="font-medium mt-3">Gucci duffle bag</h3>

          <div className="flex gap-3 mt-2">
            <p className="text-[#DB4444] font-medium">$960</p>
            <p className="text-gray-400 line-through">$1160</p>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <Image ImgSrc={FourHalfStar} />
            <span className="text-gray-500 text-sm">(65)</span>
          </div>
        </div>

       
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px]">

            <Image ImgSrc={sell3} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>

              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

          </div>

          <h3 className="font-medium mt-3">RGB liquid CPU Cooler</h3>

          <div className="flex gap-3 mt-2">
            <p className="text-[#DB4444] font-medium">$160</p>
            <p className="text-gray-400 line-through">$170</p>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <Image ImgSrc={FourHalfStar} />
            <span className="text-gray-500 text-sm">(65)</span>
          </div>
        </div>

    
        <div>
          <div className="bg-[#F5F5F5] relative flex items-center justify-center p-5 h-[180px] sm:h-[200px]">

            <Image ImgSrc={sell4} />

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillHeart} />
              </button>

              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Image ImgSrc={FillEye} />
              </button>
            </div>

          </div>

          <h3 className="font-medium mt-3">Small BookSelf</h3>

          <div className="flex gap-3 mt-2">
            <p className="text-[#DB4444] font-medium">$360</p>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <Image ImgSrc={FiveStar} />
            <span className="text-gray-500 text-sm">(65)</span>
          </div>
        </div>

      </div>

    </section>
  )
}

export default BestSelling


import Image from "../../Image";
import FourHalfStar from '../../assets/Four-Half-Star.png'
import FourStar from '../../assets/Four-Star.png'
import FiveStar from "../../assets/Five-star.png"
import FillEye from '../../assets/Fill-Eye.png'
import FillHeart from '../../assets/Fill-Heart.png'
import card1 from '../../assets/card1.png'
import card2 from '../../assets/card2.png'
import card3 from '../../assets/card3.png'
import card4 from '../../assets/card4.png'
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { useState } from "react";


const FlashSale = () => {

  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [show3, setShow3] = useState(false);
  const [show4, setShow4] = useState(false);

  return (
    <section className="max-w-[1170px] mx-auto px-5 py-10">

      <div className="flex flex-wrap justify-between items-center mb-8">

        <div>
          <p className="text-red-500 font-semibold mb-3">Today's</p>

          <div className="flex flex-wrap items-center gap-8">

            <h2 className="text-3xl font-bold">Flash Sales</h2>

            <div className="flex gap-4 text-center">

              <div>Days <h3 className="text-4xl font-bold">03</h3></div>
              <span className="text-red-500 text-5xl mt-3">:</span>

              <div>Hours <h3 className="text-4xl font-bold">23</h3></div>
              <span className="text-red-500 text-5xl mt-3">:</span>

              <div>Minutes <h3 className="text-4xl font-bold">19</h3></div>
              <span className="text-red-500 text-5xl mt-3">:</span>

              <div>Seconds <h3 className="text-4xl font-bold">56</h3></div>

            </div>
          </div>
        </div>

        <div className="hidden sm:flex gap-3">

          <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-xl">
            <FaArrowLeftLong />
          </button>

          <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-xl">
            <FaArrowRightLong />
          </button>

        </div>
      </div>


      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

       
        <div>
          <div
            className="bg-gray-100 relative"
            onMouseEnter={() => setShow1(true)}
            onMouseLeave={() => setShow1(false)}
          >
           <div className="absolute top-3 right-3 flex flex-col gap-2">
             <Image ImgSrc={FillHeart} />
             <Image ImgSrc={FillEye} />
           </div>

            <Image ImgSrc={card1} />

            <button
              style={{ display: show1 ? "block" : "none" }}
             className="bg-black text-white w-full py-2 absolute bottom-0 left-0 transition-all duration-300 ease-in-out"
            >
              Add To Cart
            </button>
          </div>

          <h3 className="font-semibold mt-3">HAVIT HV-G92 Gamepad</h3>
          <p className="text-red-500">$120 <span className="text-gray-400 line-through">$160</span></p>
          <p className="text-sm text-gray-500">
            <Image ImgSrc={FiveStar} />(88)</p>
        </div>


       
        <div>
          <div
            className="bg-gray-100 relative"
            onMouseEnter={() => setShow2(true)}
            onMouseLeave={() => setShow2(false)}
          >
           <div className="absolute top-3 right-3 flex flex-col gap-2">
              <Image ImgSrc={FillHeart} />
              <Image ImgSrc={FillEye} />
           </div>

            <Image ImgSrc={card2} />

            <button
              style={{ display: show2 ? "block" : "none" }}
             className="bg-black text-white w-full py-2 absolute bottom-0 left-0 transition-all duration-300 ease-in-out"
            >
              Add To Cart
            </button>
          </div>

          <h3 className="font-semibold mt-3">AK-900 Wired Keyboard</h3>
          <p className="text-red-500">$960 <span className="text-gray-400 line-through">$1160</span></p>
          <p className="text-sm text-gray-500">
            <Image ImgSrc={FourStar}/>(75)</p>
        </div>


       
        <div>
          <div
            className="bg-gray-100 relative"
            onMouseEnter={() => setShow3(true)}
            onMouseLeave={() => setShow3(false)}
          >
            <div className="absolute top-3 right-3 flex flex-col gap-2">
                <Image ImgSrc={FillHeart} />
                <Image ImgSrc={FillEye} />
            </div>

            <Image ImgSrc={card3} />

            <button
              style={{ display: show3 ? "block" : "none" }}
              className="bg-black text-white w-full py-2 absolute bottom-0 left-0 transition-all duration-300 ease-in-out"
            >
              Add To Cart
            </button>
          </div>

          <h3 className="font-semibold mt-3">IPS LCD Gaming Monitor</h3>
          <p className="text-red-500">$370 <span className="text-gray-400 line-through">$400</span></p>
          <p className="text-sm text-gray-500">
            <Image ImgSrc={FiveStar} />(99)</p>
        </div>


        
        <div>
          <div
            className="bg-gray-100 relative"
            onMouseEnter={() => setShow4(true)}
            onMouseLeave={() => setShow4(false)}
          >
            <div className="absolute top-3 right-3 flex flex-col gap-2">
                 <Image ImgSrc={FillHeart} />
                 <Image ImgSrc={FillEye} />
            </div>

            <Image ImgSrc={card4} />

            <button
              style={{ display: show4 ? "block" : "none" }}
              className="bg-black text-white w-full py-2 absolute bottom-0 left-0 transition-all duration-300 ease-in-out"
            >
              Add To Cart
            </button>
          </div>

          <h3 className="font-semibold mt-3">S-Series Comfort Chair</h3>
          <p className="text-red-500">$375 <span className="text-gray-400 line-through">$400</span></p>
          <p className="text-sm text-gray-500">
            <Image ImgSrc={FourHalfStar} />(99)</p>
        </div>

      </div>
    </section>
  )
}

export default FlashSale

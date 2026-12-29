import Image from '../../Image'
import Speaker from "../../assets/Speaker.png"

const MusicExperience = () => {
  return (
    <section className="max-w-[1170px] mx-auto px-5 py-12">

      <div className="bg-black text-white flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 md:px-12 py-10 md:py-12 gap-8 overflow-hidden">

       
        <div className="w-full md:w-1/2">

          <p className="text-green-500 font-semibold mb-6">
            Categories
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-8">
            Enhance Your <br className="hidden sm:block" />
            Music Experience
          </h2>

       
          <div className="flex flex-wrap gap-3 sm:gap-4 mb-8">

            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-black flex flex-col items-center justify-center">
              <h3 className="font-bold">05</h3>
              <p className="text-[10px]">Days</p>
            </div>

            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-black flex flex-col items-center justify-center">
              <h3 className="font-bold">23</h3>
              <p className="text-[10px]">Hours</p>
            </div>

            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-black flex flex-col items-center justify-center">
              <h3 className="font-bold">59</h3>
              <p className="text-[10px]">Minutes</p>
            </div>

            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-black flex flex-col items-center justify-center">
              <h3 className="font-bold">35</h3>
              <p className="text-[10px]">Seconds</p>
            </div>

          </div>

            <button className="bg-green-500 hover:bg-white hover:text-black text-white px-10 py-4 rounded transition-all duration-300 ease-in-out">
                 Buy Now!
            </button>

        </div>

        
        <div className="w-full md:w-1/2 flex justify-center items-center">

          <Image ImgSrc={Speaker} />

        </div>

      </div>

    </section>
  )
}

export default MusicExperience

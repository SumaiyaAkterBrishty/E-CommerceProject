import Image from '../../Image'
import arrival1 from '../../assets/arrival1.png'
import arrival2 from '../../assets/arrival2.png'
import arrival3 from '../../assets/arrival3.png'
import arrival4 from '../../assets/arrival4.png'

const NewArrival = () => {
  return (
    <section className="max-w-[1170px] mx-auto px-5 py-12">

     
      <div className="flex items-center gap-3 mb-5">
        <div className="w-4 h-8 bg-[#DB4444] rounded"></div>
        <p className="text-[#DB4444] font-semibold">Featured</p>
      </div>

      <h2 className="text-2xl sm:text-3xl font-semibold mb-10">
        New Arrival
      </h2>

    
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      
        <div className="relative bg-black h-[600px] sm:h-[400px] md:h-[550px] rounded overflow-hidden group">

          <Image
            ImgSrc={arrival1}
            alt="PlayStation 5"
            className="w-full h-[600px] object-contain group-hover:scale-105 transition-all duration-500"
          />

          <div className="absolute bottom-6 left-6 text-white">
            <h3 className="text-2xl font-semibold mb-2">
              PlayStation 5
            </h3>

            <p className="text-sm mb-4">
              Black and White version of the PS5 coming out on sale.
            </p>

            <a href="#" className="underline hover:text-gray-300">
              Shop Now
            </a>
          </div>

        </div>

      
        <div className="flex flex-col gap-5">

         
          <div className="relative bg-black h-[250px] sm:h-[280px] rounded overflow-hidden group">

            <Image
              ImgSrc={arrival2}
              alt="Women's Collection"
              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
            />

            <div className="absolute bottom-6 left-5 text-white">
              <h3 className="text-xl font-semibold mb-2">
                Women’s Collections
              </h3>

              <p className="text-sm mb-4">
                Featured woman collections that give you another vibe.
              </p>

              <a href="#" className="underline hover:text-gray-300">
                Shop Now
              </a>
            </div>

          </div>

          <div className="grid grid-cols-2 gap-5">

            
            <div className="relative bg-black h-[250px] rounded overflow-hidden group">

              <Image
                ImgSrc={arrival3}
                alt="Speakers"
                className="w-full h-full object-contain group-hover:scale-105 transition-all duration-500"
              />

              <div className="absolute bottom-5 left-4 text-white">
                <h3 className="text-xl font-semibold mb-2">
                  Speakers
                </h3>

                <p className="text-xs mb-3">
                  Amazon wireless speakers
                </p>

                <a href="#" className="underline text-sm hover:text-gray-300">
                  Shop Now
                </a>
              </div>

            </div>

            
            <div className="relative bg-black h-[250px] rounded overflow-hidden group">

              <Image
                ImgSrc={arrival4}
                alt="Perfume"
                className="w-full h-full object-contain group-hover:scale-105 transition-all duration-500"
              />

              <div className="absolute bottom-5 left-4 text-white">
                <h3 className="text-xl font-semibold mb-2">
                  Perfume
                </h3>

                <p className="text-xs mb-3">
                  GUCCI INTENSE OUD EDP
                </p>

                <a href="#" className="underline text-sm hover:text-gray-300">
                  Shop Now
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default NewArrival

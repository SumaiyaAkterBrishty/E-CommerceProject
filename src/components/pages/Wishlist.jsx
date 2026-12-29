import Image from "../../Image";
import bag from '../../assets/bag.png'
import cooler from '../../assets/cooler.png'
import gamepad from '../../assets/gamepad.png'
import sell1 from '../../assets/sell1.png'
import Our3 from '../../assets/Our3.png'
import card3 from '../../assets/card3.png'
import card1 from '../../assets/card1.png'
import card2 from '../../assets/card2.png'



function Wishlist() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center">
        <h2 className="text-xl">Wishlist (4)</h2>
        <button className="border rounded px-6 py-3">Move All To Bag</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        <div>
          <div className="relative overflow-hidden group">
               <Image ImgSrc={bag} className="w-full h-48 object-contain bg-gray-100 p-6" />
               <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 transition duration-300 md:translate-y-full md:group-hover:translate-y-0 hover:bg-red-500">
                 🛒 Add To Cart
               </button>
          </div>
          <h3 className="mt-3">Gucci duffle bag</h3>
          <p className="text-red-500">$960 <del className="text-gray-400">$1160</del></p>
        </div>

        <div>
          <div className="relative overflow-hidden group" >
             <Image ImgSrc={cooler} className="w-full h-48 object-contain bg-gray-100 p-6" />
              <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 transition duration-300 md:translate-y-full md:group-hover:translate-y-0 hover:bg-red-500">🛒 Add To Cart</button>
          </div>
          <h3 className="mt-3">RGB liquid CPU Cooler</h3>
          <p className="text-red-500">$1960</p>
        </div>

        <div>
          <div className="relative overflow-hidden group" >
             <Image ImgSrc={gamepad} className="w-full h-48 object-contain bg-gray-100 p-6" />
              <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 transition duration-300 md:translate-y-full md:group-hover:translate-y-0 hover:bg-red-500">🛒 Add To Cart</button>
          </div>

          <h3 className="mt-3">GP11 Shooter USB Gamepad</h3>
          <p className="text-red-500">$550</p>
        </div>

        <div>

          <div className="relative overflow-hidden group" >
             <Image ImgSrc={sell1} className="w-full h-48 object-contain bg-gray-100 p-6" />
              <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 transition duration-300 md:translate-y-full md:group-hover:translate-y-0 hover:bg-red-500">🛒 Add To Cart</button>
          </div>
          <h3 className="mt-3">Quilted Satin Jacket</h3>
          <p className="text-red-500">$750</p>
        </div>
      </div>

      <div className="flex justify-between items-center mt-16">
        <h2 className="text-xl border-l-8 border-red-500 pl-3">Just For You</h2>
        <button className="border rounded px-10 py-3">See All</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        <div>
         
          <div className="relative overflow-hidden group" >
             <Image ImgSrc={Our3} className="w-full h-48 object-contain bg-gray-100 p-6" />
              <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 transition duration-300 md:translate-y-full md:group-hover:translate-y-0 hover:bg-red-500">🛒 Add To Cart</button>
          </div>
          <h3 className="mt-3">ASUS FHD Gaming Laptop</h3>
          <p className="text-red-500">$960 <del className="text-gray-400">$1160</del></p>
          <p className="text-yellow-500">★★★★★ (65)</p>
        </div>

        <div>
         
          <div className="relative overflow-hidden group" >
             <Image ImgSrc={card3} className="w-full h-48 object-contain bg-gray-100 p-6" />
              <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 transition duration-300 md:translate-y-full md:group-hover:translate-y-0 hover:bg-red-500">🛒 Add To Cart</button>
          </div>
          <h3 className="mt-3">IPS LCD Gaming Monitor</h3>
          <p className="text-red-500">$1160</p>
          <p className="text-yellow-500">★★★★★ (65)</p>
        </div>

        <div>
        
          <div className="relative overflow-hidden group" >
             <Image ImgSrc={card1} className="w-full h-48 object-contain bg-gray-100 p-6" />
              <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 transition duration-300 md:translate-y-full md:group-hover:translate-y-0 hover:bg-red-500">🛒 Add To Cart</button>
          </div>
          <h3 className="mt-3">HAVIT HV-G92 Gamepad</h3>
          <p className="text-red-500">$560</p>
          <p className="text-yellow-500">★★★★★ (65)</p>
        </div>

        <div>
         
          <div className="relative overflow-hidden group" >
             <Image ImgSrc={card2} className="w-full h-48 object-contain bg-gray-100 p-6" />
              <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 transition duration-300 md:translate-y-full md:group-hover:translate-y-0 hover:bg-red-500">🛒 Add To Cart</button>
          </div>
          <h3 className="mt-3">AK-900 Wired Keyboard</h3>
          <p className="text-red-500">$200</p>
          <p className="text-yellow-500">★★★★★ (65)</p>
        </div>
      </div>
    </div>
  );
}

export default Wishlist;
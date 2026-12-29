import Image from "../../Image";
import detail1 from '../../assets/detail1.png'
import detail2 from '../../assets/detail2.png'
import detail3 from '../../assets/detail3.png'
import detail4 from '../../assets/detail4.png'
import Maindetail from '../../assets/Maindetail.png'
import card1 from '../../assets/card1.png'
import card2 from '../../assets/card2.png'
import card3 from '../../assets/card3.png'
import sell3 from '../../assets/sell3.png'
function ProductDetails() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <p className="text-sm text-gray-400">Account / Gaming / Havic HV G-92 Gamepad</p>

      <div className="flex flex-col lg:flex-row gap-6 mt-8">
        <div className="flex lg:flex-col gap-3">
          <Image ImgSrc={detail1} className="w-20 h-20 bg-gray-100 p-2 object-contain" />
          <Image ImgSrc={detail2} className="w-20 h-20 bg-gray-100 p-2 object-contain" />
          <Image ImgSrc={detail3} className="w-20 h-20 bg-gray-100 p-2 object-contain" />
          <Image ImgSrc={detail4} className="w-20 h-20 bg-gray-100 p-2 object-contain" />
        </div>

        <div className="flex-1 bg-gray-100 p-8">
          <Image ImgSrc={Maindetail} className="w-full max-h-96 object-contain" />
        </div>

        <div className="w-full lg:w-80">
          <h1 className="text-2xl font-semibold">Havic HV G-92 Gamepad</h1>
          <p className="text-sm text-yellow-500">★★★★☆ (150 Reviews) <span className="text-green-500">In Stock</span></p>
          <p className="text-sm mt-5 pb-5 border-b">PlayStation 5 Controller Skin High quality vinyl with air channel adhesive.</p>
          <p className="mt-5">Colours: <span className="text-blue-400">●</span> <span className="text-red-500">●</span></p>

         <div className="flex flex-wrap items-center gap-3 mt-5">
            <span>Size:</span>
               <label><input type="radio" name="size" /> XS</label>
               <label><input type="radio" name="size" /> S</label>
               <label><input type="radio" name="size" defaultChecked /> M</label>
               <label><input type="radio" name="size" /> L</label>
               <label><input type="radio" name="size" /> XL</label>
         </div>

          <div className="flex gap-3 mt-5">
            <input type="number" defaultValue="2" min="1" className="w-20 border rounded p-2" />
            <button className="flex-1 bg-red-500 text-white rounded">Buy Now</button>
            <button className="border rounded px-3">♡</button>
          </div>

          
<div className="border rounded mt-8">
  <div className="p-4 border-b">
    <label htmlFor="postal" className="font-medium">🚚 Free Delivery</label>
    <input
      id="postal"
      type="text"
      placeholder="Enter your postal code"
      className="w-full border rounded px-3 py-2 mt-2 text-sm"
    />
  </div>

  <div className="p-4">
    <label htmlFor="order" className="font-medium">🔄 Return Delivery</label>
    <input
      id="order"
      type="text"
      placeholder="Enter your order ID"
      className="w-full border rounded px-3 py-2 mt-2 text-sm"
    />
    <p className="text-xs mt-2">Free 30 Days Delivery Returns. <u>Details</u></p>
  </div>
</div>

        </div>
      </div>

      <h2 className="text-red-500 border-l-8 border-red-500 pl-3 mt-20">Related Item</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        <div>
          <Image ImgSrc={card1} className="w-full h-48 object-contain bg-gray-100 p-6" />
          <h3 className="mt-3">HAVIT HV-G92 Gamepad</h3>
          <p className="text-red-500">$120 <del className="text-gray-400">$160</del></p>
        </div>
        <div>
          <Image ImgSrc={card2} className="w-full h-48 object-contain bg-gray-100 p-6" />
          <h3 className="mt-3">AK-900 Wired Keyboard</h3>
          <p className="text-red-500">$960 <del className="text-gray-400">$1160</del></p>
        </div>
        <div>
          <Image ImgSrc={card3} className="w-full h-48 object-contain bg-gray-100 p-6" />
          <h3 className="mt-3">IPS LCD Gaming Monitor</h3>
          <p className="text-red-500">$370 <del className="text-gray-400">$400</del></p>
        </div>
        <div>
          <Image ImgSrc={sell3} className="w-full h-48 object-contain bg-gray-100 p-6" />
          <h3 className="mt-3">RGB liquid CPU Cooler</h3>
          <p className="text-red-500">$160 <del className="text-gray-400">$170</del></p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
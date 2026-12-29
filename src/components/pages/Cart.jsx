import { Link } from "react-router-dom";
import Image from "../../Image";
import card3 from "../../assets/card3.png";
import card1 from "../../assets/card1.png";

function Cart() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <p className="text-sm text-gray-400">
        <Link to="/">Home</Link> / <span className="text-black">Cart</span>
      </p>

      <div className="grid grid-cols-4 gap-2 shadow p-4 md:p-6 mt-10">
        <p>Product</p>
        <p>Price</p>
        <p>Quantity</p>
        <p className="text-right">Subtotal</p>
      </div>

      <div className="grid grid-cols-4 gap-2 items-center shadow p-4 md:p-6 mt-8">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <Image ImgSrc={card3} className="w-10 h-10 object-contain" />
          <p>LCD Monitor</p>
        </div>
        <p>$650</p>
        <input type="number" min="1" defaultValue="1" className="w-16 border border-gray-400 rounded p-2" />
        <p className="text-right">$650</p>
      </div>

      <div className="grid grid-cols-4 gap-2 items-center shadow p-4 md:p-6 mt-8">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <Image ImgSrc={card1} className="w-10 h-10 object-contain" />
          <p>H1 Gamepad</p>
        </div>
        <p>$550</p>
        <input type="number" min="1" defaultValue="2" className="w-16 border border-gray-400 rounded p-2" />
        <p className="text-right">$1100</p>
      </div>

      <div className="flex justify-between gap-4 mt-6">
        <Link to="/" className="border border-gray-400 rounded px-4 md:px-10 py-3">
          Return To Shop
        </Link>
        <input type="button" value="Update Cart" className="border border-gray-400 rounded px-4 md:px-10 py-3" />
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start gap-8 mt-14">
        <div className="flex flex-col sm:flex-row gap-3">
          <input type="text" placeholder="Coupon Code" className="border border-black rounded px-4 py-3" />
          <input type="button" value="Apply Coupon" className="bg-red-500 text-white rounded px-8 py-3" />
        </div>

        <div className="w-full md:w-80 border-2 border-black rounded p-5">
          <h2 className="text-xl font-medium">Cart Total</h2>
          <p className="flex justify-between border-b py-4">
            <span>Subtotal:</span> <span>$1750</span>
          </p>
          <p className="flex justify-between border-b py-4">
            <span>Delivery:</span> <span>$4</span>
          </p>
          <p className="flex justify-between py-4">
            <span>Total:</span> <span>$1754</span>
          </p>
          <Link to="/checkout" className="block w-fit mx-auto bg-red-500 text-white rounded px-8 py-3">
            Proceed to checkout
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
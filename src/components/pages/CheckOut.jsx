function CheckOut() {
  const input = "w-full bg-gray-100 rounded p-3 mb-4";

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-10">
      <div className="w-full md:w-1/2">
        <h1 className="text-3xl mb-6">Billing Details</h1>
        <input type="text" placeholder="First Name*" className={input} />
        <input type="text" placeholder="Company Name" className={input} />
        <input type="text" placeholder="Street Address*" className={input} />
        <input type="text" placeholder="Apartment, floor (optional)" className={input} />
        <input type="text" placeholder="Town/City*" className={input} />
        <input type="tel" placeholder="Phone Number*" className={input} />
        <input type="email" placeholder="Email Address*" className={input} />
        <label><input type="checkbox" defaultChecked /> Save this information</label>
      </div>

      <div className="w-full md:w-1/2">
        <p className="flex justify-between py-2"><span>LCD Monitor</span><span>$650</span></p>
        <p className="flex justify-between py-2"><span>H1 Gamepad</span><span>$1100</span></p>
        <p className="flex justify-between py-2 border-b"><span>Subtotal:</span><span>$1750</span></p>
        <p className="flex justify-between py-2 border-b"><span>Shipping:</span><span>Free</span></p>
        <p className="flex justify-between py-2"><span>Total:</span><span>$1750</span></p>

        <label className="block mt-3"><input type="radio" name="pay" /> Bank</label>
        <label className="block mt-3"><input type="radio" name="pay" defaultChecked /> Cash on delivery</label>

        <div className="flex gap-3 mt-5">
          <input type="text" placeholder="Coupon Code" className="border rounded p-3 w-full" />
          <button className="bg-red-500 text-white rounded px-5">Apply</button>
        </div>

        <button className="bg-red-500 text-white rounded px-10 py-3 mt-5">Place Order</button>
      </div>
    </div>
  );
}

export default CheckOut;
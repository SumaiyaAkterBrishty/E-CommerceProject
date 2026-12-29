import { useState } from "react";
import { User, ShoppingBag, CircleX, Star, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
function AccountDropdown() {
  const [show, setShow] = useState(false);

  let menu = null;
  let buttonColor = "text-black";

  if (show) {
    buttonColor = "bg-red-500 text-white";
    menu = (
      <div className="absolute right-0 top-10 z-50 w-56 rounded p-4 space-y-3 text-sm text-white whitespace-nowrap bg-[linear-gradient(120deg,#5a5060,#3a2638,#0d0b0e)]">
        <Link to="/account" onClick={handleClick} className="flex items-center gap-3">
             <User size={22} /> Manage My Account</Link>
        <p className="flex items-center gap-3"><ShoppingBag size={22} /> My Order</p>
        <p className="flex items-center gap-3"><CircleX size={22} /> My Cancellations</p>
        <p className="flex items-center gap-3"><Star size={22} /> My Reviews</p>
        <Link to="/login" onClick={handleClick} className="flex items-center gap-3">
          <LogOut size={22} className="rotate-180" /> Logout
        </Link>
      </div>
    );
  }

  function handleClick() {
    setShow(!show);
  }

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        className={"w-8 h-8 rounded-full flex items-center justify-center " + buttonColor}
      >
        <User size={20} />
      </button>
      {menu}
    </div>
  );
}

export default AccountDropdown;
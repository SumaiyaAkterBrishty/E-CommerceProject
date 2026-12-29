import { CiSearch } from "react-icons/ci";
import { GiSelfLove } from "react-icons/gi";
import { FaCartShopping } from "react-icons/fa6";
import Image from "../../Image";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import AccountDropdown from "../pages/AccountDropdown";
import About from "../pages/About";


const Header = () => {
  return (
    <header className="relative z-50">
      <div className="bg-black text-white text-center py-3 text-xs">
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
        <span className="underline ml-2 font-semibold">ShopNow</span>
      </div>

      <div className="border-b">
        <nav className="max-w-[1200px] mx-auto px-5 py-5 flex items-center justify-between">
          <Image ImgSrc={logo} />

          <ul className="hidden md:flex items-center gap-10 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
          </ul>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-gray-100 px-3 py-2">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="bg-transparent outline-none text-xs w-36"
              />
              <CiSearch />
            </div>

            <Link to="/wishlist" className="text-2xl">
              <GiSelfLove />
            </Link>
            <Link to="/cart" className="text-2xl">
              <FaCartShopping />
            </Link>
            <AccountDropdown />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
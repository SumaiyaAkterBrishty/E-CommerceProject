import { Link } from "react-router-dom";
import Image from '../../Image'
import AppStore from '../../assets/AppStore.png'
import GooglePlay from '../../assets/GooglePlay.png'
import QrCode from '../../assets/QrCode.png'
import logo from '../../assets/logo.png'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import { FiSend } from 'react-icons/fi'

const Footer = () => {
  return (
    <>

      <footer className="bg-black text-white mt-10">

        <div className="max-w-[1200px] mx-auto px-5 py-14">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

            <div>
              <Image ImgSrc={logo} />

              <h3 className="text-lg mb-4">Subscribe</h3>

              <p className="text-sm mb-4">
                Get 10% off your first order
              </p>

              <div className="flex items-center border border-white rounded px-3 py-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent outline-none w-full text-sm"
                />

                <FiSend size={20} />
              </div>
            </div>


            <div>
              <h3 className="text-lg font-medium mb-5">
                Support
              </h3>

              <ul className="flex flex-col gap-3 text-sm">
                <li>111 Bijoy sarani, Dhaka,</li>
                <li>DH 1515, Bangladesh.</li>
                <li>exclusive@gmail.com</li>
                <li>+88015-88888-9999</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-5">
                Account
              </h3>

              <ul className="flex flex-col gap-3 text-sm">
                <li><Link to="/account">My Account</Link></li>
                <li><Link to="/login">Login / Register</Link></li>
                <li><Link to="/cart">Cart</Link></li>
                <li><Link to="/wishlist">Wishlist</Link></li>
                <li><Link to="/product">Shop</Link></li>
              </ul>
            </div>


            <div>
              <h3 className="text-lg font-medium mb-5">
                Quick Link
              </h3>

              <ul className="flex flex-col gap-3 text-sm">
                <li>Privacy Policy</li>
                <li>Terms Of Use</li>
                <li>FAQ</li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>


            <div>
              <h3 className="text-lg font-medium mb-4">
                Download App
              </h3>

              <p className="text-[10px] text-gray-400 mb-3">
                Save $3 with App New User Only
              </p>

              <div className="flex gap-2 items-center">

                <Image ImgSrc={QrCode} />

                <div className="flex flex-col gap-2">

                 <Image ImgSrc={GooglePlay}/>
                 
                 <Image  ImgSrc={AppStore}/>

                </div>

              </div>

              <div className="flex items-center gap-5 mt-5 text-lg">

                <FaFacebookF />
                <FaTwitter />
                <FaInstagram />
                <FaLinkedinIn />

              </div>

            </div>

          </div>

        </div>

        <div className="border-t border-gray-800 py-5 text-center">

          <p className="text-gray-500 text-sm">
            © Copyright Rimel 2022. All right reserved
          </p>

        </div>

      </footer>

    </>
  )
}

export default Footer

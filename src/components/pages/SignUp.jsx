
import Image from '../../Image'
import { Link } from 'react-router-dom'
import sign1 from '../../assets/sign1.png'
import google from '../../assets/google.png'

const SignUp = () => {
  return (
    <section className="max-w-[1170px] mx-auto px-5 py-10">

      <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">

       
        <div className="w-full md:w-1/2">
          <Image ImgSrc={sign1} />
        </div>

    
        <div className="w-full md:w-1/2 max-w-[370px] mx-auto">

          <h2 className="text-3xl font-semibold mb-3">
            Create an account
          </h2>

          <p className="text-sm mb-8">
            Enter your details below
          </p>

          <form>

            <input
              type="text"
              placeholder="Name"
              className="w-full border-b border-gray-300 py-3 outline-none mb-4 text-sm"
            />

            <input
              type="text"
              placeholder="Email or Phone Number"
              className="w-full border-b border-gray-300 py-3 outline-none mb-4 text-sm"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full border-b border-gray-300 py-3 outline-none mb-6 text-sm"
            />

            <button
              type="submit"
              className="w-full bg-[#DB4444] text-white py-3 rounded hover:bg-red-600 transition-all duration-300"
            >
              Create Account
            </button>

            <button
              type="button"
              className="w-full border border-gray-300 py-3 mt-3 rounded flex items-center justify-center gap-3 hover:bg-gray-100 transition-all duration-300"
            >
              <Image ImgSrc={google} />
              Sign up with Google
            </button>

          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have account?
            <Link to="/login" className="text-black underline ml-2">
              Log In
            </Link>
          </p>

        </div>

      </div>

    </section>
  )
}

export default SignUp

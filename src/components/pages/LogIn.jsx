import sign1 from "../../assets/sign1.png";

function Login() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-10 py-10">
      <div className="w-full md:w-1/2">
        <img src={sign1} alt="login" className="w-full" />
      </div>

      <div className="w-full md:w-1/2 px-5 md:px-16">
        <h1 className="text-3xl font-medium">Log in to Exclusive</h1>
        <p className="mt-4">Enter your details below</p>

        <input
          type="text"
          placeholder="Email or Phone Number"
          className="w-full border-b border-gray-400 outline-none mt-10 pb-2"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border-b border-gray-400 outline-none mt-8 pb-2"
        />

        <div className="flex justify-between items-center mt-10">
          <button className="bg-red-500 text-white px-10 py-3 rounded">
            Log In
          </button>
          <a href="#" className="text-red-500">Forget Password?</a>
        </div>
      </div>
    </div>
  );
}

export default Login;
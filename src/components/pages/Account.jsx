// import { Link } from "react-router-dom";

// function Account() {
//   const input = "w-full bg-gray-100 rounded p-3 mt-2 outline-none";

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-10">
//       <div className="flex justify-between text-sm">
//         <p className="text-gray-400">
//           <Link to="/">Home</Link> / <span className="text-black">My Account</span>
//         </p>
//         <p>Welcome! <span className="text-red-500">Md Rimel</span></p>
//       </div>

//       <div className="flex flex-col md:flex-row gap-10 mt-12">
      
//         <div className="w-full md:w-52">
//           <h3 className="font-medium">Manage My Account</h3>
//           <div className="pl-8 mt-3 space-y-2 text-gray-500">
//             <p className="text-red-500">My Profile</p>
//             <p>Address Book</p>
//             <p>My Payment Options</p>
//           </div>

//           <h3 className="font-medium mt-5">My Orders</h3>
//           <div className="pl-8 mt-3 space-y-2 text-gray-500">
//             <p>My Returns</p>
//             <p>My Cancellations</p>
//           </div>

//           <Link to="/wishlist" className="block font-medium mt-5">My WishList</Link>
//         </div>

//         <div className="flex-1 shadow rounded p-6 md:p-12">
//           <h2 className="text-xl text-red-500 font-medium">Edit Your Profile</h2>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-5">
//             <label>
//               First Name
//               <input type="text" placeholder="First Name" className={input} />
//             </label>
//             <label>
//               Last Name
//               <input type="text" placeholder="Last Name" className={input} />
//             </label>
//             <label>
//               Email
//               <input type="email" placeholder="Email" className={input} />
//             </label>
//             <label>
//               Address
//               <input type="text" placeholder="Address" className={input} />
//             </label>
//           </div>

//           <p className="mt-6">Password Changes</p>
//           <input type="password" placeholder="Current Password" className={input} />
//           <input type="password" placeholder="New Password" className={input} />
//           <input type="password" placeholder="Confirm New Password" className={input} />

//           <div className="flex justify-end gap-8 mt-6">
//             <button>Cancel</button>
//             <button className="bg-red-500 text-white rounded px-10 py-3">Save Changes</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Account;








import { useState } from "react";
import { Link } from "react-router-dom";

function Account() {
  const [show, setShow] = useState(false);
  const input = "w-full bg-gray-100 rounded p-3 mt-2";

  let type = "password";
  let text = "Show Password";
  if (show) {
    type = "text";
    text = "Hide Password";
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between text-sm">
        <p className="text-gray-400">
          <Link to="/">Home</Link> / <span className="text-black">My Account</span>
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-10 mt-10">
        <div className="w-full md:w-52 space-y-3">
          <h3 className="font-medium">Manage My Account</h3>
          <p className="text-red-500 pl-8">My Profile</p>
          <p className="text-gray-500 pl-8">Address Book</p>
          <p className="text-gray-500 pl-8">My Payment Options</p>
          <h3 className="font-medium">My Orders</h3>
          <p className="text-gray-500 pl-8">My Returns</p>
          <p className="text-gray-500 pl-8">My Cancellations</p>
          <Link to="/wishlist" className="block font-medium">My WishList</Link>
        </div>

        <div className="flex-1 shadow rounded p-6 md:p-12">
          <h2 className="text-xl text-red-500">Edit Your Profile</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            <label>
              First Name
              <input type="text" placeholder="First Name" className={input} />
            </label>
            <label>
              Last Name
              <input type="text" placeholder="Last Name" className={input} />
            </label>
            <label>
              Email
              <input type="email" placeholder="Email" className={input} />
            </label>
            <label>
              Address
              <input type="text" placeholder="Address" className={input} />
            </label>
          </div>

          <p className="mt-5">Password Changes</p>
          <input type={type} placeholder="Current Password" className={input} />
          <input type={type} placeholder="New Password" className={input} />
          <input type={type} placeholder="Confirm New Password" className={input} />
          <button onClick={() => setShow(!show)} className="text-sm mt-3">{text}</button>

          <div className="flex justify-end gap-6 mt-5">
            <button>Cancel</button>
            <button className="bg-red-500 text-white rounded px-8 py-3">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;
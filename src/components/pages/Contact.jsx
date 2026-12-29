import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSend() {
    if (name === "") {
      alert("Name likhun");
    } else if (email === "") {
      alert("Email likhun");
    } else if (phone === "") {
      alert("Phone number likhun");
    } else if (message === "") {
      alert("Message likhun");
    } else {
      alert("Message sent!");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <p className="text-sm text-gray-400">
        Home / <span className="text-black">Contact</span>
      </p>

      <div className="flex flex-col md:flex-row gap-8 mt-10">
        <div className="w-full md:w-1/3 shadow rounded p-8">
          <h2 className="font-medium">📞 Call To Us</h2>
          <p className="text-sm mt-5">We are available 24/7, 7 days a week.</p>
          <p className="text-sm mt-3">Phone: +8801611112222</p>

          <hr className="my-7 border-gray-300" />

          <h2 className="font-medium">✉️ Write To Us</h2>
          <p className="text-sm mt-5">Fill out our form and we will contact you within 24 hours.</p>
          <p className="text-sm mt-3 break-all">Email: customer@exclusive.com</p>
          <p className="text-sm mt-3 break-all">Email: support@exclusive.com</p>
        </div>

        <div className="w-full md:w-2/3 shadow rounded p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <input type="text" placeholder="Your Name *" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-gray-100 rounded p-3" />
            <input type="email" placeholder="Your Email *" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-gray-100 rounded p-3" />
            <input type="tel" placeholder="Your Phone *" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-gray-100 rounded p-3" />
          </div>

          <textarea placeholder="Your Message" rows="8" value={message} onChange={(e) => setMessage(e.target.value)} className="w-full bg-gray-100 rounded p-3 mt-6"></textarea>

          <div className="flex justify-end mt-6">
            <input type="button" value="Send Message" onClick={handleSend} className="bg-red-500 text-white rounded px-8 py-3 cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;

import { Link } from "react-router-dom";
import Image from "../../Image";

import aboutMain from '../../assets/aboutMain.png'
import person1 from '../../assets/person1.png'
import person2 from '../../assets/person2.png'
import person3 from '../../assets/person3.png'
import home from '../../assets/home.png'
import money from '../../assets/money.png'
import shop from '../../assets/shop.png'
import paysa from '../../assets/paysa.png'

function About() {

  const box = "border rounded p-6 text-center flex flex-col items-center justify-center hover:bg-red-500 hover:text-white transition duration-300";

  const photo = "w-full h-80 object-contain object-bottom bg-gray-100 pt-6";

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      <p className="text-sm text-gray-400">
        <Link to="/">Home</Link> / <span className="text-black">About</span>
      </p>

      <div className="flex flex-col md:flex-row items-center gap-10 mt-8">

        <div className="w-full md:w-1/2">
          <h1 className="text-4xl font-semibold">Our Story</h1>

          <p className="mt-6">
            Launced in 2015, Exclusive is South Asia's premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. 
          </p>

          <p className="mt-4">
           Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.
          </p>
        </div>

        <div className="w-full md:w-1/2">
          <Image ImgSrc={aboutMain} className="w-full rounded" />
        </div>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">

        <div className={box}>
          <Image ImgSrc={home} className="w-20 h-20 object-contain mb-3" />
          <h2 className="text-3xl font-bold">10.5k</h2>
          <p>Sellers active on our site</p>
        </div>

        <div className={box}>
          <Image ImgSrc={money} className="w-20 h-20 object-contain mb-3" />
          <h2 className="text-3xl font-bold">33k</h2>
          <p>Monthly product sale</p>
        </div>

        <div className={box}>
          <Image ImgSrc={shop} className="w-20 h-20 object-contain mb-3" />
          <h2 className="text-3xl font-bold">45.5k</h2>
          <p>Customers active on our site</p>
        </div>

        <div className={box}>
          <Image ImgSrc={paysa} className="w-20 h-20 object-contain mb-3" />
          <h2 className="text-3xl font-bold">25k</h2>
          <p>Annual gross sale on our site</p>
        </div>

      </div>

     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">

  <div className="rounded-lg overflow-hidden p-3 hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
    <Image ImgSrc={person1} className={photo} />
    <h3 className="text-2xl mt-4">Tom Cruise</h3>
    <p>Founder & Chairman</p>
  </div>

  <div className="rounded-lg overflow-hidden p-3 hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
    <Image ImgSrc={person2} className={photo} />
    <h3 className="text-2xl mt-4">Emma Watson</h3>
    <p>Managing Director</p>
  </div>

  <div className="rounded-lg overflow-hidden p-3 hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
    <Image ImgSrc={person3} className={photo} />
    <h3 className="text-2xl mt-4">Will Smith</h3>
    <p>Product Designer</p>
  </div>

</div>

    </div>
  );
}

export default About;

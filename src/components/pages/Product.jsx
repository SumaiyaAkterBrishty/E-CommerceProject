
import Image from '../../Image'

import FillHeart from '../../assets/Fill-Heart.png'
import FillEye from '../../assets/Fill-Eye.png'

import FourStar from '../../assets/Four-Star.png'
import FiveStar from '../../assets/Five-star.png'

import card2 from '../../assets/card2.png'
import card3 from '../../assets/card3.png'
import sell3 from '../../assets/sell3.png'

const Product = () => {

  const products = [
    {
      image: card2,
      name: 'AK-900 Wired Keyboard',
      price: '$960',
      oldPrice: '$1160',
      discount: '-35%',
      rating: FourStar,
      review: '(75)'
    },
    {
      image: card3,
      name: 'IPS LCD Gaming Monitor',
      price: '$370',
      oldPrice: '$400',
      discount: '-30%',
      rating: FiveStar,
      review: '(99)'
    },
    {
      image: sell3,
      name: 'RGB liquid CPU Cooler',
      price: '$160',
      oldPrice: '$170',
      discount: '',
      rating: FourStar,
      review: '(65)'
    },
    {
      image: card2,
      name: 'AK-900 Wired Keyboard',
      price: '$960',
      oldPrice: '$1160',
      discount: '-35%',
      rating: FourStar,
      review: '(75)'
    },
    {
      image: card3,
      name: 'IPS LCD Gaming Monitor',
      price: '$370',
      oldPrice: '$400',
      discount: '-30%',
      rating: FiveStar,
      review: '(99)'
    },
    {
      image: sell3,
      name: 'RGB liquid CPU Cooler',
      price: '$160',
      oldPrice: '$170',
      discount: '',
      rating: FourStar,
      review: '(65)'
    },
    {
      image: card2,
      name: 'AK-900 Wired Keyboard',
      price: '$960',
      oldPrice: '$1160',
      discount: '-35%',
      rating: FourStar,
      review: '(75)'
    },
    {
      image: card3,
      name: 'IPS LCD Gaming Monitor',
      price: '$370',
      oldPrice: '$400',
      discount: '-30%',
      rating: FiveStar,
      review: '(99)'
    },
    {
      image: sell3,
      name: 'RGB liquid CPU Cooler',
      price: '$160',
      oldPrice: '$170',
      discount: '',
      rating: FourStar,
      review: '(65)'
    }
  ]

  return (
    <section className="max-w-[1170px] mx-auto px-5 py-10">

     
      <p className="text-sm text-gray-400 mb-10">
        Home / <span className="text-black">Shop</span>
      </p>

      <div className="flex flex-col md:flex-row gap-8">

       
        <div className="w-full md:w-[210px] shrink-0">

          <h3 className="font-semibold text-lg mb-4">
            Shop by Category
          </h3>

          <ul className="flex flex-col gap-3 text-sm mb-8">
            <li>Woman's Fashion</li>
            <li>Men's Fashion</li>
            <li>Electronics</li>
            <li>Home & Lifestyle</li>
            <li>Medicine</li>
            <li>Sports & Outdoor</li>
            <li>Baby's & Toys</li>
            <li>Groceries & Pets</li>
            <li>Health & Beauty</li>
          </ul>

          <h3 className="font-semibold text-lg mb-4">
            Shop by Color
          </h3>

          <div className="flex flex-col gap-4 text-sm">

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-black"></span>
              Color 1
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Color 2
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Color 3
            </div>

          </div>

        </div>

      
        <div className="flex-1 min-w-0">

          <div className="flex justify-end items-center gap-3 mb-5">
            <span className="text-sm">Show :</span>
            <select className="border border-gray-200 px-5 py-1 rounded">
              <option>9</option>
              <option>6</option>
              <option>12</option>
            </select>
          </div>

        
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {products.map((item, index) => (

              <div key={index}>

                <div className="bg-[#F5F5F5] h-[180px] sm:h-[190px] relative flex items-center justify-center p-5 group overflow-hidden">

                  <Image ImgSrc={item.image} />

                  {item.discount && (
                    <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-2 py-1 rounded">
                      {item.discount}
                    </span>
                  )}

                  <div className="absolute top-3 right-3 flex flex-col gap-2">

                    <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                      <Image ImgSrc={FillHeart} />
                    </button>

                    <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                      <Image ImgSrc={FillEye} />
                    </button>

                  </div>

                  <button className="absolute bottom-0 left-0 w-full bg-black text-white py-2 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    Add To Cart
                  </button>

                </div>

                <h3 className="font-medium text-sm mt-3">
                  {item.name}
                </h3>

                <div className="flex gap-3 mt-2 text-sm">
                  <p className="text-[#DB4444] font-medium">
                    {item.price}
                  </p>

                  <p className="text-gray-400 line-through">
                    {item.oldPrice}
                  </p>
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <Image ImgSrc={item.rating} />
                  <span className="text-gray-500 text-xs">
                    {item.review}
                  </span>
                </div>

              </div>

            ))}

          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-3 mt-10">

            <button className="w-9 h-9 bg-black text-white hover:bg-[#DB4444] transition-all duration-300">
              1
            </button>

            <button className="w-9 h-9 bg-black text-white hover:bg-[#DB4444] transition-all duration-300">
              2
            </button>

            <button className="w-9 h-9 bg-black text-white hover:bg-[#DB4444] transition-all duration-300">
              3
            </button>

            <button className="w-9 h-9 bg-black text-white hover:bg-[#DB4444] transition-all duration-300">
              4
            </button>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Product

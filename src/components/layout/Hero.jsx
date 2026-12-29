
import Image from '../../Image'
import hero from '../../assets/hero.png'
import Apple from '../../assets/Apple.png'

const Hero = () => {
  return (
    <section className="max-w-[1200px] mx-auto px-5 py-6 flex gap-8">

      <ul className="hidden md:flex flex-col gap-5 text-sm w-[250px] border-r">
        <li>Woman's Fashion　›</li>
        <li>Men's Fashion　›</li>
        <li>Electronics</li>
        <li>Home & Lifestyle</li>
        <li>Medicine</li>
        <li>Sports & Outdoor</li>
        <li>Health & Beauty</li>
        <li>Groceries &</li>
      </ul>

      <div className="flex-1 min-w-0 bg-black text-white flex flex-col sm:flex-row items-center justify-between px-5 md:px-12 py-8 sm:py-0 relative aspect-auto md:aspect-[892/344] gap-5">

        <div className="w-full sm:w-1/2">

          <div className="w-10 mb-3">
            <Image ImgSrc={Apple} />
          </div>

          <p className="text-sm mb-4">iPhone 14 Series</p>

          <h1 className="text-2xl md:text-4xl font-bold mb-5">
            Up to 10% <br />
            off Voucher
          </h1>

          <a href="#" className="underline">
            Shop Now →
          </a>
        </div>

        <div className="w-full sm:w-1/2">
          <Image ImgSrc={hero} />
        </div>

      </div>

    </section>
  )
}

export default Hero

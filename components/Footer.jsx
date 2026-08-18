import Image from "next/image"


const Footer = () => {
  return (
    <div className="bg-[#617a66] ">
      <div className="grid grid-cols-3 p-8 ">
        <div>
          <h3 className="text-amber-950 font-bold text-2xl">
            For questions <br /> and suggestions
          </h3>

          <p className="text-white">kelvinbenjamin142@gmail.com</p>
          <p className="text-white">+2348117117730</p>
        </div>

        <div>
          <h3 className="text-amber-950 font-bold text-2xl">
            Address
          </h3>

          <p className="text-white">
            Lorem ipsum dolor<br/> sit amet consectetur<br/> adipisicing elit.
          </p>
        </div>

        <div className="flex justify-end">
          <Image src="/images/footerdog.png" alt="footer puppy" width="80" height="80"/>
        </div>
      </div>

      <div className="grid text-center text-amber-950">
        <p>&copy; 2026 | <span className="text-white">Kelvin Ben</span>. All rights reserved</p>
      </div>
    </div>
  )
}
export default Footer
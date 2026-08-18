import Image from "next/image"
import Link from "next/link"



const Hero = () => {
  return (
    <main className="flex items-center justify-between bg-[#617a66] ">
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="font-bold text-6xl text-white">Find Your <br />New Best Friend</h1>
          <p className="mt-2 text-xl text-amber-50">Help us give these animal a forever home</p>
        </div>
        <Link className="text-white bg-amber-950 py-3  px-8 rounded-2xl inline-block" href={"/adopt"}>Adopt</Link>
      </div>
      <div className=" ">
        <Image
          src={"/images/heroimage.png"}
          alt="layingdog"
          width="800"
          height="800"
        />
      </div>
    </main>
  )
}
export default Hero
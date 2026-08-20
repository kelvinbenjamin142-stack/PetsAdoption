import Image from "next/image"
import Link from "next/link"


const Aboutus = () => {
    return (
        <main className="flex items-center justify-between bg-[#839a88]">
            <div className="mx-8 ">
                <div className="mb-4">
                    <h2 className="font-bold text-4xl text-amber-950" >Our Commitment & <br />Values</h2>
                    <p className="text-xl mt-2 text-white" >For over 40 years our passion and drive to make a difference <br/> in the lives of the homeless dogs and cats in the community<br/> area is still the motivational force of our work. </p>
                </div>
                <Link className="text-white font-bold bg-amber-950 py-3 px-4 rounded-2xl inline-block" href={"/about-us"} >About Us</Link>
            </div>

            <div>
                <Image src={"/Images/mandog.png"} alt="Man carrying a dog" width={"200"} height={"200"} /> 
            </div>
        </main>


    )
}
export default Aboutus
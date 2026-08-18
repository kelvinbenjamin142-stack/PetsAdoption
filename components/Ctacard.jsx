import Image from "next/image"


const Ctacard = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 justify-items-center p-8 bg-gray-100 ">
            <div className="relative flex items-center justify-between w-125 h-87.5 bg-[#617A66] rounded-[40px] p-8 shadow-lg mt-16 lg:mt-0">

                {/* The Dark Background Blob Shape */}
                <div
                    className="absolute right-0 top-0 bottom-0 w-[55%] bg-[#362222] rounded-r-[40px]"
                    style={{
                        clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%, 15% 50%)'
                    }}
                />


                <div className="relative  z-10 w-1/2 h-[calc(100%+70px)] -mt-22 flex items-end">
                    <Image
                        src="/images/carddog.png"
                        alt="Happy dog looking over a ledge"
                        width={"400"}
                        height={"400"}
                        // className="object-contain w-full h-full align-bottom"
                        
                    />
                </div>


                <div className="relative text-right z-10 pr-2 flex flex-col text-white">
                    <h2 className="text-4xl font-extrabold tracking-wide mb-6 leading-tight">
                        Adopt a <br/> dog
                    </h2>
                    <a
                        href="#meet-dogs"
                        className="text-lg font-medium underline underline-offset-8 hover:text-gray-200 transition-colors"
                    >
                        Meet our Dogs
                    </a>
                </div>

            </div>

            <div className="relative flex items-center justify-between w-125 h-87.5 bg-[#617A66] rounded-[40px] p-8 shadow-lg mt-16 lg:mt-0">
                <div
                   className="absolute right-0 top-0 bottom-0 w-[55%] bg-[#362222] rounded-r-[40px]"
                    style={{
                        clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%, 15% 50%)'
                    }}
                />


                <div className="relative  z-10 w-1/2 h-[calc(100%+70px)] -mt-22 flex items-end">
                    <Image
                        src="/images/cardcat.png"
                        alt="Happy cat looking over a ledge"
                        width={"400"}
                        height={"400"}
                        // className="object-contain max-h-full"
                        
                    />
                </div>


                <div className="relative text-right z-10 pr-2 flex flex-col text-white">
                    <h2 className="text-4xl font-extrabold tracking-wide mb-6 leading-tight">
                        Adopt a<br />cat
                    </h2>
                    <a
                        href="#meet-cats"
                        className="text-lg font-medium underline underline-offset-8 hover:text-gray-200 transition-colors"
                    >
                        Meet our Cats
                    </a>
                </div>
            </div>

        </div>
    )
}
export default Ctacard
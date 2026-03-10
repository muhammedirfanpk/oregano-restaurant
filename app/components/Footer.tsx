
import Image from "next/image"

export default function Footer () {
    return (
        <section className="w-full">
            <div className="flex">

                <div className="hidden md:flex bg-[#5B0F12] text-white  justify-center items-center p-10 ">

                <div className="footertext text-center space-y-4 ">

                    <p className="text-lg tracking-widest">+ 565163717271</p>

                    <p className="text-sm leading-relaxed">
                        49 Allerton Rd, Liverpool L25 <br />
                        01512451500 moorishl@yahoo.com
                    </p>

                    <h4  className="text-sm tracking-widest">
                        MON - SUNDAY : 10AM - 12PM
                    </h4>
                </div>
               </div> 

                <div className="relative w-full h-[200px] md:h-[260px]">
                    <Image
                    src="/footer.png"
                    alt="footer"
                    fill
                    className="absolute object-cover "
                    />
                </div>
            </div>
        </section>
    )
}
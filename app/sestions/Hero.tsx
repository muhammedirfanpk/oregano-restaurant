import Image from "next/image";
import { Button } from "@/components/ui/button";


export default function Hero () {
    return (
        <section className="relative h-screen  w-full">
            <Image 
            src="/hero.png"
            alt="Restaurant"
            fill
            priority
            className="w-full h-auto"/>

            <div className="absolute inset-0 bg-black/50" ></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                <h1 className=".heroheading text-[60px] md:text-[120px] font-semibold mb-10 md:text-[#6D1318]">
                    Oregano
                </h1>

               <Button className=" buttons px-12 py-3 text-sm">VIEW MENU</Button>
            </div>
        </section>
    )
}
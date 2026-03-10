import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function About() {
    return (
        <section className=" relative py-8 md:py-4 bg-[#f8f6f3]">
            <div className="max-w-7xl mx-auto px-6">
                
                <div className="md:hidden block section-line-top "></div>

                    <div className="text-center pt-5 md:hidden  ">
                        <h2 className="abouteheading text-7xl mb-4">
                            OREGANO
                        </h2>
                        <p className="text-gray-600 leading-6 px-24  mb-3">
                           More than just a restaurant, Bradshaw is a place to gather —
                           where laughter echoes across the table. More than just a
                          restaurant, Bradshaw is a place to gather where laughter
                          echoes across the table.
                        </p>
                        <Button className="buttons    px-4 py-4 tracking-widest mb-7">
                             VIEW FULL MENU
                        </Button>
                    </div>

                     <div className="section-line-vertical section-line-left "/>
                    <div className="section-line-vertical section-line-right "/>

                 <div className="flex gap-4 justify-center md:hidden relative z-10">

                         <Image
                         src="/aboutImage.png"
                         alt="Food"
                         width={200}
                         height={200}
                         className="object-cover "/>
                   
                         <Image
                         src="/aboutImage.png"
                         alt="Food"
                         width={200}
                         height={200}
                         className="object-cover "/>
                
                  </div>  

                  


                  <div className="hidden md:block section-line-top "></div>

                  <div className="hidden md:grid md:grid-cols-3 items-center pt-15 gap-10">
                  
                  <div>
                    <Image
                    src="/aboutImage.png"
                    alt="Food"
                    width={300}
                    height={350}
                    className="mx-auto"/>
                   </div> 

                    
                    <div className=" text-center ">
                        <h2 className="abouteheading  text-6xl lg-text-5xl mb-6 ">
                            OREGANO
                        </h2>

                        <p className="abouteheading  p-10">
                             More than just a restaurant, Bradshaw is a place to gather —
                           where laughter echoes across the table. More than just a
                          restaurant, Bradshaw is a place to gather where laughter
                          echoes across the table.
                        </p>
                        <Button className="bg-[#7a1c1c] text-white px-9 py-6 ">
                           VIEW FULL MENU 
                        </Button>
                    </div>
                   
                   <div>
                     <Image
                    src="/aboutImage.png"
                    alt="Food"
                    width={300}
                    height={350}
                    className="mx-auto"/>
                   </div> 

                    <div className="section-line-vertical section-line-left "/>
                    <div className="section-line-vertical section-line-right "/>

                  </div>
            </div>

        </section>
    )
}


import { Button } from '@/components/ui/button';
import { Star,MoveRight ,MoveLeft } from 'lucide-react';
import Image from "next/image";

export default function Reserve() {
  return (
    <section className=" overflow-x-hidden">
      <div className=" relative w-full   flex flex-col items-center justify-center bg-[#3C1213]">

      {/* TOP BACKGROUND TEXT */}
      <h1
        className="absolute top-0 left-1/2 -translate-x-1/2
        text-[120px] md:text-[200px] font-bold text-[#460F11] opacity-100
        pointer-events-none whitespace-nowrap"
      >
        OREGANO
      </h1>

     
      <div className="relative max-w-4xl w-full px-4 pt-20 mb-24">

       
        <div className="relative w-full grid grid-cols-2 gap-4 py-10 md:py-20">

          <Image
            src="/reserve1.png"
            width={450}
            height={450}
            alt="food"
            className="w-full h-[350px] md:h-[450px] object-cover"
          />

          <Image
            src="/reserve2.png"
            width={450}
            height={450}
            alt="food"
            className="w-full h-[350px] md:h-[450px] object-cover relative -top-12 md:-top-10"
          />


        </div>

        
        <div
          className="absolute left-1/2 top-1/2
          -translate-x-1/2 -translate-y-1/2
          bg-[#f5f3f1] px-8 py-10 text-center shadow-xl
          w-full max-w-[420px] z-20"
        >

          <h2 className="abouteheading text-4xl md:text-5xl text-[#651313]  mb-4">
            RESERVE
          </h2>

          <p className="abouteheading text-sm mb-6">
            more than just a restaurant, bradshaw is a place to gather —
            where laughter echoes across the table
          </p>

          <button className="buttons px-8 py-2 transition">
            RESERVE
          </button>

        </div>

      </div>

      
     

     
      <div className="relative w-full flex  justify-center h-[230px] md:h-[400px]">
        
         <h1
        className="abouteheading absolute bottom-0 left-1/2
        -translate-x-1/2 text-[100px] md:text-[180px]
        text-[#6D1318] opacity-70 font-semibold whitespace-nowrap"
      >
        OREGANO
      </h1>
        <Image
          src="/layout.png"
          width={700}
          height={500}
          alt="food collage"
          className="absolute z-20  w-[360px] md:w-[550px] bottom-[-160px] md:bottom-[-190px]"
        />

        
        
          <p
          className="abouteheading absolute  rotate-[-12deg] text-[#6D1318] z-40 bottom-[-15px] text-2xl -translate-x-1/2  "
         
        >
          @OREGANO
        </p>
        
        

      </div>

     </div> 

      
       <div  className="w-full py-28 flex justify-center">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 px-6">

          <div className="px-14 pt-10 text-center">
            <div className="text-[#DCB355] text-lg mb-4 tracking-widest flex  justify-center gap-1">
              <Star size={19} />
              <Star size={19}/>
              <Star size={19}/>
              <Star size={19}/>
              <Star size={19}/>

              </div>

              <p className="text-[#0F2035] font-serif leading-relaxed text-sm">
               Manna offers tasty and flavorful food that makes it worth a visit.
        The dishes are well-prepared and enjoyable, with a good balance
        of spices and fresh ingredients. However, the dining experience
        is slightly limited due to the small number of tables available,
        which can make finding a seat challenging during peak hours.
              </p>

               <p className="text-[#0F2035] font-serif mt-6 text-xs tracking-widest ">
        — SHINTO SANTHOSH —
      </p>

          </div>

            <div className="hidden md:block  px-14 pt-10   text-center">
           <div className="text-[#DCB355] text-lg mb-4 tracking-widest flex  justify-center gap-1">
              <Star size={19} />
              <Star size={19}/>
              <Star size={19}/>
              <Star size={19}/>
              <Star size={19}/>

              </div>

              <p className="text-[#0F2035] font-serif leading-relaxed text-sm">
               Manna offers tasty and flavorful food that makes it worth a visit.
        The dishes are well-prepared and enjoyable, with a good balance
        of spices and fresh ingredients. However, the dining experience
        is slightly limited due to the small number of tables available,
        which can make finding a seat challenging during peak hours.
              </p>

               <p className="text-[#0F2035] font-serif mt-6 text-xs tracking-widest ">
        — SHINTO SANTHOSH —
      </p>

          </div>

          <div className='md:hidden flex items-center justify-center gap-4'>
            <Button className='rounded-full bg-white hover:bg-red-500 text-red-900 border-2  border-red-900'>
              <MoveLeft/>
            </Button>
            <Button className='rounded-full bg-white hover:bg-red-500 text-red-900 border-2  border-red-900'>
              <MoveRight/>
            </Button>
            
          </div>
          
        </div>
      </div>

    

    </section>
  );
}
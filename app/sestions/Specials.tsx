
import Image from "next/image"
export default function Specials () {
    return (
        <section className="relative w-full py-20 min-h-screen bg-[#f8f6f3] overflow-hidden flex items-center">

               <div className="absolute  inset-0 grid grid-cols-4 pointer-events-none ">
                   <span className="w-[1px] bottom-0  left-[10%] h-full bg-gray-500"></span>
                   <span className="w-[1px] bottom-0 left-[40%] h-full bg-gray-500"></span>
                   <span className="w-[1px] bottom-0 left-[50%] h-full bg-gray-500"></span>
                   <span className="w-[1px] bottom-0 left-[60%] h-full bg-gray-500"></span>
                   <span className="w-[1px] bottom-0 left-[80%] h-full bg-gray-500"></span>
                </div> 

                 <h1 className="absolute bg-text left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                text-[120px] md:text-[220px] lg:text-[320px]
               font-bold opacity-50 whitespace-nowrap pointer-events-none z-30"
               >
                 oregano
               </h1>

           
            
                <div className="relative z-10 max-w-7xl mx-auto w-full px-6 ">

                   <div className=" grid grid-cols-1 md:grid-cols-3 items-center md:items-start   gap-10">
                     
                   <div className=" text-center md:text-left m "> 
                    <h2 className=" text-4xl md:text-5xl md-py-10 font-serif text-red-900 leading-tight">
                        OREGANO <br /> SPECIALS
                    </h2>
                   </div> 

                   <div className="flex justify-center items-center relative z-20  ">
                    <Image 
                    alt="plate"
                    src="/plate.png"
                    width={400}
                    height={500}
                     className=" drop-shadow-2xl w-[300px] md:w-[400px] lg:w-[470px]"/>
                   </div>

                  

                  <div className="abouteheading text-center    ">
                     <p className="abouteheading tracking-widest text-1xl md:text-2xl">SALMON SALAD</p>
                     <p className=" text-2xl  md:text-3xl heading mt-2">43</p>
                   </div>

                  </div> 



                  <div className="py-20 flex  justify-center">
                    <div className="max-w-7xl w-full px-6 ">
                        
                         <div className=" hidden md:grid md:grid-cols-4 items-center gap-10">
                            <div className="relative flex items-center flex-col ">
                                
                                <p className="abouteheading absolute right-1 text-xl">SALMON SALAD</p>
                            </div>
                            <Image src="/salad.png" width={220} height={250} alt="salad"/>
                            <Image src="/salad.png" width={220} height={250} alt="salad"/>

                            <div className="relative flex flex-col gap-20 text-right">
                                
                                <p  className="abouteheading absolute left-1 text-xl">SALMON SALAD</p>
                            </div>

                            <div className="relative flex flex-col gap-20">
                                <p  className="abouteheading absolute right-1 text-xl">SALMON SALAD</p>
                                
                            </div>

                            <Image src="/salad.png" width={220} height={250} alt="salad"/>
                            <Image src="/salad.png" width={220} height={250} alt="salad"/>

                            <div className="relative flex flex-col gap-20 text-right ">
                                <p  className="abouteheading absolute left-1 text-xl">SALMON SALAD</p>
                               
                            </div>
                         </div>

                         <div className="md:hidden">

                            <div className="grid grid-cols-2 gap-8 mb-8">
                               <Image src="/salad.png" width={220} height={250} alt="salad"/>
                               <Image src="/salad.png" width={220} height={250} alt="salad"/>
                               <Image src="/salad.png" width={220} height={250} alt="salad"/>
                               <Image src="/salad.png" width={220} height={250} alt="salad"/> 
                            </div>

                            <div className="grid grid-cols-2 gap-8 text-center ">
                                 <p>SALMON SALAD</p>
                                 <p>SALMON SALAD</p>
                                 <p>SALMON SALAD</p>
                                 <p>SALMON SALAD</p>
                            </div>
                         </div>

                       </div>
                     </div>   

                </div>
             
        </section>
    )
}









// import Image from "next/image";

// export default function Specials() {
//   return (
//     <section
//       className="relative w-full py-24 bg-[#f8f6f3] overflow-hidden
//       bg-[repeating-linear-gradient(to_right,transparent,transparent_220px,#e5e2dd_221px)]"
//     >

//       {/* BIG BACKGROUND TEXT */}
//       <h1
//         className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2
//         text-[120px] md:text-[220px] lg:text-[320px]
//         font-bold text-red-900 opacity-90 whitespace-nowrap
//         pointer-events-none z-0"
//       >
//         oregano
//       </h1>

//       <div className="relative z-10 max-w-7xl mx-auto px-6">

//         {/* TOP SECTION */}
//         <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-10 mb-20">

//           {/* LEFT TEXT */}
//           <div className="text-center md:text-left">
//             <h2 className="text-4xl md:text-5xl font-serif text-red-900 leading-tight">
//               OREGANO <br /> SPECIALS
//             </h2>
//           </div>

//           {/* CENTER PLATE */}
//           <div className="flex justify-center">
//             <Image
//               src="/plate.png"
//               alt="plate"
//               width={450}
//               height={450}
//               className="drop-shadow-2xl w-[300px] md:w-[420px]"
//             />
//           </div>

//           {/* RIGHT TEXT */}
//           <div className="text-center md:text-right font-serif">
//             <p className="tracking-widest text-lg md:text-xl text-red-900">
//               SALMON SALAD
//             </p>
//             <p className="text-2xl md:text-3xl mt-2 text-red-900">£43</p>
//           </div>
//         </div>

//         {/* FOOD GRID SECTION */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

//           {/* CARD 1 */}
//           <div className="text-center">
//             <Image
//               src="/food.jpg"
//               alt="food"
//               width={400}
//               height={400}
//               className="mx-auto"
//             />
//             <p className="mt-4 font-serif text-red-900 tracking-wide">
//               SALMON SALAD
//             </p>
//           </div>

//           {/* CARD 2 */}
//           <div className="text-center">
//             <Image
//               src="/food.jpg"
//               alt="food"
//               width={400}
//               height={400}
//               className="mx-auto"
//             />
//             <p className="mt-4 font-serif text-red-900 tracking-wide">
//               SALMON SALAD
//             </p>
//           </div>

//           {/* CARD 3 */}
//           <div className="text-center">
//             <Image
//               src="/food.jpg"
//               alt="food"
//               width={400}
//               height={400}
//               className="mx-auto"
//             />
//             <p className="mt-4 font-serif text-red-900 tracking-wide">
//               SALMON SALAD
//             </p>
//           </div>

//           {/* CARD 4 */}
//           <div className="text-center">
//             <Image
//               src="/food.jpg"
//               alt="food"
//               width={400}
//               height={400}
//               className="mx-auto"
//             />
//             <p className="mt-4 font-serif text-red-900 tracking-wide">
//               SALMON SALAD
//             </p>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }
"use client" ;

import Link from "next/link"
import { Menu,X } from 'lucide-react';
import { useState } from "react"
export default function Navbar  ()  {
    const [open,setOpen] = useState(false)
    return (
        <nav className="absolute top-0 left-0  w-full z-50 text-white">
            <div className="max-w-7xl mx-auto px-6  py-6 flex justify-between items-center">
                <div className="md:hidden"></div>

                <ul className=" hidden md:flex mx-auto gap-16 text-sm tracking-widest">
                    <li><Link href="/">HOME</Link></li>
                    <li><Link href="/">MENU</Link></li>
                    <li><Link href="/">PRODUCTS</Link></li>
                    <li><Link href="/">RESERVATION</Link></li>
                </ul>

                <button className="md:hidden ml-auto"
                onClick={() => setOpen(true)}>
                     <Menu size={30}/>
                </button>
            </div>
         
         {open && (
            <div className="fixed inset-0 bg-black/50 z-40"
            onClick={()=> setOpen(false)}></div>
         )}

         {/* slide menu */}
         <div 
              className={`fixed top-0 right-0 h-full w-64 bg-black/10 backdrop-blur-md text-white z-50 transform transition-transform duration-300
              ${open ? "translate-x-0 " : "translate-x-full"}`}>
            <div className="flex justify-end p-6">
                <button onClick={()=> setOpen(false)}>
                    <X size={28} />
                </button>
            </div>

            <ul className="flex flex-col items-center gap-8 mt-10  tracking-widest">
                <li><Link href="/">HOME</Link></li>
                <li><Link href="/">MENU</Link></li>
                <li><Link href="/">PRODUCTS</Link></li>
                <li><Link href="/">RESERVATION</Link></li>
            </ul>
         </div>
        
           

        
        </nav>
    )
}
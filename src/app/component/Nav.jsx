"use client"; 

import React from 'react'
import Link from "next/link";
import { usePathname } from 'next/navigation';

function Nav() {
    const pathname=usePathname()
  return (
    
    <div className='w-full h-20 bg-blue-700 flex justify-between items-center px-20 fixed top-0 ' >
        <div className='text-black font-black text-2xl'>
            Travel Guide
        </div>
        <div>
            <ul className='flex justify-center items-center gap-10' >
               <Link href={"/"} className={pathname=="/"?"text-blue-500":" "}><li>Home</li></Link> 
                <Link href={"/destination"}  className={pathname=="/destination"?"text-blue-500":" "}><li>Destination</li></Link>
              <Link href={"/contact"}  className={pathname=="/contact"?"text-blue-500":" "}>  <li>Contact</li></Link>
            </ul>
        </div>
    </div>
  )
}

export default Nav
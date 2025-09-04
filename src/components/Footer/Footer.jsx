import React from 'react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Facebook, Linkedin, X } from 'lucide-react'
import Image from 'next/image'

const Footer = () => {
  return (
   <footer className="bg-[#111927] text-gray-300 py-8 px-5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 py-12">
          <div>
            <Image  
                src="/images/logo-whi.png"
                alt="Logo"  
                width={147}                                                           
                height={48}
                className="object-contain mb-4"
            />
            <p className="mt-4 w-[85%]">
              Everything you need to plan, track, and deliver projects – with
              built-in tools for tasks, milestones, budgets, automation, and
              more.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">
              Follow Us on Social Media
            </h3>
            <div className="flex gap-4">
              <a href="#" aria-label="X">
                <Image src={"/icons/x.svg"} alt="X" width={20} height={20} className="object-contain" />
              </a>
              <a href="#" aria-label="LinkedIn">
                       <Image src={"/icons/linkedin.svg"} alt="linkedin" width={20} height={20} className="object-contain" />
              </a>
              <a href="#" aria-label="Facebook">
                    <Image src={"/icons/facebook.svg"} alt="facebook" width={20} height={20} className="object-contain" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-5">
              Stay Updated. Stay Ahead.
            </h3>
            <form className="flex flex-col gap-2">
              <Input
                placeholder="Enter your email address"
                className="bg-[#FFFFFF] border-gray-700 text-[#6C737F] rounded"
              />
            </form>
            <p className="mt-1 mx-3 w-[80%] text-xs text-white">
              We respect your inbox. No spam. Just valuable updates when it
              matters.
            </p>
          </div>
        </div>

        <div className="mt-7 text-center  text-white ">
          © 2025 PROJEYES. All rights reserved.
        </div>
      </footer>
  )
}

export default Footer
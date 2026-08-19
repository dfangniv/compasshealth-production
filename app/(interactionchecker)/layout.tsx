'use client'

import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react'

export default function InteractionCheckerLayout({
    children,
  }: {
    children: React.ReactNode
  }) {  

    useEffect(() => {
      AOS.init({
        once: true,
        disable: 'phone',
        duration: 700,
        easing: 'ease-out-cubic',
        mirror: true
      })
    })
    
    return (
      <main className="grow">
  
        {children}
  
      </main>
    )
  }
  
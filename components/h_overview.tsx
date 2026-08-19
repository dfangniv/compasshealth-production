'use client'

import { useState, useRef, useEffect } from 'react'
import { Transition } from '@headlessui/react'
import Image from 'next/image'
import AIpicture from '@/public/images/features-bg.png'
import overview from '@/public/images/overview.jpg'

export default function HomeOverview() {
  
  const [tab, setTab] = useState<number>(1)

  const tabs = useRef<HTMLDivElement>(null)

  const heightFix = () => {
    if (tabs.current && tabs.current.parentElement) tabs.current.parentElement.style.height = `${tabs.current.clientHeight}px`
  }

  useEffect(() => {
    heightFix()
  }, []) 

  return (
    <section className="relative">

      {/* Section background (needs .relative class on parent and next sibling elements) */}
      <div className="absolute inset-0 bg-gray-100 pointer-events-none mb-16" aria-hidden="true"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pt-12 md:pt-20">

          {/* Section header */}
          <div className="max-w-5xl mx-auto text-center pb-12 md:pb-2">
            <h1 className="h2 mb-4"><span className="bg-clip-text text-transparent" style={{backgroundImage: 'linear-gradient(180deg, #3694EF 0%, rgba(54, 148, 239, 0.53) 100%)'}}>The overview of DrugCompass</span></h1>            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">A subgraph demonstrating how Western Drug and Traditional Chinese Medicine (TCM) are interconnected through the Protein Protein Interactome (PPI).</p>
          </div>

          {/* Section content */}
          <div className="md:grid md:grid-cols-12 md:gap-6">
                {/* Content */}
                <div className="max-w-4xl md:max-w-none md:w-full mx-auto md:col-span-7 lg:col-span-6 md:mt-6" data-aos="fade-right" >
                    <div className="relative inline-flex">
                        <Image className="md:max-w-none mx-auto rounded-xl w-520" src={overview} width={500} alt="AI picture" />
                    </div>
                </div>

                {/* New column */}
                <div className="md:col-span-6 lg:col-span-6 md:mt-6 flex flex-col justify-center mb-10">
                    <div className="grid grid-cols-2 grid-rows-2 mt-10  h-full ">

                        <div className="row-start-1 col-start-1 ">
                            <svg width="46" height="11" viewBox="0 0 46 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g filter="url(#filter0_d_296_19)">
                            <rect x="4" width="38" height="3" fill="white"/>
                            <rect x="4" width="38" height="3" fill="url(#paint0_linear_296_19)"/>
                            </g>
                            <defs>
                            <filter id="filter0_d_296_19" x="0" y="0" width="46" height="11" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset dy="4"/>
                            <feGaussianBlur stdDeviation="2"/>
                            <feComposite in2="hardAlpha" operator="out"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_296_19"/>
                            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_296_19" result="shape"/>
                            </filter>
                            <linearGradient id="paint0_linear_296_19" x1="-0.816901" y1="-0.566667" x2="4.72527" y2="15.9299" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#AE67FA"/>
                            <stop offset="0.973958" stopColor="#F49867"/>
                            </linearGradient>
                            </defs>
                            </svg>

                            <h2 className="text-xl font-bold mb-2 text-gray-800">Large  subgraph</h2>
                        </div>

                        <div className="row-start-1 col-start-2">
                            <p className="text-gray-600">The Large subgraph demonstrates how nodes of different properties  are interconnected  through PPI network.</p>
                        </div>

                        <div className="row-start-2 col-start-1">
                            <svg width="46" height="11" viewBox="0 0 46 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g filter="url(#filter0_d_296_19)">
                            <rect x="4" width="38" height="3" fill="white"/>
                            <rect x="4" width="38" height="3" fill="url(#paint0_linear_296_19)"/>
                            </g>
                            <defs>
                            <filter id="filter0_d_296_19" x="0" y="0" width="46" height="11" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset dy="4"/>
                            <feGaussianBlur stdDeviation="2"/>
                            <feComposite in2="hardAlpha" operator="out"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_296_19"/>
                            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_296_19" result="shape"/>
                            </filter>
                            <linearGradient id="paint0_linear_296_19" x1="-0.816901" y1="-0.566667" x2="4.72527" y2="15.9299" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#AE67FA"/>
                            <stop offset="0.973958" stopColor="#F49867"/>
                            </linearGradient>
                            </defs>
                            </svg>
                            <h2 className="text-xl font-bold mb-2 text-gray-800">Abundant node information</h2>
                        </div>

                        <div className="row-start-2 col-start-2">
                            <p className="text-gray-600">Users can hover on the nodes to get detailed node information.</p>
                        </div>

                    </div>


                </div>
         </div>

        </div>
      </div>
    </section>
  )
}
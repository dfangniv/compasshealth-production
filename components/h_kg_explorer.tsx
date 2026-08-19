'use client'

import { useState, useRef, useEffect } from 'react'
import { Transition } from '@headlessui/react'
import Image from 'next/image'
import AIpicture from '@/public/images/features-bg.png'
import kgexplorer  from '@/public/images/kg_explorer.jpg'

export default function HomeKGExplorer() {
  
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
            <h1 className="h2 mb-4"><span className="bg-clip-text text-transparent" style={{backgroundImage: 'linear-gradient(180deg, #4CCAC9 0%, rgba(75, 201, 202, 0.53) 100%)'}}>Knowledge Graph Explorer</span></h1>            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">A subgraph demonstrating how Western Drug and Traditional Chinese Medicine (TCM) are interconnected through the Protein Protein Interactome (PPI).</p>
          </div>

          {/* Section content */}
          <div className="md:grid md:grid-cols-12 md:gap-6">
                {/* Content */}
                <div className="max-w-6card-gridcard-gridxl md:max-w-none md:w-full mx-auto md:col-span-7 lg:col-span-6 md:mt-6" data-aos="fade-right" >
                    <div className="relative inline-flex">
                        <Image className="md:max-w-none mx-auto rounded-xl w-520" src={kgexplorer} width={500} alt="AI picture" />
                    </div>
                </div>

                {/* New column */}
                <div className="md:col-span-6 lg:col-span-6 md:mt-6 flex flex-col justify-center mb-10">
                    <div className="grid grid-cols-2 grid-rows-2 mt-10  h-full ">

                        <div className="row-start-1 col-start-1 ">
                            <svg width="45" height="11" viewBox="0 0 45 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g filter="url(#filter0_d_38_929)">
                            <rect x="4" width="36.9459" height="2.97597" fill="white"/>
                            <rect x="4" width="36.9459" height="2.97597" fill="url(#paint0_linear_38_929)"/>
                            </g>
                            <defs>
                            <filter id="filter0_d_38_929" x="0" y="0" width="44.9459" height="10.976" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset dy="4"/>
                            <feGaussianBlur stdDeviation="2"/>
                            <feComposite in2="hardAlpha" operator="out"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_38_929"/>
                            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_38_929" result="shape"/>
                            </filter>
                            <linearGradient id="paint0_linear_38_929" x1="-0.68328" y1="-0.562128" x2="4.90285" y2="15.7345" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#39BAAE"/>
                            <stop offset="0.973958" stopColor="#81E6D9"/>
                            </linearGradient>
                            </defs>
                            </svg>
                            <h2 className="text-xl font-bold mb-2 text-gray-800">One-hop distance nodes</h2>
                        </div>

                        <div className="row-start-1 col-start-2">
                            <p className="text-gray-600">Any node within one hop distance will be shown on the knowledge graph.</p>
                        </div>

                        <div className="row-start-2 col-start-1">
                            <svg width="45" height="11" viewBox="0 0 45 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g filter="url(#filter0_d_38_929)">
                            <rect x="4" width="36.9459" height="2.97597" fill="white"/>
                            <rect x="4" width="36.9459" height="2.97597" fill="url(#paint0_linear_38_929)"/>
                            </g>
                            <defs>
                            <filter id="filter0_d_38_929" x="0" y="0" width="44.9459" height="10.976" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                            <feOffset dy="4"/>
                            <feGaussianBlur stdDeviation="2"/>
                            <feComposite in2="hardAlpha" operator="out"/>
                            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                            <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_38_929"/>
                            <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_38_929" result="shape"/>
                            </filter>
                            <linearGradient id="paint0_linear_38_929" x1="-0.68328" y1="-0.562128" x2="4.90285" y2="15.7345" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#39BAAE"/>
                            <stop offset="0.973958" stopColor="#81E6D9"/>
                            </linearGradient>
                            </defs>
                            </svg>
                            <h2 className="text-xl font-bold mb-2 text-gray-800">Interactive 3D graph</h2>
                        </div>

                        <div className="row-start-2 col-start-2">
                            <p className="text-gray-600">Freely rotate the graph and click node in interest to get more information.</p>
                        </div>

                    </div>


                </div>
         </div>

        </div>
      </div>
    </section>
  )
}
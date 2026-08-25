'use client'

import { useState } from 'react'
import { Transition } from '@headlessui/react'
import Image from 'next/image'
import interactionchecker from '@/public/images/interaction_checker.jpg'
import GCNModelPic from '@/public/images/gcn-model.jpg'
import { ZoomIn, HexagonDice } from 'iconoir-react';

export default function HomeInteractionChecker() {
  
  const [tab, setTab] = useState<number>(1)

  return (
    <section className="relative">

      {/* Section background (needs .relative class on parent and next sibling elements) */}
      <div className="absolute inset-0 bg- white pointer-events-none mb-16" aria-hidden="true"></div>

      <div className="absolute top-0 left-50 transform bottom-0 pointer-events-none -mb-32" aria-hidden="true">
        <svg width="223" height="469" viewBox="0 0 223 469" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="-11.5" cy="234.5" r="234.5" fill="url(#paint0_linear_286_2)"/>
            <defs>
            <linearGradient id="paint0_linear_286_2" x1="-246" y1="0" x2="-246" y2="469" gradientUnits="userSpaceOnUse">
            <stop stopColor="white"/>
            <stop offset="0.774017" stopColor="#EAEAEA"/>
            <stop offset="1" stopColor="#DFDFDF"/>
            </linearGradient>
            </defs>
        </svg>
      </div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-12 md:pt-20">

          {/* Section header */}
          <div className="max-w-6xl mx-auto text-center pb-8 md:pb-16">
          <h1 className="h2 mb-4"> <span className="bg-clip-text text-transparent" style={{backgroundImage: 'linear-gradient(180deg, #41AEDD 0%, rgba(65, 175, 220, 0.5) 100%)'}}>Interaction Checker</span></h1>            
          <p className="mx-auto mb-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg md:text-xl">Choose any arbitrary pair of drugs available from our datasets and visualize their interactions in the  Protein Protein Interactome (PPI).</p>
          </div>

          {/* Section content */}
          <div className="mb-20 grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:items-center lg:gap-10">

            {/* Content */}
            <div className="mx-auto w-full min-w-0 max-w-3xl lg:mt-6 lg:max-w-none" data-aos="fade-right">
              {/* Tabs buttons */}
              <div className="mb-2 lg:mb-0">
                <a
                  className={`mb-3 flex min-w-0 items-center rounded border p-4 text-base transition duration-300 ease-in-out sm:p-5 sm:text-lg ${tab !== 1 ? 'bg-white shadow-md border-gray-200 hover:shadow-lg' : 'bg-gray-200 border-transparent'}`}
                  href="#0"
                  onClick={(e) => { e.preventDefault(); setTab(1); }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-bold leading-snug tracking-tight mb-1">DDI Network Explorer</div>
                    <div className="text-gray-600">Discover and visualize interactions between Western drugs and TCM.</div>
                  </div>
                  <div className="flex justify-center items-center w-8 h-8 bg-white rounded-full shadow flex-shrink-0 ml-3">
                    <ZoomIn width={20} height={20} color="#000000" />
                  </div>
                </a>
                <a
                  className={`mb-3 flex min-w-0 items-center rounded border p-4 text-base transition duration-300 ease-in-out sm:p-5 sm:text-lg ${tab !== 2 ? 'bg-white shadow-md border-gray-200 hover:shadow-lg' : 'bg-gray-200 border-transparent'}`}
                  href="#0"
                  onClick={(e) => { e.preventDefault(); setTab(2); }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-bold leading-snug tracking-tight mb-1">Advanced DDI Prediction Platform</div>
                    <div className="text-gray-600">Predict drug interactions using our cutting-edge GCN model.</div>
                  </div>
                  <div className="flex justify-center items-center w-8 h-8 bg-white rounded-full shadow flex-shrink-0 ml-3">
                    <HexagonDice width={20} height={20} color="#000000" />
                  </div>
                </a>
              </div>
            </div>

            {/* Tabs items */}
            <div className="mx-auto mb-8 w-full min-w-0 max-w-3xl lg:order-1 lg:mb-0 lg:max-w-none" data-aos="zoom-y-out">
              <div className="relative flex min-w-0 flex-col text-center lg:text-right">
                {/* Item 1 */}
                <Transition
                  show={tab === 1}
                  appear={true}
                  className="w-full"
                  enter="transition ease-in-out duration-700 transform order-first"
                  enterFrom="opacity-0 translate-y-16"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition ease-in-out duration-300 transform absolute"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 -translate-y-16"
                >
                  <div className="relative inline-flex w-full min-w-0 flex-col">
                    <Image
                      className="mx-auto block h-auto w-full max-w-full rounded-xl object-contain"
                      src={interactionchecker}
                      sizes="(min-width: 1024px) 50vw, (min-width: 768px) 48rem, calc(100vw - 2rem)"
                      unoptimized
                      alt="Interaction Checker network preview"
                    />
                  </div>
                </Transition>
                {/* Item 2 */}
                <Transition
                  show={tab === 2}
                  appear={true}
                  className="w-full"
                  enter="transition ease-in-out duration-700 transform order-first"
                  enterFrom="opacity-0 translate-y-16"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition ease-in-out duration-300 transform absolute"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 -translate-y-16"
                >
                  <div className="relative inline-flex w-full min-w-0 flex-col">
                    <Image
                      className="mx-auto block h-auto w-full max-w-full rounded object-contain"
                      src={GCNModelPic}
                      sizes="(min-width: 1024px) 50vw, (min-width: 768px) 48rem, calc(100vw - 2rem)"
                      unoptimized
                      alt="GCN model preview"
                    />
                  </div>
                </Transition>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

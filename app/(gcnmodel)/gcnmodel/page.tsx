'use client'

import Image from 'next/image'

import GCNModelPicture from '@/public/images/gcn-model.jpg'

export default function GCNModel() {
  
    return (
      <section className="bg-gradient-to-b from-gray-100 to-white">

      {/* Illustration behind hero content */}
      <div className="fixed left-3/4 transform translate-x-1/4 -translate-y-60 bottom-80 pointer-events-none z-1" aria-hidden="true">
        <svg width="212" height="284" viewBox="0 0 212 284" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="173.842" y="191.664" width="152" height="8" transform="rotate(-111.415 173.842 191.664)" fill="url(#paint0_linear_172_221)"/>
        <rect x="36" y="251.442" width="152" height="8" transform="rotate(-25.0848 36 251.442)" fill="url(#paint1_linear_172_221)"/>
        <circle cx="33.5" cy="250.5" r="33.5" fill="url(#paint2_linear_172_221)"/>
        <circle cx="178.5" cy="189.5" r="33.5" fill="url(#paint3_linear_172_221)"/>
        <circle cx="121.147" cy="45.4919" r="33.5" transform="rotate(-62.2228 121.147 45.4919)" fill="url(#paint4_linear_172_221)"/>
        <defs>
        <linearGradient id="paint0_linear_172_221" x1="249.818" y1="189.753" x2="249.842" y2="199.664" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D9D9D9" stopOpacity="0"/>
        <stop offset="1" stopColor="#D9D9D9"/>
        </linearGradient>
        <linearGradient id="paint1_linear_172_221" x1="111.976" y1="249.531" x2="112" y2="259.442" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D9D9D9" stopOpacity="0"/>
        <stop offset="1" stopColor="#D9D9D9"/>
        </linearGradient>
        <linearGradient id="paint2_linear_172_221" x1="0" y1="217" x2="0" y2="284" gradientUnits="userSpaceOnUse">
        <stop stopColor="white"/>
        <stop offset="0.774017" stopColor="#EAEAEA"/>
        <stop offset="1" stopColor="#DFDFDF"/>
        </linearGradient>
        <linearGradient id="paint3_linear_172_221" x1="145" y1="156" x2="145" y2="223" gradientUnits="userSpaceOnUse">
        <stop stopColor="white"/>
        <stop offset="0.774017" stopColor="#EAEAEA"/>
        <stop offset="1" stopColor="#DFDFDF"/>
        </linearGradient>
        <linearGradient id="paint4_linear_172_221" x1="87.6475" y1="11.9919" x2="87.6475" y2="78.9919" gradientUnits="userSpaceOnUse">
        <stop stopColor="white"/>
        <stop offset="0.774017" stopColor="#EAEAEA"/>
        <stop offset="1" stopColor="#DFDFDF"/>
        </linearGradient>
        </defs>
        </svg>
      </div>
      <div className="fixed right-3/4 transform translate-x-1/8 -translate-y-30 bottom-80 pointer-events-none z-1" aria-hidden="true">
        <svg width="286" height="367" viewBox="0 0 286 367" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="92.5544" y="178.459" width="152" height="8" transform="rotate(46.7847 92.5544 178.459)" fill="url(#paint0_linear_172_222)"/>
        <rect x="81.0011" y="174.559" width="152" height="8" transform="rotate(-56.8176 81.0011 174.559)" fill="url(#paint1_linear_172_222)"/>
        <circle cx="78.3795" cy="175.073" r="33.5" transform="rotate(-31.7328 78.3795 175.073)" fill="url(#paint2_linear_172_222)"/>
        <circle cx="169.62" cy="46.9275" r="33.5" transform="rotate(-31.7328 169.62 46.9275)" fill="url(#paint3_linear_172_222)"/>
        <circle cx="195.765" cy="294.609" r="33.5" transform="rotate(71.8695 195.765 294.609)" fill="url(#paint4_linear_172_222)"/>
        <defs>
        <linearGradient id="paint0_linear_172_222" x1="168.531" y1="176.548" x2="168.554" y2="186.459" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D9D9D9" stopOpacity="0"/>
        <stop offset="1" stopColor="#D9D9D9"/>
        </linearGradient>
        <linearGradient id="paint1_linear_172_222" x1="156.977" y1="172.647" x2="157.001" y2="182.559" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D9D9D9" stopOpacity="0"/>
        <stop offset="1" stopColor="#D9D9D9"/>
        </linearGradient>
        <linearGradient id="paint2_linear_172_222" x1="44.8795" y1="141.573" x2="44.8795" y2="208.573" gradientUnits="userSpaceOnUse">
        <stop stopColor="white"/>
        <stop offset="0.774017" stopColor="#EAEAEA"/>
        <stop offset="1" stopColor="#DFDFDF"/>
        </linearGradient>
        <linearGradient id="paint3_linear_172_222" x1="136.12" y1="13.4275" x2="136.12" y2="80.4275" gradientUnits="userSpaceOnUse">
        <stop stopColor="white"/>
        <stop offset="0.774017" stopColor="#EAEAEA"/>
        <stop offset="1" stopColor="#DFDFDF"/>
        </linearGradient>
        <linearGradient id="paint4_linear_172_222" x1="162.265" y1="261.109" x2="162.265" y2="328.109" gradientUnits="userSpaceOnUse">
        <stop stopColor="white"/>
        <stop offset="0.774017" stopColor="#EAEAEA"/>
        <stop offset="1" stopColor="#DFDFDF"/>
        </linearGradient>
        </defs>
        </svg>
      </div>

        <div className="wide-width mx-auto px-4 sm:px-6">
          <div className="pt-32 pb-12 md:pt-40 md:pb-20">
  
            {/* Page header */}
            <div className="max-w-4xl mx-auto text-center pb-12 md:pb-5">
              <h1  data-aos="zoom-y-out" data-aos-delay="150" className="h1"><span className="bg-clip-text text-transparent" style={{backgroundImage: 'linear-gradient(180deg, #3694EF 0%, rgba(54, 148, 239, 0.53) 100%)'}}>Our GCN Model</span></h1>
            </div>

            <div className="justify-center mb-4"  data-aos="zoom-y-out" data-aos-delay="300">
            <Image className="md:w-2/3 w-full mx-auto rounded" src={GCNModelPicture} alt="GCN Model" />
            </div>

            <div className="max-w-4xl mx-auto  pb-12 md:pb-5"  data-aos="zoom-y-out" data-aos-delay="350">
              <h3 className="leading-relaxed">Based on the available DDI data of Western drugs, drug-target information, and PPI network, we applied a deep learning-based DDI prediction model to predict the DDIs between TCMs and between TCMs with Western drugs. As shown in the figure above, our model consists of two steps: first, training on the DDIs of Western drugs using a three-layer graph convolutional networks (GCN) based on the PPI network; second, transfer the trained GCN model to inference the DDIs between TCMs and between TCMs with Western drugs. For more details, please refer to the manuscript.</h3>
            </div>

           </div>
        </div>
       </section>
    )
}

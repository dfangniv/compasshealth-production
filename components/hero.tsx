"use client"

import React from 'react'
import Image from 'next/image'
import neo4jlogo from '@/public/images/Neo4j-logo_color.png'
import react_logo from '@/public/images/react_logo.png'
import { GitHub } from 'iconoir-react';


export default function Hero() {


  return (
    <section className="relative isolate">

      {/* Illustration behind hero content */}
      <div className="pointer-events-none absolute bottom-40 left-2/3 z-0 translate-x-1/2 -translate-y-60 transform opacity-60" aria-hidden="true">
        <svg width="195" height="224" viewBox="0 0 195 224" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="194.331" y="50.5514" width="213" height="85" rx="42.5" transform="rotate(125.829 194.331 50.5514)" fill="url(#paint0_linear_30_925)"/>
          <path d="M133.452 134.871C95.4677 130.774 80.6691 119.478 64.5373 85.1143" stroke="url(#paint1_linear_30_925)"/>
          <defs>
          <linearGradient id="paint0_linear_30_925" x1="298.521" y1="49.7392" x2="296.368" y2="140.715" gradientUnits="userSpaceOnUse">
          <stop offset="0.0572917" stopColor="#D9D9D9" stopOpacity="0.69"/>
          <stop offset="0.453651" stopColor="#EAEAEA" stopOpacity="0.825625"/>
          <stop offset="0.984376" stopColor="white"/>
          </linearGradient>
          <linearGradient id="paint1_linear_30_925" x1="68.9999" y1="89.5" x2="128.5" y2="137.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0F0F0"/>
          <stop offset="0.592044" stopColor="#A5A5A5" stopOpacity="0.614395"/>
          <stop offset="1" stopColor="#101010" stopOpacity="0.22"/>
          </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="pointer-events-none absolute bottom-20 right-3/4 z-0 translate-x-1/4 -translate-y-30 transform opacity-60" aria-hidden="true">
        <svg width="220" height="201" viewBox="0 0 220 201" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="53.4548" width="213" height="85" rx="42.5" transform="rotate(38.9675 53.4548 0)" fill="url(#paint0_linear_30_926)"/>
          <path d="M134.315 65.4034C128.145 103.107 116.056 117.265 80.8603 131.491" stroke="url(#paint1_linear_30_926)"/>
          <defs>
          <linearGradient id="paint0_linear_30_926" x1="159.455" y1="16" x2="159.455" y2="105.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="white"/>
          <stop offset="0.467012" stopColor="#EAEAEA" stopOpacity="0.825625"/>
          <stop offset="1" stopColor="#D9D9D9" stopOpacity="0.69"/>
          </linearGradient>
          <linearGradient id="paint1_linear_30_926" x1="128.752" y1="83.4119" x2="89.4472" y2="132.006" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0F0F0"/>
          <stop offset="0.408736" stopColor="#A5A5A5" stopOpacity="0.614395"/>
          <stop offset="1" stopColor="#101010" stopOpacity="0.22"/>
          </linearGradient>
          </defs>
        </svg>

      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">

        {/* Hero content */}
        <div className="pt-32 pb-12 md:pt-40 md:pb-20">

        <div id="alert-4" className="flex items-center p-4 mb-4 text-yellow-800 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300" role="alert">
          <svg className="flex-shrink-0 w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"/>
          </svg>
          <span className="sr-only">Info</span>
          <div className="ml-3 text-sm font-medium">
            Due to new policy in CityU, this website will only function properly using CityU VPN or CityU local network.
          </div>
        </div>

          {/* Section header */}
          <div className="text-center pb-12 md:pb-3">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tighter tracking-tighter mb-4" data-aos="zoom-y-out">Welcome to <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400">DrugCompass</span></h1>
            <div className="max-w-4xl mx-auto mb-4">
              <p className="text-xl text-gray-600 mb-2" data-aos="zoom-y-out" data-aos-delay="150">DrugCompass is a web-based visualization tool which provides a platform for the exploration of Western drugs and TCMs and the possible DDIs between them.</p>
              <div className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center" data-aos="zoom-y-out" data-aos-delay="300">
              </div>
            </div>

            {/* Buuttons */}
            <div className="mx-auto mt-5 mb-10 flex max-w-2xl flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap sm:items-center" data-aos="zoom-y-out" data-aos-delay="350">
             
            <a href="/interactionchecker" className="w-full sm:w-auto">
             <div className="flex items-center justify-center">
                <button className="btn-round w-full sm:min-w-48">Get Started</button>
              </div>
            </a>

            <a href="https://github.com/JasonJYang/DrugCompass-GCN" className="w-full sm:w-auto" target="_blank" rel="noreferrer">
              <div className="flex items-center justify-center">
                <button className="btn-round w-full sm:min-w-48">
                  <span className="flex items-center">
                    GitHub Repo
                    <GitHub width={20} height={20} color="#000000" className="ml-2 octicon"/>
                  </span>
                </button>
              </div>
            </a>

            </div>

            {/* Items */}
            <div className="mx-auto mt-10 mb-5 grid max-w-2xl grid-cols-1 items-center justify-center gap-6 sm:grid-cols-3" data-aos="zoom-y-out" data-aos-delay="350">

              {/* Item */}
              <div className="flex items-center justify-center">
              <svg width="145" height="83" viewBox="0 0 145 83" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.51705 50V32.5455H8.40341C9.72727 32.5455 10.8551 32.7983 11.7869 33.304C12.7188 33.804 13.429 34.5 13.9176 35.392C14.4119 36.2784 14.6591 37.3011 14.6591 38.4602C14.6591 39.6193 14.4091 40.642 13.9091 41.5284C13.4091 42.4148 12.6847 43.1051 11.7358 43.5994C10.7926 44.0937 9.65057 44.3409 8.30966 44.3409H3.92045V41.3835H7.71307C8.4233 41.3835 9.00852 41.2614 9.46875 41.017C9.93466 40.767 10.2813 40.4233 10.5085 39.9858C10.7415 39.5426 10.858 39.0341 10.858 38.4602C10.858 37.8807 10.7415 37.375 10.5085 36.9432C10.2813 36.5057 9.93466 36.1676 9.46875 35.929C9.00284 35.6847 8.41193 35.5625 7.69602 35.5625H5.20739V50H1.51705ZM22.6918 50.2557C21.3679 50.2557 20.223 49.9744 19.2571 49.4119C18.2969 48.8437 17.5554 48.054 17.0327 47.0426C16.5099 46.0256 16.2486 44.8466 16.2486 43.5057C16.2486 42.1534 16.5099 40.9716 17.0327 39.9602C17.5554 38.9432 18.2969 38.1534 19.2571 37.5909C20.223 37.0227 21.3679 36.7386 22.6918 36.7386C24.0156 36.7386 25.1577 37.0227 26.1179 37.5909C27.0838 38.1534 27.8281 38.9432 28.3509 39.9602C28.8736 40.9716 29.1349 42.1534 29.1349 43.5057C29.1349 44.8466 28.8736 46.0256 28.3509 47.0426C27.8281 48.054 27.0838 48.8437 26.1179 49.4119C25.1577 49.9744 24.0156 50.2557 22.6918 50.2557ZM22.7088 47.4432C23.3111 47.4432 23.8139 47.2727 24.2173 46.9318C24.6207 46.5852 24.9247 46.1136 25.1293 45.517C25.3395 44.9205 25.4446 44.2415 25.4446 43.4801C25.4446 42.7188 25.3395 42.0398 25.1293 41.4432C24.9247 40.8466 24.6207 40.375 24.2173 40.0284C23.8139 39.6818 23.3111 39.5085 22.7088 39.5085C22.1009 39.5085 21.5895 39.6818 21.1747 40.0284C20.7656 40.375 20.456 40.8466 20.2457 41.4432C20.0412 42.0398 19.9389 42.7188 19.9389 43.4801C19.9389 44.2415 20.0412 44.9205 20.2457 45.517C20.456 46.1136 20.7656 46.5852 21.1747 46.9318C21.5895 47.2727 22.1009 47.4432 22.7088 47.4432ZM33.75 50L30.1875 36.9091H33.8608L35.8892 45.7045H36.0085L38.1222 36.9091H41.7273L43.875 45.6534H43.9858L45.9801 36.9091H49.6449L46.0909 50H42.2472L39.9972 41.767H39.8352L37.5852 50H33.75ZM57.2195 50.2557C55.8729 50.2557 54.7138 49.983 53.7422 49.4375C52.7763 48.8864 52.032 48.108 51.5092 47.1023C50.9865 46.0909 50.7251 44.8949 50.7251 43.5142C50.7251 42.1676 50.9865 40.9858 51.5092 39.9688C52.032 38.9517 52.7678 38.1591 53.7166 37.5909C54.6712 37.0227 55.7905 36.7386 57.0746 36.7386C57.9382 36.7386 58.7422 36.8778 59.4865 37.1562C60.2365 37.429 60.8899 37.8409 61.4467 38.392C62.0092 38.9432 62.4467 39.6364 62.7592 40.4716C63.0717 41.3011 63.228 42.2727 63.228 43.3864V44.3835H52.174V42.1335H59.8104C59.8104 41.6108 59.6967 41.1477 59.4695 40.7443C59.2422 40.3409 58.9268 40.0256 58.5234 39.7983C58.1257 39.5653 57.6626 39.4489 57.1342 39.4489C56.5831 39.4489 56.0945 39.5767 55.6683 39.8324C55.2479 40.0824 54.9183 40.4205 54.6797 40.8466C54.4411 41.267 54.3189 41.7358 54.3132 42.2528V44.392C54.3132 45.0398 54.4325 45.5994 54.6712 46.071C54.9155 46.5426 55.2592 46.9062 55.7024 47.1619C56.1456 47.4176 56.6712 47.5455 57.2791 47.5455C57.6825 47.5455 58.0518 47.4886 58.3871 47.375C58.7223 47.2614 59.0092 47.0909 59.2479 46.8636C59.4865 46.6364 59.6683 46.358 59.7933 46.0284L63.1513 46.25C62.9808 47.0568 62.6314 47.7614 62.103 48.3636C61.5803 48.9602 60.9041 49.4261 60.0746 49.7614C59.2507 50.0909 58.299 50.2557 57.2195 50.2557ZM65.5973 50V36.9091H69.1172V39.1932H69.2536C69.4922 38.3807 69.8928 37.767 70.4553 37.3523C71.0178 36.9318 71.6655 36.7216 72.3984 36.7216C72.5803 36.7216 72.7763 36.733 72.9865 36.7557C73.1967 36.7784 73.3814 36.8097 73.5405 36.8494V40.071C73.37 40.0199 73.1342 39.9744 72.8331 39.9347C72.532 39.8949 72.2564 39.875 72.0064 39.875C71.4723 39.875 70.995 39.9915 70.5746 40.2244C70.1598 40.4517 69.8303 40.7699 69.5859 41.179C69.3473 41.5881 69.228 42.0597 69.228 42.5938V50H65.5973ZM80.7741 50.2557C79.4276 50.2557 78.2685 49.983 77.2969 49.4375C76.331 48.8864 75.5866 48.108 75.0639 47.1023C74.5412 46.0909 74.2798 44.8949 74.2798 43.5142C74.2798 42.1676 74.5412 40.9858 75.0639 39.9688C75.5866 38.9517 76.3224 38.1591 77.2713 37.5909C78.2259 37.0227 79.3452 36.7386 80.6293 36.7386C81.4929 36.7386 82.2969 36.8778 83.0412 37.1562C83.7912 37.429 84.4446 37.8409 85.0014 38.392C85.5639 38.9432 86.0014 39.6364 86.3139 40.4716C86.6264 41.3011 86.7827 42.2727 86.7827 43.3864V44.3835H75.7287V42.1335H83.3651C83.3651 41.6108 83.2514 41.1477 83.0241 40.7443C82.7969 40.3409 82.4815 40.0256 82.0781 39.7983C81.6804 39.5653 81.2173 39.4489 80.6889 39.4489C80.1378 39.4489 79.6491 39.5767 79.223 39.8324C78.8026 40.0824 78.473 40.4205 78.2344 40.8466C77.9957 41.267 77.8736 41.7358 77.8679 42.2528V44.392C77.8679 45.0398 77.9872 45.5994 78.2259 46.071C78.4702 46.5426 78.8139 46.9062 79.2571 47.1619C79.7003 47.4176 80.2259 47.5455 80.8338 47.5455C81.2372 47.5455 81.6065 47.4886 81.9418 47.375C82.277 47.2614 82.5639 47.0909 82.8026 46.8636C83.0412 46.6364 83.223 46.358 83.348 46.0284L86.706 46.25C86.5355 47.0568 86.1861 47.7614 85.6577 48.3636C85.1349 48.9602 84.4588 49.4261 83.6293 49.7614C82.8054 50.0909 81.8537 50.2557 80.7741 50.2557ZM93.9759 50.2131C92.9815 50.2131 92.081 49.9574 91.2741 49.446C90.473 48.929 89.8366 48.1705 89.3651 47.1705C88.8991 46.1648 88.6662 44.9318 88.6662 43.4716C88.6662 41.9716 88.9077 40.7244 89.3906 39.7301C89.8736 38.7301 90.5156 37.983 91.3168 37.4886C92.1236 36.9886 93.0071 36.7386 93.9673 36.7386C94.7003 36.7386 95.3111 36.8636 95.7997 37.1136C96.294 37.358 96.6918 37.6648 96.9929 38.0341C97.2997 38.3977 97.5327 38.7557 97.6918 39.108H97.8026V32.5455H101.425V50H97.8452V47.9034H97.6918C97.5213 48.267 97.2798 48.6278 96.9673 48.9858C96.6605 49.3381 96.2599 49.6307 95.7656 49.8636C95.277 50.0966 94.6804 50.2131 93.9759 50.2131ZM95.1264 47.3239C95.7116 47.3239 96.206 47.1648 96.6094 46.8466C97.0185 46.5227 97.331 46.071 97.5469 45.4915C97.7685 44.9119 97.8793 44.233 97.8793 43.4545C97.8793 42.6761 97.7713 42 97.5554 41.4261C97.3395 40.8523 97.027 40.4091 96.6179 40.0966C96.2088 39.7841 95.7116 39.6278 95.1264 39.6278C94.5298 39.6278 94.027 39.7898 93.6179 40.1136C93.2088 40.4375 92.8991 40.8864 92.6889 41.4602C92.4787 42.0341 92.3736 42.6989 92.3736 43.4545C92.3736 44.2159 92.4787 44.8892 92.6889 45.4744C92.9048 46.054 93.2145 46.5085 93.6179 46.8381C94.027 47.1619 94.5298 47.3239 95.1264 47.3239ZM110.033 50V32.5455H113.663V39.108H113.774C113.933 38.7557 114.163 38.3977 114.464 38.0341C114.771 37.6648 115.169 37.358 115.658 37.1136C116.152 36.8636 116.766 36.7386 117.499 36.7386C118.453 36.7386 119.334 36.9886 120.141 37.4886C120.947 37.983 121.592 38.7301 122.075 39.7301C122.558 40.7244 122.8 41.9716 122.8 43.4716C122.8 44.9318 122.564 46.1648 122.092 47.1705C121.626 48.1705 120.99 48.929 120.183 49.446C119.382 49.9574 118.484 50.2131 117.49 50.2131C116.786 50.2131 116.186 50.0966 115.692 49.8636C115.203 49.6307 114.803 49.3381 114.49 48.9858C114.178 48.6278 113.939 48.267 113.774 47.9034H113.612V50H110.033ZM113.587 43.4545C113.587 44.233 113.695 44.9119 113.911 45.4915C114.126 46.071 114.439 46.5227 114.848 46.8466C115.257 47.1648 115.754 47.3239 116.339 47.3239C116.93 47.3239 117.43 47.1619 117.839 46.8381C118.249 46.5085 118.558 46.054 118.768 45.4744C118.984 44.8892 119.092 44.2159 119.092 43.4545C119.092 42.6989 118.987 42.0341 118.777 41.4602C118.567 40.8864 118.257 40.4375 117.848 40.1136C117.439 39.7898 116.936 39.6278 116.339 39.6278C115.749 39.6278 115.249 39.7841 114.839 40.0966C114.436 40.4091 114.126 40.8523 113.911 41.4261C113.695 42 113.587 42.6761 113.587 43.4545ZM127.042 54.9091C126.582 54.9091 126.15 54.8722 125.746 54.7983C125.349 54.7301 125.019 54.642 124.758 54.5341L125.576 51.8239C126.002 51.9545 126.386 52.0256 126.727 52.0369C127.073 52.0483 127.371 51.9688 127.621 51.7983C127.877 51.6278 128.085 51.3381 128.244 50.929L128.457 50.375L123.761 36.9091H127.579L130.289 46.5227H130.425L133.161 36.9091H137.005L131.917 51.4148C131.673 52.1193 131.34 52.733 130.92 53.2557C130.505 53.7841 129.979 54.1903 129.343 54.4744C128.707 54.7642 127.94 54.9091 127.042 54.9091Z" fill="#666666"/>
              </svg>

              </div>

              {/* Item */}
              <div className="flex items-center justify-center">
                <Image src={react_logo} height={83} alt={"React Logo"} />
              </div>

              {/* Item */}
              <div className="flex items-center justify-center">
                <Image src={neo4jlogo}  height={90} alt={"Neo4j Logo"} />
              </div>

              </div>

          </div>

          <div className="relative z-10 mt-2 mb-8 flex justify-center" data-aos="zoom-y-out" data-aos-delay="450" >
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-600 mb-2 text-justify" data-aos="zoom-y-out" data-aos-delay="150">DrugCompass provides a network visualization of each drug to display its associated entities, such as the indicated symptoms, side effects and target proteins. In addition, DrugCompass also provides a biological network – protein-protein interaction (PPI) network to build the connections between TCMs and Western drugs. Based on the PPI network, we developed a deep learning model based on the existed DDI information on the Western drugs for the identification of DDIs between TCMs and between TCMs and Western drugs.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

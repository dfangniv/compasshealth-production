import Logo from './logo'
import { GoogleDocs, Mail ,PinAlt} from 'iconoir-react';

export default function Footer() {
  return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Top area: Blocks */}
        <div className="grid sm:grid-cols-12 gap-16 py-8 md:py-11 border-t border-gray-200">

          {/* 1st block */}
          <div className="sm:col-span-12 lg:col-span-2">
            <div className="mb-2">
              <GoogleDocs width={40} height={40} color="#000000" className="ml-2"/>
            </div>
            <div className="text-sm text-gray-600">
              <a href="/datasource" className="text-gray-600 hover:text-gray-900 hover:underline transition duration-150 ease-in-out">Data Policy</a>
            </div>
          </div>

          {/* 2nd block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-4">
            <h6 className="text-gray-800 font-medium font-bold">About us</h6>
            <ul className="text-sm">
              <li className="mb-2  my-3">
                <a className="text-gray-600"> COMPASS Health is a research group led by Prof. Zhang Qingpeng aims in precision medicine and drug discovery.</a>
              </li>
            </ul>
          </div>

          {/* 3rd block */}
          <div className="sm:col-span-6 md:col-span-3 lg:col-span-4">
            <h6 className="text-gray-800 font-medium">Resources</h6>
            <ul className="text-sm">
              <li className="mb-2 my-3">
                <span className='flex'>
                  <PinAlt width={20} height={20} color="#000000" className="mr-2"/>
                  <a  className="text-gray-600"> School of Data Science,City University of Hong Kong</a>
                </span>
              </li>
              <li className="mb-2">
                <span className='flex'>
                  <Mail width={20} height={20} color="#000000" className="mr-2"/>
                  <a  className="text-gray-600"> qpzhang@hku.hk </a>
                </span>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-6 md:col-span-3 lg:col-span-2">
            <svg width="134" height="133" viewBox="0 0 134 133" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.50006 65.0002C1 70.0002 1.50001 87.0002 12.0001 97.0002M4.50006 65.0002C3.5 91.0002 37 126.5 60 128.5M4.50006 65.0002C13.8366 63.7538 20.1833 65.718 33.5 74.0002M4.50006 65.0002C12.5 58.0002 15 44.5002 11.5 36.0002M12.5 98.0002C15 108 22.5 115.5 31.5 118.5M32.5 118.5C32.5 106 42.5 94.0002 49.5 93.5002C49.5 93.5002 53 88.0002 49 94.5002C45 101 50.5 123.5 59.5 127.5M60.5 128.5C66.5 121 87.5 117.5 95.5 124.5M49.5 95.0002C56.9585 110.755 73 122.5 94.5 125M96.5 125C108 119.5 113.5 115.5 117 105.5M92.5 70.5002C103.5 84.0002 104.5 109 97 122M94 70.0002C106.5 77.0002 115.5 87.5002 117 101.5M33.5 119.5C61 126 110 111.5 128.5 80.0002M34.5 118.5C53 118.5 85.5 96.5002 91 71.5002M35 75.5002C41.5 79.5002 48.5 87.5002 48 91.0002M11.5 33.5002C13.5 26.5002 26.5 13.5002 31 13.0002M33.5 11.5002C38 7.00016 47 3.50016 58 3.50016M35.5 13.0002C36 10.0002 50 5.50016 58 6.50016M62 2.50016C69 -0.999918 81 0.000166893 86 3.50016M62 3.50016C66.4072 0.427223 85.5 2.50016 85 5.00008M91 67.5001C88.5 56.5001 96 34.0001 112 24.0001M62 6.00008C79 5.00008 103.5 11.5001 111.5 21.0001M91.5 6.00008C101.182 10.0676 105.603 13.1766 112 20.0001M92 5.50008C99.3496 8.55508 102.39 7.97955 113.5 19.0001M117.5 23.5001C123.594 29.8807 126.223 34.4413 129 45.0001M107.5 53.5C115.71 70.7441 118.806 80.9638 118 101.5M115 101C111 88.5 114.5 60 126.5 51M108.5 53C109.5 51 122.5 46.5 126.5 48M93 66C95.0818 62.7003 96.5279 61.0071 100 58.5M63 5.00008C84 13.0002 102.5 42 102.5 45.0001" stroke="url(#paint0_radial_275_4)" strokeOpacity="0.8" strokeWidth="0.3"/>
            <path d="M57.5001 38.5C56.5001 47.5 57.3144 53.0931 60.0001 59M63.5001 37C67.0914 44.1214 68.3272 47.6611 68.0001 52.5M62.5 38C72.5 48 81.5 51.5 95 53M86 48.5C89.5504 50.4059 91.5463 51.5517 95 52M53 52.5C56.435 52.5811 58.212 52.9581 61 54.5M53 56C55.6702 57.2802 57.1875 58.1511 60.0001 60.5M72.5 61C82.6065 61.6334 88.0564 60.9502 97 56M79.5 50C79.4713 50.0446 79.4428 50.0888 79.4145 50.1328M73.5 57C76.1381 54.8928 77.3934 53.2677 79.4145 50.1328M73 56.5C75.9659 54.6672 77.3198 53.199 79.4145 50.1328M41 73.5C51 72.5 56 69.5 64.5 64.5M48 60C53.4794 68.8574 57.5331 72.9064 67 78M39.5 77.5C49.9828 82.5793 56.0992 83.6691 67.5 82M65 65C64.5 80.5 70 93 75.5 97M61.5 63C62.3615 65.8762 63.12 67.7846 68.5 75.5M65.5 65.5C73.2144 76.2514 79 83.5 80 95M78 84.5C79.7004 88.3976 80.8331 90.5146 81 95M86 98C93.5 91 103.487 74.9032 103 58" stroke="url(#paint1_radial_275_4)" strokeOpacity="0.8" strokeWidth="0.3"/>
            <path d="M13.5 34.0001C21.5 27 53 27.5002 53 31.0001M34 16.5C35.5 20.5 42 28 52.5 32M36.5 14.5C44 17.5 52.5 25 54 28.5M56 26.5C54.5905 18.1901 54.8443 14.0989 57.5 8M61 26.5C63 20.5 74 7.5 85 6M35 67C35 57 49 19.5 84.5 5.5M7.5 66C17.5 69 32.5 65.5 42 58M6.5 62.5C15.5 56 29 52 40.5 52.5M52.5 52C53.5 51 63.5 52 63 53M62.5 6.5C70 13.1807 75.5 39.5 69.5 53M61 39C61 36.5 66.5 48 66.5 52.5M65 33C69.8123 34.8354 72.544 35.7914 76.5 39.5M85 38C87 34 99.5 23 111 23M87.5 41C96.499 37.0978 117.498 37.6219 126.5 46M86 98.5C104 87.5 121 46 114.5 25.5M86 101C107.5 92.5 126.5 69.5 129 52M69.5 63.5C84 77 110.331 84.5 126.5 79.5M71 63.5C72 66 81.7253 70.3297 88.5 70.5M72 61.5C84 66 111.5 65 127 50.5M63 37.5C65.873 41.7782 67.539 43.4705 70 53M71.5 54C73.1141 51.5076 74.2252 50.2288 76.5 48M52.5 53.5C54.8929 53.3296 56.7709 53.7752 61 55.5M106.5 55.5C113 61.5 123 81.5 118.5 101.5M78.5 76C97 82 111 92.5 115 101.5M79 83C80.2161 80.9024 98.5093 102.954 96.5 121M79 84C80.1238 85.4819 100.024 103.553 113.5 104.5M85 105C92.5 109 106.5 109.5 113.5 106M81 107.5C83.2701 113.881 85.2834 117.284 92.5 122.5M77.5 107C82.634 114.43 85.9502 118.129 93.5 123M74 85.5C73.2284 104.084 70.7964 113.005 62.5 126M72 62C72.933 64.636 73.4063 66.3792 73.5 73.5M68.5 64.5C68.5863 67.014 69.3831 69.009 72 73.5M40 71.5C49.4819 69.7035 55.2734 69.1998 70.5 73.5M15.5 96.5C23.2443 92.9528 30.5 87 33 79.5M52 93.5C57.4882 93.31 61.0761 91.9452 69.5 84.5M15 98.5C30.5 102.5 51 99 70.5 85M14.5 95C30 87 56 85.5 75.5 97.5M51 90.5C55.5 81 54.5 67.5 50 59M62.5 63.5C51.5789 80.2459 49 112 58.5 126M65.5 64.5C55.5 83.5 52 112.5 59 125M51 57.5C63 71 72 106.5 62 125M6 67C19.5 80.5 45 88 68 82M14 97C32.5 92 57 63.5 59.5 38M40 76C44.5558 80.1266 47.2576 82.2495 49 90M32 115.5C31.5 99.5 40.5 75 61 61.5M48.5 90.5C49 79 53.5 68.5 61.5 62.5M65.5 64C66.3188 79.7492 67.2075 88.3205 74 100.5" stroke="url(#paint2_radial_275_4)" strokeOpacity="0.8" strokeWidth="0.3"/>
            <rect y="60" width="9" height="9" rx="4.5" fill="url(#paint3_radial_275_4)"/>
            <rect x="8" y="93" width="9" height="9" rx="4.5" fill="url(#paint4_radial_275_4)"/>
            <rect x="28" y="114" width="9" height="9" rx="4.5" fill="url(#paint5_radial_275_4)"/>
            <rect x="7" y="31" width="9" height="9" rx="4.5" fill="url(#paint6_radial_275_4)"/>
            <rect x="29" y="9" width="9" height="9" rx="4.5" fill="url(#paint7_radial_275_4)"/>
            <rect x="55" width="9" height="9" rx="4.5" fill="url(#paint8_radial_275_4)"/>
            <rect x="84" y="1" width="9" height="9" rx="4.5" fill="url(#paint9_radial_275_4)"/>
            <rect x="110" y="18" width="9" height="9" rx="4.5" fill="url(#paint10_radial_275_4)"/>
            <rect x="125" y="44" width="9" height="9" rx="4.5" fill="url(#paint11_radial_275_4)"/>
            <rect x="87" y="65" width="9" height="9" rx="4.5" fill="url(#paint12_radial_275_4)"/>
            <rect x="125" y="74" width="9" height="9" rx="4.5" fill="url(#paint13_radial_275_4)"/>
            <rect x="112" y="100" width="9" height="9" rx="4.5" fill="url(#paint14_radial_275_4)"/>
            <rect x="91" y="120" width="9" height="9" rx="4.5" fill="url(#paint15_radial_275_4)"/>
            <rect x="56" y="124" width="9" height="9" rx="4.5" fill="url(#paint16_radial_275_4)"/>
            <rect x="45" y="89" width="9" height="9" rx="4.5" fill="url(#paint17_radial_275_4)"/>
            <rect x="59" y="51" width="15" height="15" rx="7.5" fill="url(#paint18_radial_275_4)"/>
            <rect x="74" y="36" width="15" height="15" rx="7.5" fill="url(#paint19_radial_275_4)"/>
            <rect x="94" y="44" width="15" height="15" rx="7.5" fill="url(#paint20_radial_275_4)"/>
            <rect x="66" y="72" width="15" height="15" rx="7.5" fill="url(#paint21_radial_275_4)"/>
            <rect x="73" y="94" width="15" height="15" rx="7.5" fill="url(#paint22_radial_275_4)"/>
            <rect x="39" y="46" width="15" height="15" rx="7.5" fill="url(#paint23_radial_275_4)"/>
            <rect x="27" y="66" width="15" height="15" rx="7.5" fill="url(#paint24_radial_275_4)"/>
            <rect x="51" y="25" width="15" height="15" rx="7.5" fill="url(#paint25_radial_275_4)"/>
            <defs>
            <radialGradient id="paint0_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(97 16) rotate(111.024) scale(157.484 117.318)">
            <stop stopColor="#7BCDF0"/>
            <stop offset="1" stopColor="#46B1FF"/>
            </radialGradient>
            <radialGradient id="paint1_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(18.5 28.5) rotate(34.5195) scale(134.113 14.0762)">
            <stop stopColor="#FBF4E1"/>
            <stop offset="1" stopColor="#FFB23E"/>
            </radialGradient>
            <radialGradient id="paint2_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(-0.999991 25) rotate(31.4997) scale(174.165 3.86168)">
            <stop stopColor="#AAD5AA"/>
            <stop offset="0.0001" stopColor="#C1E8C1"/>
            <stop offset="1" stopColor="#97BC97"/>
            </radialGradient>
            <radialGradient id="paint3_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1.90366 67.7456) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint4_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(9.90366 100.746) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint5_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(29.9037 121.746) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint6_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(8.90366 38.7456) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint7_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(30.9037 16.7456) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint8_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(56.9037 7.74564) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint9_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(85.9037 8.74564) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint10_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(111.904 25.7456) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint11_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(126.904 51.7456) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint12_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(88.9037 72.7456) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint13_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(126.904 81.7456) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint14_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(113.904 107.746) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint15_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(92.9037 127.746) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint16_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(57.9037 131.746) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint17_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(46.9037 96.7456) rotate(-50.9808) scale(7.19473)">
            <stop stopColor="#4FD1C5"/>
            <stop offset="0.258711" stopColor="#81E6D9"/>
            <stop offset="1" stopColor="#338CF5"/>
            </radialGradient>
            <radialGradient id="paint18_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(62.1728 63.9094) rotate(-37.5851) scale(10.5082)">
            <stop stopColor="#FFE164"/>
            <stop offset="1" stopColor="#FFB13D"/>
            </radialGradient>
            <radialGradient id="paint19_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(77.1728 48.9094) rotate(-37.5851) scale(10.5082)">
            <stop stopColor="#FFE164"/>
            <stop offset="1" stopColor="#FFB13D"/>
            </radialGradient>
            <radialGradient id="paint20_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(97.1728 56.9094) rotate(-37.5851) scale(10.5082)">
            <stop stopColor="#FFE164"/>
            <stop offset="1" stopColor="#FFB13D"/>
            </radialGradient>
            <radialGradient id="paint21_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(69.1728 84.9094) rotate(-37.5851) scale(10.5082)">
            <stop stopColor="#FFE164"/>
            <stop offset="1" stopColor="#FFB13D"/>
            </radialGradient>
            <radialGradient id="paint22_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(76.1728 106.909) rotate(-37.5851) scale(10.5082)">
            <stop stopColor="#FFE164"/>
            <stop offset="1" stopColor="#FFB13D"/>
            </radialGradient>
            <radialGradient id="paint23_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(42.1728 58.9094) rotate(-37.5851) scale(10.5082)">
            <stop stopColor="#FFE164"/>
            <stop offset="1" stopColor="#FFB13D"/>
            </radialGradient>
            <radialGradient id="paint24_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(30.1728 78.9094) rotate(-37.5851) scale(10.5082)">
            <stop stopColor="#FFE164"/>
            <stop offset="1" stopColor="#FFB13D"/>
            </radialGradient>
            <radialGradient id="paint25_radial_275_4" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(54.1728 37.9094) rotate(-37.5851) scale(10.5082)">
            <stop stopColor="#FFE164"/>
            <stop offset="1" stopColor="#FFB13D"/>
            </radialGradient>
            </defs>
            </svg>
          </div>


        </div>

        {/* Bottom area */}
        <div className="md:flex md:items-center md:justify-between py-4 md:py-8 border-t border-gray-200">

          <ul className="flex mb-4 md:order-1 md:ml-4 md:mb-0">

            <li className="ml-4">
              <a  href="https://github.com/JasonJYang/DrugCompass-GCN"  target="_blank" rel="noreferrer" className="flex justify-center items-center text-gray-600 hover:text-gray-900 bg-white hover:bg-white-100 rounded-full shadow transition duration-150 ease-in-out" aria-label="Github">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8.2c-4.4 0-8 3.6-8 8 0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4V22c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.7-3.7 3.9.3.4.6.9.6 1.6v2.2c0 .2.1.5.6.4 3.2-1.1 5.5-4.1 5.5-7.6-.1-4.4-3.7-8-8.1-8z" />
                </svg>
              </a>
            </li>

          </ul>

          {/* Copyrights note */}
          <div className="text-sm text-gray-600 mr-4">&copy; 2023 Compass Health. All rights reserved.</div>

        </div>

      </div>
  )
}

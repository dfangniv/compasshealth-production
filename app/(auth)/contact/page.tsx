export const metadata = {
  generator: 'Next.js',
  title: 'Contact',
  description: 'Contact information for COMPASS Health',
  referrer: 'origin-when-cross-origin',
  keywords: ['COMPASS Health','Contact'],
  formatDetection: {
    email: true,
    address: false,
    telephone: false,
  },
}

'use-client'

import Image from 'next/image'
import QP from '@/public/images/individual/zhang_STF.jpeg'
import Jiahao from '@/public/images/individual/jiahao.jpg'
import Jiannan from '@/public/images/individual/jiannan.jpg'
import Jingting from '@/public/images/individual/jingting.jpg'
import Keyang from '@/public/images/individual/keyang.jpg'
import Weilan from '@/public/images/individual/weilanWANG.jpg'
import Xueyao from '@/public/images/individual/xueyao.jpg'
import Yutian from '@/public/images/individual/yutian.jpg'
import Zhongzhi from '@/public/images/individual/zhong_zhi.png'
import WT from '@/public/images/individual/weiting.jpg'
import Tian from '@/public/images/individual/tianlue.jpg'
import Yishun from '@/public/images/individual/yishunluo.jpg'


export default function Contact() {
  return (
    <section className="bg-gradient-to-b from-gray-100 to-white">

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="pt-32 pb-12 md:pt-30 md:pb-5">

          {/* Page header */}
          <div className="max-w-4xl mx-auto text-center pb-12 md:pb-5">
            <h1  data-aos="zoom-y-out" data-aos-delay="150" className="h1"><span className="bg-clip-text text-transparent" style={{backgroundImage: 'linear-gradient(180deg, #00FF38 0%, rgba(59, 106, 69, 0.22) 100%)'}}>Contact</span></h1>
          </div>


          <div data-aos="zoom-y-out" data-aos-delay="200">

          </div>

          <div className="max-w-4xl mx-auto text-center pb-12 md:pb-10"  data-aos="zoom-y-out" data-aos-delay="350">
            <h3 className="h3-contact mb-3" style={{color:'#000F92' }}>Dr. Zhang Qingpeng</h3>
            <h3 className="h3-contact" style={{color:'#000F92' }}>Email: qpzhang@hku.hk</h3>
          </div>

        </div>
      </div>

      <div className="contact-width mx-auto px-4 sm:px-6"  data-aos="zoom-y-out" data-aos-delay="550">

          <div className="card-grid">
            <div className="card clickable">
            <a href="https://datascience.hku.hk/people/qingpeng-zhang/"  target="_blank" rel="noreferrer" className="card-link">
              <div className="card-image">
                <Image src={QP} alt="Dr. Zhang Qingpeng"/>
              </div>
              <div className="card-content">
                <h3>Dr. Zhang Qingpeng</h3>
                <p>Research Team Leader</p>
              </div>
              </a>
            </div>

            <div className="card clickable">
            <a href="https://www.researchgate.net/profile/Zhongzhi-Xu"  target="_blank" rel="noreferrer" className="card-link">
              <div className="card-image">
                <Image src={Zhongzhi} alt="Dr. Zhongzhi XU"/>
              </div>
              <div className="card-content">
                <h3>Dr. Zhongzhi XU</h3>
                <p>Research Scientist</p>
              </div>
            </a>
            </div>

            <div className="card clickable">
            <a href="https://scholars.cityu.edu.hk/en/persons/jiannan-yang(8f6ee39d-3532-4a78-9ccb-2c4ebc9f717e).html"  target="_blank" rel="noreferrer" className="card-link">
              <div className="card-image">
                <Image src={Jiannan} alt="Jiannan Yang"/>
              </div>
              <div className="card-content">
                <h3>Dr. Jiannan Yang</h3>
                <p>Postdoctoral researcher</p>
              </div>
            </a>
            </div>

            <div className="card clickable">
            <a href="https://www.researchgate.net/profile/Erica-Weilan-Wang"  target="_blank" rel="noreferrer" className="card-link">
              <div className="card-image">
                <Image src={Weilan} alt="Weilan WANG"/>
              </div>
              <div className="card-content">
                <h3>Weilan WANG</h3>
                <p>Postdoctoral researcher</p>
              </div>
            </a>
            </div>

            <div className="card clickable">
            <a href="https://scholars.cityu.edu.hk/en/persons/lue-tian(f77a9932-2173-4f8e-80f5-51a1fe0e0b85).html"  target="_blank" rel="noreferrer" className="card-link">
              <div className="card-image">
                <Image src={Tian} alt="Lue TIAN"/>
              </div>
              <div className="card-content">
                <h3>Lue TIAN</h3>
                <p>PhD Student</p>
              </div>
            </a>
            </div>

            <div className="card">
              <div className="card-image">
                <Image src={Yishun} alt="Yishun LUO"/>
              </div>
              <div className="card-content">
                <h3>Yishun LUO</h3>
                <p>Master Student</p>
              </div>
            </div>

            <div className="card">
              <div className="card-image">
                <Image src={WT} alt="Your Image"/>
              </div>
              <div className="card-content">
                <h3>Weiting KWOK</h3>
                <p>Research Assistant</p>
              </div>
            </div>

            <div className="card">
              <div className="card-image">
                <Image src={Keyang} alt="Keyang NI"/>
              </div>
              <div className="card-content">
                <h3>Keyang NI</h3>
                <p>Research Assistant</p>
              </div>
            </div>

            <div className="card">
              <div className="card-image">
                <Image src={Yutian} alt="Yutian CHEN"/>
              </div>
              <div className="card-content">
                <h3>Yutian CHEN</h3>
                <p>Research Assistant</p>
              </div>
            </div>

            <div className="card">
              <div className="card-image">
                <Image src={Xueyao} alt="Xueyao WANG"/>
              </div>
              <div className="card-content">
                <h3>Xueyao WANG</h3>
                <p>Research Assistant</p>
              </div>
            </div>

            <div className="card">
              <div className="card-image">
                <Image src={Jingting} alt="Jingting HUANG"/>
              </div>
              <div className="card-content">
                <h3>Jingting HUANG</h3>
                <p>Research Assistant</p>
              </div>
            </div>

            <div className="card">
              <div className="card-image">
                <Image src={Jiahao} alt="Jiahao GUAN"/>
              </div>
              <div className="card-content">
                <h3>Jiahao GUAN</h3>
                <p>Research Assistant</p>
              </div>
            </div>

          </div>
      </div>
    </section>
  )
}

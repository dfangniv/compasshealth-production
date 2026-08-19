import Image from 'next/image'
import TestimonialImage from '@/public/images/testimonial.jpg'

export default function Testimonials() {
  return (
    <section className="relative" id="founder">

      {/* Illustration behind content */}
      <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 pointer-events-none -mb-32" aria-hidden="true">
        <svg width="1760" height="518" viewBox="0 0 1760 518" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="illustration-02">
              <stop stopColor="#FFF" offset="0%" />
              <stop stopColor="#EAEAEA" offset="77.402%" />
              <stop stopColor="#DFDFDF" offset="100%" />
            </linearGradient>
          </defs>
          <g transform="translate(0 -3)" fill="url(#illustration-02)" fillRule="evenodd">
            <circle cx="1630" cy="128" r="128" />
            <circle cx="178" cy="481" r="40" />
          </g>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="py-12 md:py-20">

          {/* Section header */}
          <div className="max-w-2xl mx-auto text-center pb-12 md:pb-16">
            <h2 className="h2 mb-4"><span className="bg-clip-text text-transparent" style={{backgroundImage: 'linear-gradient(90.25deg, #439CFB -7.99%, #F187FB 98.69%)'}}>Meet Our Visionary Founder:</span> Dr. Zhang Qingpeng</h2>
            <p className="text-xl text-gray-600" data-aos="zoom-y-out">The driving force behind our mission to provide reliable and accurate drug interaction check for better patient outcomes.</p>
          </div>

          {/* Testimonials */}
          <div className="max-w-3xl mx-auto" data-aos="zoom-y-out">
            <div className="relative flex items-start border-2 border-gray-200 rounded pt-5 bg-white mt-5">

              {/* Testimonial */}
              <div className="text-center px-12 py-8 pt-20 mx-4  md:mx-0">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <svg className="absolute top-0 right-0 -mt-3 -mr-8 w-16 h-16 fill-current text-blue-500" viewBox="0 0 64 64" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                    <path d="M37.89 58.338c-2.648-5.63-3.572-10.045-2.774-13.249.8-3.203 8.711-13.383 23.737-30.538l2.135.532c-6.552 10.033-10.532 17.87-11.939 23.515-.583 2.34.22 6.158 2.41 11.457l-13.57 8.283zm-26.963-6.56c-2.648-5.63-3.572-10.046-2.773-13.25.799-3.203 8.71-13.382 23.736-30.538l2.136.533c-6.552 10.032-10.532 17.87-11.94 23.515-.583 2.339.22 6.158 2.41 11.456l-13.57 8.283z" />
                  </svg>
                  <Image className="relative rounded-full" src={TestimonialImage} width={120} height={120} alt="Testimonial 01" />
                </div>
                <blockquote className="text-xl font-medium mb-4">
                  “ At our core, we believe that every patient deserves the safest and most effective care possible. That’s why we’re dedicated to providing reliable drug interaction checks for the public to manage their medications with ease and confidence “
                </blockquote>
                <cite className="block font-bold text-lg not-italic mb-1">Dr. Zhang Qingpeng</cite>
                <div className="text-gray-600">
                  <span>Founder</span> <a className="text-blue-600">@Compass Health</a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
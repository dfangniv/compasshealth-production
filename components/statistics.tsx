import WesternDrug from "./ui/westerndrug"
import Protein from "./ui/protein"
import Disease from "./ui/disease"
import UMLSSymptom from "./ui/umls_symptom"
import Herb from "./ui/herb"
import HerbIngredient from "./ui/herb_ingredient"
import HerbTarget from "./ui/herb_target"
import TCMFormula from "./ui/tcm_formula"
import TCMSyndrome from "./ui/tcm_syndrome"
import TCMSymptom from "./ui/tcm_symptom"
import CPSymptom from "./ui/cp_symptom"

export default function Stats() {
  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pb-12 md:pb-20">

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
            <div className="pt-12 md:pt-20">

              {/* Section header */}
              <div className="max-w-5xl mx-auto text-center pb-12 md:pb-2">
                <h1 className="h1 mb-4"><span className="bg-clip-text text-transparent" style={{backgroundColor:'#666666'}}>Statistics</span></h1>            
              </div>

            </div>
          </div>

          <div className="max-w-sm md:max-w-4xl mx-auto grid gap-4 grid-cols-4 md:grid-cols-2 mt-5 mb-5" data-aos="zoom-y-out" data-aos-delay="250">
              <div className="flex items-center justify-center col-span-2 md:col-auto">
                <div className="text-center">
                  <svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block">
                  <circle cx="64" cy="64" r="64" fill="url(#paint0_linear_41_930)"/>
                  <defs>
                  <linearGradient id="paint0_linear_41_930" x1="0" y1="0" x2="0" y2="128" gradientUnits="userSpaceOnUse">
                  <stop stopColor="white"/>
                  <stop offset="0.774017" stopColor="#EAEAEA"/>
                  <stop offset="1" stopColor="#DFDFDF"/>
                  </linearGradient>
                  </defs>
                  </svg>
                
                  <h1 className="h1 mb-2 mt-10"><span className="bg-clip-text text-transparent" style={{backgroundColor:'#666666'}}>176,781</span></h1>            
                  <h1 className="h1 mb-10"><span className="bg-clip-text text-transparent" style={{backgroundColor:'#666666'}}>Nodes</span></h1>            

                  <h1 className="h3-stats mt-5 mb-4">Western Drug Data</h1>    

                </div>
              </div>

              <div className="flex items-center justify-center col-span-2 md:col-auto">
                <div className="text-center">
                  
                  <svg width="212" height="128" viewBox="0 0 212 128" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block">
                  <rect x="36" y="95.4419" width="152" height="8" transform="rotate(-25.0848 36 95.4419)" fill="url(#paint0_linear_41_932)"/>
                  <circle cx="33.5" cy="94.5" r="33.5" fill="url(#paint1_linear_41_932)"/>
                  <circle cx="178.5" cy="33.5" r="33.5" fill="url(#paint2_linear_41_932)"/>
                  <defs>
                  <linearGradient id="paint0_linear_41_932" x1="111.976" y1="93.5306" x2="112" y2="103.442" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#D9D9D9" stopOpacity="0"/>
                  <stop offset="1" stopColor="#D9D9D9"/>
                  </linearGradient>
                  <linearGradient id="paint1_linear_41_932" x1="0" y1="61" x2="0" y2="128" gradientUnits="userSpaceOnUse">
                  <stop stopColor="white"/>
                  <stop offset="0.774017" stopColor="#EAEAEA"/>
                  <stop offset="1" stopColor="#DFDFDF"/>
                  </linearGradient>
                  <linearGradient id="paint2_linear_41_932" x1="145" y1="0" x2="145" y2="67" gradientUnits="userSpaceOnUse">
                  <stop stopColor="white"/>
                  <stop offset="0.774017" stopColor="#EAEAEA"/>
                  <stop offset="1" stopColor="#DFDFDF"/>
                  </linearGradient>
                  </defs>
                  </svg>

                  <h1 className="h1 mb-2 mt-10"><span className="bg-clip-text text-transparent" style={{backgroundColor:'#666666'}}>31,839,176</span></h1>            
                  <h1 className="h1 mb-10"><span className="bg-clip-text text-transparent" style={{backgroundColor:'#666666'}}>Links</span></h1>            

                  <h1 className="h3-stats mt-5 mb-4">TCM Data</h1>      
                </div>
              </div>
          </div>


          <div className="max-w-sm md:max-w-4xl mx-auto grid gap-20 grid-cols-4 md:grid-cols-2 mt-5 mb-10" data-aos="zoom-y-out" data-aos-delay="250">
              
              <div className="pl-20 flex flex-col text-center col-span-2 md:col-auto">

                  <span className="flex items-center mb-10 "> 
                    <WesternDrug/>
                    <h5 className="ml-4">Western Drug (14,594)</h5>
                  </span> 

                  <span className="flex items-center mb-10"> 
                    <Protein/>
                    <h5 className="ml-4">Protein (4,233)</h5>
                  </span> 
    
                  <span className="flex items-center mb-10"> 
                    <Disease/>
                    <h5 className="ml-4">Western Drug (42,646)</h5>
                  </span> 

                  <span className="flex items-center mb-10"> 
                    <UMLSSymptom/>
                    <h5 className="ml-4">UMLS Symptom (9,138)</h5>
                  </span> 

              </div>

              <div className="pl-20 flex flex-col  col-span-2 md:col-auto  align-items-start">

                  <span className="flex items-center mb-10"> 
                    <Herb/>
                    <h5 className="ml-4">Herb (8,787)</h5>
                  </span>

                  <span className="flex items-center mb-10"> 
                    <HerbIngredient/>
                    <h5 className="ml-4">Herb Ingredient (74,705)</h5>
                  </span> 

                  <span className="flex items-center mb-10"> 
                    <HerbTarget/>
                    <h5 className="ml-4">Herb Target [Also Protein] (21,054)</h5>
                  </span> 

                  <span className="flex items-center mb-10"> 
                    <TCMFormula/>
                    <h5 className="ml-4">TCM Formula (1,572)</h5>
                  </span> 

                  <span className="flex items-center mb-10"> 
                    <TCMSyndrome/>
                    <h5 className="ml-4">TCM Syndrome (233)</h5>
                  </span> 

                  <span className="flex items-center mb-10"> 
                    <TCMSymptom/>
                    <h5 className="ml-4">TCM Symptom (2,364)</h5>
                  </span> 

                  <span className="flex items-center mb-10"> 
                    <CPSymptom/>
                    <h5 className="ml-4">CP Symptom (2,364)</h5>
                  </span> 

              </div>
          </div>
             

        </div>
      </div>
    </section>
  )
}
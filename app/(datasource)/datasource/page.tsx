'use client'
import { SetStateAction, useState } from 'react';

export default function Schema() {
  const [activeSection, setActiveSection] = useState('section1');
  const [headingName, setheadingName] = useState('Chinese Pharmacopoeia  2020');

  function handleLinkClick(section: SetStateAction<string>) {
    setActiveSection(section);
  }

  return (
    <section className="overflow-x-clip bg-gradient-to-b from-gray-100 to-white">

      <div className="fixed top-10 left-50 transform bottom-0 pointer-events-none -mb-32" aria-hidden="true">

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

      <div className="fixed left-1/2 transform -translate-x-1/2 bottom-0 pointer-events-none -mb-32" aria-hidden="true">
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


      <div className="wide-width mx-auto px-4 sm:px-6">
        <div className="pt-32 pb-12 md:pt-40">

          {/* Page header */}
          <div className="max-w-4xl mx-auto text-center pb-12 md:pb-5">
            <h1 className="h1" data-aos="zoom-y-out"><span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(180deg, #00FF38 0%, rgba(59, 106, 69, 0.22) 100%)' }}>Data Source</span></h1>
          </div>

          <div className="flex w-full min-w-0 flex-col pt-2">
            <div className="md:pb-10">

              {/* Two-column layout */}
              <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(14rem,18rem)_minmax(0,1fr)]" data-aos="zoom-y-out" data-aos-delay="150">
                {/* Navigation bar */}
                <div className="flex h-full min-w-0 flex-col lg:border-r-2 lg:border-gray-400 lg:pr-6">

                  <h4 className="h4 mb-10 ml-4"><span className="bg-clip-text text-transparent" style={{ color: '#666666' }}>Click  any node for detail attributes</span></h4>
                  
                  <ul>
                    <li>
                      <span className="flex items-center mb-4 dsource schema-text" onClick={() => handleLinkClick('section1')}>
                        <h5 className="ml-4 cursor-pointer hover:underline">Chinese Pharmacopoeia 2020</h5>
                      </span>
                    </li>


                    <li>
                      <span className="flex items-center mb-4 dsource schema-text" onClick={() => handleLinkClick('section2')}>
                        <h5 className="ml-4 cursor-pointer hover:underline">HERB(BenCaoZuJian)</h5>
                      </span>
                    </li>


                    <li>
                      <span className="flex items-center mb-4 dsource schema-text" onClick={() => handleLinkClick('section3')}>
                        <h5 className="ml-4 cursor-pointer hover:underline">SymMap</h5>
                      </span>
                    </li>

                    <li>
                      <span className="flex items-center mb-4 dsource schema-text" onClick={() => handleLinkClick('section4')}>
                        <h5 className="ml-4 cursor-pointer hover:underline">nSIDES</h5>
                      </span>
                    </li>


                    <li>
                      <span className="flex items-center mb-4 dsource schema-text" onClick={() => handleLinkClick('section5')}>
                        <h5 className="ml-4 cursor-pointer hover:underline">DrugBank</h5>
                      </span>
                    </li>

                    <li>
                      <span className="flex items-center mb-4 dsource  schema-text" onClick={() => handleLinkClick('section6')}>
                        <h5 className="ml-4 cursor-pointer hover:underline">SIDER</h5>
                      </span>
                    </li>

                    <li>
                      <span className="flex items-center mb-4 dsource schema-text" onClick={() => handleLinkClick('section7')}>
                        <h5 className="ml-4 cursor-pointer hover:underline">DDINTER</h5>
                      </span>
                    </li>


                    <li>
                      <span className="flex items-center mb-4 dsource schema-text" onClick={() => handleLinkClick('section8')}>
                        <h5 className="ml-4 cursor-pointer hover:underline">Therapeutics  Data Commons - TDC</h5>
                      </span>
                    </li>


                    <li>
                      <span className="flex items-center mb-4 dsource schema-text" onClick={() => handleLinkClick('section9')}>
                        <h5 className="ml-4 cursor-pointer hover:underline">DrugCentral</h5>
                      </span>
                    </li>

                  </ul>


                </div>

                {/* Content section */}
                <div className="flex h-full min-w-0 flex-col">
                  <div className="data-source-content min-w-0 justify-center" data-aos="zoom-y-out" data-aos-delay="350">
                    <div className="ml-8" id="section0" style={{ display: activeSection === 'section0' ? 'block' : 'none' }}>
                    </div>
                    <div id="section1" style={{ display: activeSection === 'section1' ? 'block' : 'none' }} className='min-w-0'>
                      <h3 className='h3-data mt-4 mb-10 text-center'>Chinese Pharmacopoeia 2020</h3>
                      <p className="source-text mb-3"><b>Description:</b> Chinese Pharmacopoeia is compiled by the Pharmacopoeia Commission of the Ministry of Health of the People's Republic of China, which is an official compendium of drugs, covering standard prescription of well-known Chinese herbs and formulas. For each formula, the dosage of its constituent herbs and the indicated symptoms are also detailly recorded. For instance, Angongniuhuangwan consists of 11 different herbs and is used to treat Stroke coma, encephalitis, meningitis, toxic encephalopathy, cerebral hemorrhage and sepsis.</p>
                      <p className="source-text mb-3"><b>License:</b> Not Specified</p>
                      <p className="source-text mb-3"><b>Citation:</b> Xu X, Xu H, Shang Y, et al. Development of the general chapters of the Chinese Pharmacopoeia 2020 edition: A review. J Pharm Anal 2021;11:398–404.</p>

                    </div >
                    <div id="section2" style={{ display: activeSection === 'section2' ? 'block' : 'none' }} className='min-w-0'>
                      <h3 className='h3-data mt-4 mb-10 text-center'>HERB(BenCaoZuJian)</h3>
                      <p className="source-text mb-3"><b>Description:</b> HERB is a database of TCMs from high-throughput experiments and text-mining from references, which organizes target proteins for herb/ingredients and links between herbs/ingredients and diseases to a systematic database.</p>
                      <p className="source-text mb-3"><b>Link:</b> http://herb.ac.cn/</p>
                      <p className="source-text mb-3"><b>License:</b> Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)</p>
                      <p className="source-text"><b>Citation:</b>
                        Fang S, Dong L, Liu L, Guo J, Zhao L, Zhang J, Bu D, Liu X, Huo P, Cao W, Dong Q, Wu J, Zeng X, Wu Y, Zhao Y. HERB: a high-throughput experiment- and reference-guided database of traditional Chinese medicine. Nucleic Acids Res. 2021 Jan 8;49(D1):D1197-D1206. doi: 10.1093/nar/gkaa1063. PMID: 33264402; PMCID: PMC7779036.</p>
                    </div>
                    <div id="section3" style={{ display: activeSection === 'section3' ? 'block' : 'none' }} className='min-w-0'>
                      <h3 className='h3-data mt-4 mb-10 text-center'>SymMap</h3>
                      <p className="source-text mb-3"><b>Description:</b> SymMap is an integrative database of TCMs. Each herb in SymMap can be mapped to their corresponding chemical information, target protein, symptom, and syndrome.</p>
                      <p className="source-text mb-3"><b>Link:</b>  http://www.symmap.org/</p>
                      <p className="source-text mb-3"><b>License:</b>Creative Commons Attribution Non-Commercial License</p>
                      <p className="source-text"><b>Citation:</b>
                        Wu Y#, Zhang F#, Yang K#, Fang S, Bu D, Li H, Sun L, Hu H, Gao K, Wang W, Zhou X*, Zhao Y*, Chen J*. SymMap: an integrative database of traditional Chinese medicine enhanced by symptom mapping. Nucleic Acids Research 2018, 47(D1): D1110-D1117.</p>
                    </div>
                    <div id="section4" style={{ display: activeSection === 'section4' ? 'block' : 'none' }} className='min-w-0'>
                      <h3 className='h3-data mt-4 mb-10 text-center'>nSIDES</h3>
                      <p className="source-text mb-3"><b>Description:</b> nSIDES is a database of drug interactions and side effects extracted from the FDA structured product labels.</p>
                      <p className="source-text mb-3"><b>Link:</b>  https://nsides.io/</p>
                      <p className="source-text mb-3"><b>License:</b> MIT License</p>
                      <p className="source-text"><b>Citation:</b>
                        Makar AB, McMartin KE, Palese M, Tephly TR. Formate assay in body fluids: application in methanol poisoning. Biochem Med. 1975;13(2):117-126. doi:10.1016/0006-2944(75)90147-7</p>
                      <p>Tatonetti NP, Ye PP, Daneshjou R, Altman RB. Data-driven prediction of drug effects and interactions. Sci Transl Med. 2012;4(125):125ra31. doi:10.1126/scitranslmed.3003377</p>
                    </div>
                    <div id="section5" style={{ display: activeSection === 'section5' ? 'block' : 'none' }} className='min-w-0'>
                      <h3 className='h3-data mt-4 mb-10 text-center'>DrugBank</h3>
                      <p className="source-text mb-3"><b>Description:</b> DrugBank is a comprehensive database containing information on Western drugs and drug targets, which is mainly derived from medicine instructions and scientific literature.</p>
                      <p className="source-text mb-3"><b>Link:</b>  https://go.drugbank.com/releases/latest#full</p>
                      <p className="source-text mb-3"><b>License:</b> Creative Commons Attribution-NonCommercial 4.0 International Public License</p>
                      <p className="source-text"><b>Citation:</b>
                        Wishart DS, Feunang YD, Guo AC, Lo EJ, Marcu A, Grant JR, Sajed T, Johnson D, Li C, Sayeeda Z, Assempour N, Iynkkaran I, Liu Y, Maciejewski A, Gale N, Wilson A, Chin L, Cummings R, Le D, Pon A, Knox C, Wilson M. DrugBank 5.0: a major update to the DrugBank database for 2018. Nucleic Acids Res. 2017 Nov 8. doi: 10.1093/nar/gkx1037.</p>
                      <p>Law V, Knox C, Djoumbou Y, Jewison T, Guo AC, Liu Y, Maciejewski A, Arndt D, Wilson M, Neveu V, Tang A, Gabriel G, Ly C, Adamjee S, Dame ZT, Han B, Zhou Y, Wishart DS. DrugBank 4.0: shedding new light on drug metabolism. Nucleic Acids Res. 2014 Jan 1;42(1):D1091-7.</p>
                      <p>Knox C, Law V, Jewison T, Liu P, Ly S, Frolkis A, Pon A, Banco K, Mak C, Neveu V, Djoumbou Y, Eisner R, Guo AC, Wishart DS. DrugBank 3.0: a comprehensive resource for 'omics' research on drugs. Nucleic Acids Res. 2011 Jan;39(Database issue):D1035-41.</p>
                      <p>Wishart DS, Knox C, Guo AC, Cheng D, Shrivastava S, Tzur D, Gautam B, Hassanali M. DrugBank: a knowledgebase for drugs, drug actions and drug targets. Nucleic Acids Res. 2008 Jan;36(Database issue):D901-6.</p>
                      <p>Wishart DS, Knox C, Guo AC, Shrivastava S, Hassanali M, Stothard P, Chang Z, Woolsey J. DrugBank: a comprehensive resource for in silico drug discovery and exploration. Nucleic Acids Res. 2006 Jan 1;34(Database issue):D668-72.</p>
                    </div>
                    <div id="section6" style={{ display: activeSection === 'section6' ? 'block' : 'none' }} className='min-w-0'>
                      <h3 className='h3-data mt-4 mb-10 text-center'>SIDER</h3>
                      <p className="source-text mb-3"><b>Description:</b> SIDER is a complete database focusing on adverse drug reactions with combined data on drugs, targets, indication, and side effects.</p>
                      <p className="source-text mb-3"><b>Link:</b>  http://sideeffects.embl.de/download/</p>
                      <p className="source-text mb-3"><b>License:</b> CCreative Commons Attribution-Noncommercial-Share Alike 4.0 License</p>
                      <p className="source-text"><b>Citation:</b>
                        Kuhn M, Letunic I, Jensen LJ, Bork P. The SIDER database of drugs and side effects. Nucleic Acids Res. 2015 Oct 19. doi: 10.1093/nar/gkv1075</p>
                      <p>Kuhn M, Campillos M, Letunic I, Jensen LJ, Bork P. A side effect resource to capture phenotypic effects of drugs. Mol Syst Biol. 2010;6:343. Epub 2010 Jan 19.</p>
                    </div>
                    <div id="section7" style={{ display: activeSection === 'section7' ? 'block' : 'none' }} className='min-w-0'>
                      <h3 className='h3-data mt-4 mb-10 text-center'>DDINTER</h3>
                      <p className="source-text mb-3"><b>Description:</b> DDInter is an open-access knowledge system dedicated to the curation of DDIs, containing abundant and professional annotations like severity, description, and management and so on.</p>
                      <p className="source-text mb-3"><b>Link:</b>  http://ddinter.scbdd.com/</p>
                      <p className="source-text mb-3"><b>License:</b>Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International</p>
                      <p className="source-text"><b>Citation:</b>
                        Guoli Xiong, Zhijiang Yang, Jiacai Yi, Ningning Wang, Lei Wang, Huimin Zhu, Chengkun Wu, Aiping Lu, Xiang Chen, Shao Liu, Tingjun Hou, Dongsheng Cao, DDInter: an online drug–drug interaction database towards improving clinical decision-making and patient safety, Nucleic Acids Research, Volume 50, Issue D1, 7 January 2022, Pages D1200–D1207, https://doi.org/10.1093/nar/gkab880</p>

                    </div>
                    <div id="section8" style={{ display: activeSection === 'section8' ? 'block' : 'none' }} className='min-w-0'>
                      <h3 className='h3-data mt-4 mb-10 text-center'>Therapeutics  Data Commons - TDC</h3>
                      <p className="source-text mb-3"><b>Description:</b> TDC integrates all the resources of drugs in an open Python library, which is a unifying platform to perform machine learning across the entire range of therapeutics.</p>
                      <p className="source-text mb-3"><b>Link:</b>  https://tdcommons.ai//</p>
                      <p className="source-text mb-3"><b>License:</b> CC0 1.0 Universal (CC0 1.0) Public Domain Dedication</p>
                      <p className="source-text"><b>Citation:</b>
                        Huang, K., Fu, T., Gao, W., Zhao, Y., Roohani, Y., Leskovec, J., ... & Zitnik, M. (2021). Therapeutics data commons: Machine learning datasets and tasks for drug discovery and development. arXiv preprint arXiv:2102.09548.</p>
                    </div>
                    <div id="section9" style={{ display: activeSection === 'section9' ? 'block' : 'none' }} className='min-w-0'>
                      <h3 className='h3-data mt-4 mb-10 text-center'>DrugCentral</h3>
                      <p className="source-text mb-3"><b>Description:</b> DrugCentral is an online data compendium, which covers the structure, bioactivity, regulatory, pharmacologic actions and indications for the drugs approved by FDA and other regulatory agencies.</p>
                      <p className="source-text mb-3"><b>Link:</b>  https://drugcentral.org/download</p>
                      <p className="source-text mb-3"><b>License:</b>Creative Commons Attribution-ShareAlike 4.0 International Public License</p>
                      <p className="source-text"><b>Citation:</b>
                        Ursu O, Holmes J, Knockel J, Bologa CG, Yang JJ, Mathias SL, Nelson SJ, Oprea TI. DrugCentral: online drug compendium. Nucleic Acids Res. 2017 Jan 4;45(D1):D932-D939. doi: 10.1093/nar/gkw993. Epub 2016 Oct 26. PMID: 27789690; PMCID: PMC5210665.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-20" data-aos="zoom-y-out" data-aos-delay="350">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <button className="btn-round shrink-0">
                  <a 
                    href="https://drive.google.com/drive/folders/1jo17IVwcjpvObgqdjuEU8UGFMCek6fZF" 
                    target="_blank" 
                    rel="noopener noreferrer">
                    Download Our Data
                  </a>
                </button>
                <p className="min-w-0 [overflow-wrap:anywhere]"><b>Our License:</b> Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

'use client'

import Link from 'next/link'
import { SetStateAction, useState } from 'react';

import WesternDrug from "../../../components/ui/westerndrug"
import Protein from "../../../components/ui/protein"
import Disease from "../../../components/ui/disease"
import UMLSSymptom from "../../../components/ui/umls_symptom"
import Herb from "../../../components/ui/herb"
import HerbIngredient from "../../../components/ui/herb_ingredient"
import HerbTarget from "../../../components/ui/herb_target"
import TCMFormula from "../../../components/ui/tcm_formula"
import TCMSyndrome from "../../../components/ui/tcm_syndrome"
import TCMSymptom from "../../../components/ui/tcm_symptom"
import CPSymptom from "../../../components/ui/cp_symptom"
import SchemaGraph from '@/components/ui/schema_graph';

import CPSchema from '@/public/backgrounddata/CPSchema.json';
import DiseaseSchema from '@/public/backgrounddata/DiseaseSchema.json';
import drugSchema from '@/public/backgrounddata/drugSchema.json';
import FormulaSchema from '@/public/backgrounddata/FormulaSchema.json';
import HerbSchema from '@/public/backgrounddata/HerbSchema.json';
import IngredientSchema from '@/public/backgrounddata/IngredientSchema.json';
import ProteinSchema from '@/public/backgrounddata/ProteinSchema.json';
import SyndromeSchema from '@/public/backgrounddata/SyndromeSchema.json';
import TCMSymptomSchema from '@/public/backgrounddata/TCMSymptomSchema.json';
import UMLSSymptomSchema from '@/public/backgrounddata/UMLSSymptomSchema.json';

import { Cancel } from 'iconoir-react';

export default function Schema() {
  const [activeSection, setActiveSection] = useState('section0');
  const [headingName, setheadingName] = useState('Schema');

  function handleLinkClick(section: SetStateAction<string>,name: SetStateAction<string>) {
    setActiveSection(section);
    setheadingName(name);
  }
  
    return (
      <section className="bg-gradient-to-b from-gray-100 to-white">
        <div className="wide-width mx-auto px-4 sm:px-6">
          <div className="pt-32 pb-12 md:pt-40 md:pb-20">
  
            {/* Page header */}
            <div className="wide-width mx-auto text-center pb-12 md:pb-5">
              <h1  data-aos="zoom-y-out" data-aos-delay="150" className="h1"><span className="bg-clip-text text-transparent" style={{color:'#666666'}}>{headingName}</span></h1>
            </div>



          {/* Two-column layout */}
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(14rem,18rem)_minmax(0,1fr)]">
            {/* Navigation bar */}
            <div className="min-w-0" data-aos="zoom-y-out" data-aos-delay="250">
            <h4 className="h4 mb-4"><span className="bg-clip-text text-transparent" style={{color:'#666666'}}>Click  any node for detail attributes</span></h4>
              <ul className="grid gap-x-4 sm:grid-cols-2 lg:grid-cols-1">
                <li>

                  <span className="flex items-center schema-text " onClick={() => handleLinkClick('section1', 'Western Drug')}> 
                    <WesternDrug/>
                    <h5 className="ml-4 cursor-pointer hover:underline ">Western Drug (14,594)</h5>
                  </span> 
                </li>


                <li>

                  <span className="flex items-center schema-text"  onClick={() => handleLinkClick('section2','Protein')}> 
                    <Protein/>
                    <h5 className="ml-4 cursor-pointer hover:underline">Protein (4,233)</h5>
                  </span> 
                </li>
    

                <li>

                  <span className="flex items-center schema-text" onClick={() => handleLinkClick('section3','Disease')}> 
                    <Disease/>
                    <h5 className="ml-4 cursor-pointer hover:underline">Disease(42,646)</h5>
                  </span> 
                </li>

                <li>

                  <span className="flex items-center schema-text" onClick={() => handleLinkClick('section4','UMLS Symptom')}> 
                    <UMLSSymptom/>
                    <h5 className="ml-4 cursor-pointer hover:underline">UMLS Symptom (9,138)</h5>
                  </span> 
                </li>


                <li>

                  <span className="flex items-center schema-text" onClick={() => handleLinkClick('section5','Herb')}> 
                      <Herb/>
                      <h5 className="ml-4 cursor-pointer hover:underline">Herb (8,787)</h5>
                  </span>
                </li>

                <li>

                  <span className="flex items-center schema-text" onClick={() => handleLinkClick('section6','Herb Ingredient')}> 
                    <HerbIngredient/>
                    <h5 className="ml-4 cursor-pointer hover:underline">Herb Ingredient (74,705)</h5>
                  </span> 
                </li>

                <li>

                  <span className="flex items-center schema-text" onClick={() => handleLinkClick('section7','TCM Formula')}> 
                    <TCMFormula/>
                    <h5 className="ml-4 cursor-pointer hover:underline">TCM Formula (1,572)</h5>
                  </span> 
                </li>


                <li>

                  <span className="flex items-center schema-text" onClick={() => handleLinkClick('section8','TCM Syndrome')}> 
                    <TCMSyndrome/>
                    <h5 className="ml-4 cursor-pointer hover:underline">TCM Syndrome (233)</h5>
                  </span> 
                </li>


                <li>

                  <span className="flex items-center schema-text" onClick={() => handleLinkClick('section9','TCM Symptom')}> 
                    <TCMSymptom/>
                    <h5 className="ml-4 cursor-pointer hover:underline">TCM Symptom (2,364)</h5>
                  </span> 
                </li>


                <li>

                  <span className="flex items-center schema-text"  onClick={() => handleLinkClick('section10','CP Symptom')}> 
                    <CPSymptom/>
                    <h5 className="ml-4 cursor-pointer hover:underline">CP Symptom (2,364)</h5>
                  </span> 
                </li>


              </ul>
            </div>

            {/* Content section */}
            <div data-aos="zoom-y-out" data-aos-delay="450" className="gray-card-background relative flex min-w-0 items-center justify-center">
              <div className="w-full" id="section0" style={{ display: activeSection === 'section0' ? 'block' : 'none' }}>
                <SchemaGraph/>
              </div>
              <div id="section1" style={{ display: activeSection === 'section1' ? 'block' : 'none' }}>

                  <div className="flex items-center justify-end" >
                  <span className='flex items-center cursor-pointer' onClick={() => handleLinkClick('section0', 'Schema')}>
                    Back to Schema
                    <Cancel width={50} height={50} color="#000000" className="ml-2 octicon"/>
                  </span>
                  </div>

                  <div className="schema-table shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500 ">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                        <tr>
                          <th scope="col" className="px-6 py-3">Attribute Name</th>
                          <th scope="col" className="px-6 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {drugSchema && drugSchema.map((row, index) => {

                          return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']}>

                                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['id']}>{row['name']}</th>

                                  <td className="px-6 py-4" key={row['id'] + '_description'}>{row['description']}</td>

                                </tr>;
                        })}
                      </tbody>
                  </table>
                  </div>
              </div>
              <div id="section2" style={{ display: activeSection === 'section2' ? 'block' : 'none' }}>

                  <div  className="flex items-center justify-end" >
                  <span className='flex items-center cursor-pointer' onClick={() => handleLinkClick('section0', 'Schema')}>
                    Back to Schema
                    <Cancel width={50} height={50} color="#000000" className="ml-2 octicon"/>
                  </span>
                  </div>

                  <div className="schema-table shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500 ">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                        <tr>
                          <th scope="col" className="px-6 py-3">Attribute Name</th>
                          <th scope="col" className="px-6 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ProteinSchema && ProteinSchema.map((row, index) => {

                          return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']}>

                                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['id']}>{row['name']}</th>

                                  <td className="px-6 py-4" key={row['id'] + '_description'}>{row['description']}</td>

                                </tr>;
                        })}
                      </tbody>
                  </table>
                  </div>
              </div>
              <div id="section3" style={{ display: activeSection === 'section3' ? 'block' : 'none' }}>

                  <div  className="flex items-center justify-end" >
                  <span className='flex items-center cursor-pointer' onClick={() => handleLinkClick('section0', 'Schema')}>
                    Back to Schema
                    <Cancel width={50} height={50} color="#000000" className="ml-2 octicon"/>
                  </span>
                  </div>

                  <div className="schema-table shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500 ">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                        <tr>
                          <th scope="col" className="px-6 py-3">Attribute Name</th>
                          <th scope="col" className="px-6 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {DiseaseSchema && DiseaseSchema.map((row, index) => {

                          return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']}>

                                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['id']}>{row['name']}</th>

                                  <td className="px-6 py-4" key={row['id'] + '_description'}>{row['description']}</td>

                                </tr>;
                        })}
                      </tbody>
                  </table>
                  </div>
              </div>
              <div id="section4" style={{ display: activeSection === 'section4' ? 'block' : 'none' }}>
                
                  <div  className="flex items-center justify-end">
                  <span className='flex items-center cursor-pointer' onClick={() => handleLinkClick('section0', 'Schema')}>
                    Back to Schema
                    <Cancel width={50} height={50} color="#000000" className="ml-2 octicon"/>
                  </span>
                  </div>

                  <div className="schema-table shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500 ">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                        <tr>
                          <th scope="col" className="px-6 py-3">Attribute Name</th>
                          <th scope="col" className="px-6 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {UMLSSymptomSchema && UMLSSymptomSchema.map((row, index) => {

                          return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']}>

                                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['id']}>{row['name']}</th>

                                  <td className="px-6 py-4" key={row['id'] + '_description'}>{row['description']}</td>

                                </tr>;
                        })}
                      </tbody>
                  </table>
                  </div>
              </div>
              <div id="section5" style={{ display: activeSection === 'section5' ? 'block' : 'none' }}>

                  <div className="flex items-center justify-end">
                  <span className='flex items-center cursor-pointer' onClick={() => handleLinkClick('section0', 'Schema')}>
                    Back to Schema
                    <Cancel width={50} height={50} color="#000000" className="ml-2 octicon"/>
                  </span>
                  </div>

                  <div className="schema-table shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500 ">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                        <tr>
                          <th scope="col" className="px-6 py-3">Attribute Name</th>
                          <th scope="col" className="px-6 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {HerbSchema && HerbSchema.map((row, index) => {

                          return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']}>

                                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['id']}>{row['name']}</th>

                                  <td className="px-6 py-4" key={row['id'] + '_description'}>{row['description']}</td>

                                </tr>;
                        })}
                      </tbody>
                  </table>
                  </div>
              </div>
              <div id="section6" style={{ display: activeSection === 'section6' ? 'block' : 'none' }}>
                
                  <div className="flex items-center justify-end">
                  <span className='flex items-center cursor-pointer' onClick={() => handleLinkClick('section0', 'Schema')}>
                    Back to Schema
                    <Cancel width={50} height={50} color="#000000" className="ml-2 octicon"/>
                  </span>
                  </div>

                  <div className="schema-table shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500 ">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                        <tr>
                          <th scope="col" className="px-6 py-3">Attribute Name</th>
                          <th scope="col" className="px-6 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {IngredientSchema && IngredientSchema.map((row, index) => {

                          return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']}>

                                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['id']}>{row['name']}</th>

                                  <td className="px-6 py-4" key={row['id'] + '_description'}>{row['description']}</td>

                                </tr>;
                        })}
                      </tbody>
                  </table>
                  </div>
              </div>
              <div id="section7" style={{ display: activeSection === 'section7' ? 'block' : 'none' }}>
                
                  <div className="flex items-center justify-end">
                  <span className='flex items-center cursor-pointer' onClick={() => handleLinkClick('section0', 'Schema')}>
                    Back to Schema
                    <Cancel width={50} height={50} color="#000000" className="ml-2 octicon"/>
                  </span>
                  </div>

                  <div className="schema-table shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500 ">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                        <tr>
                          <th scope="col" className="px-6 py-3">Attribute Name</th>
                          <th scope="col" className="px-6 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {FormulaSchema && FormulaSchema.map((row, index) => {

                          return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']}>

                                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['id']}>{row['name']}</th>

                                  <td className="px-6 py-4" key={row['id'] + '_description'}>{row['description']}</td>

                                </tr>;
                        })}
                      </tbody>
                  </table>
                  </div>
              </div>
              <div id="section8" style={{ display: activeSection === 'section8' ? 'block' : 'none' }}>
                
                  <div className="flex items-center justify-end">
                  <span className='flex items-center cursor-pointer' onClick={() => handleLinkClick('section0', 'Schema')}>
                    Back to Schema
                    <Cancel width={50} height={50} color="#000000" className="ml-2 octicon"/>
                  </span>
                  </div>

                  <div className="schema-table shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500 ">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                        <tr>
                          <th scope="col" className="px-6 py-3">Attribute Name</th>
                          <th scope="col" className="px-6 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SyndromeSchema && SyndromeSchema.map((row, index) => {

                          return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']}>

                                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['id']}>{row['name']}</th>

                                  <td className="px-6 py-4" key={row['id'] + '_description'}>{row['description']}</td>

                                </tr>;
                        })}
                      </tbody>
                  </table>
                  </div>
              </div>
              <div id="section9" style={{ display: activeSection === 'section9' ? 'block' : 'none' }}>
              
                  <div className="flex items-center justify-end">
                  <span className='flex items-center cursor-pointer' onClick={() => handleLinkClick('section0', 'Schema')}>
                    Back to Schema
                    <Cancel width={50} height={50} color="#000000" className="ml-2 octicon"/>
                  </span>
                  </div>

                  <div className="schema-table shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500 ">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                        <tr>
                          <th scope="col" className="px-6 py-3">Attribute Name</th>
                          <th scope="col" className="px-6 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {TCMSymptomSchema && TCMSymptomSchema.map((row, index) => {

                          return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']}>

                                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['id']}>{row['name']}</th>

                                  <td className="px-6 py-4" key={row['id'] + '_description'}>{row['description']}</td>

                                </tr>;
                        })}
                      </tbody>
                  </table>
                  </div>
              </div>
              <div id="section10" style={{ display: activeSection === 'section10' ? 'block' : 'none' }}>
                
                  <div className="flex items-center justify-end">
                  <span className='flex items-center cursor-pointer' onClick={() => handleLinkClick('section0', 'Schema')}>
                    Back to Schema
                    <Cancel width={50} height={50} color="#000000" className="ml-2 octicon"/>
                  </span>
                  </div>

                  <div className="schema-table shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500 ">
                      <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                        <tr>
                          <th scope="col" className="px-6 py-3">Attribute Name</th>
                          <th scope="col" className="px-6 py-3">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {CPSchema && CPSchema.map((row, index) => {

                          return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']}>

                                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['id']}>{row['name']}</th>

                                  <td className="px-6 py-4" key={row['id'] + '_description'}>{row['description']}</td>

                                </tr>;
                        })}
                      </tbody>
                  </table>
                  </div>
              </div>
            </div>
          </div>


         </div>
        </div>
      </section>
    )}

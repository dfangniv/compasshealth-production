'use client'

import Link from 'next/link'
import dynamic from "next/dynamic";
import React, { useState, useEffect, useRef, useCallback, Fragment } from "react";
import Node_Search from "./NodeSearch";
import ShowAllDDINodeProperties from "./ShowDDINodeProp"
//import All_Records_Table from "./All_Records_Table"
//import Connected_Table_view from './Connected_Table';
import Top_10_Distance_Table_View from './Top_10_Distance_Table'
//import ForceGraph3D from 'react-force-graph-3d';
import * as THREE from 'three';
import SmallNodeList from "../../../components/ui/small_node_list"
import SpriteText from "three-spritetext";
import useElementSize from '../../../components/utils/use-element-size';


const ForceGraph3D = dynamic(() => import('react-force-graph-3d'), { ssr: false });


export default function TCMRecommendation() {
    const [forceGraphLoaded, setForceGraphLoaded] = useState(false);
    const [searchword, setSearchWord] = useState("eg: ZI SHI YING, 恶心呕吐");
    const [noresult, setResultflag] = useState(false);
    const [results, setResult]=useState([]);
    const [gData,setData]=useState({});
    const [nodeData,setnodeData]=useState({});
    const [id,setid]=useState();
    const [shown_index, setShown_index] = useState(-1);
    const [row, setRow] = useState();


    const [graphContainerRef, graphSize] = useElementSize();

    const options = [
        {
          name: 'Enable body scrolling',
          scroll: true,
          backdrop: false,
        },
      ];

    
    const fetchAllRecords = async()=> {
    const response = await fetch(`/api/tcm-recommendation/search?q=${encodeURIComponent(searchword)}`);

    if (!response.ok) {
      throw new Error("TCM recommendation search failed");
    }

    const data = await response.json();
    return data.results;
    }
    
    useEffect(() => {
      setResultflag(false)
      setResult([])
        if (searchword !== "eg: ZI SHI YING, 恶心呕吐") {
        fetchAllRecords().then((data)=>{
            let filtered_data=data.filter(item => {
              return Object.keys(item).some(key => key.startsWith('Top_10'))})
              setResult(filtered_data)
              if(filtered_data.length == 0){
                setResultflag(true)
              }
        }).catch((error)=>{
            console.error("TCM recommendation search failed:", error)
            setResultflag(true)
        })
        }

    }, [searchword]);

    const updateSelected = (item) => {        
        let index=results.indexOf(item)
        setShown_index(index);
    }


    useEffect(() => {
      if (Object.keys(gData).length > 0) console.log(gData);
    }, [gData]);

  
    function omit(obj, ...props) {
      const result = { ...obj };
      props.forEach(function (prop) {
        delete result[prop];
      });
      return result;
    }
  
    const handleClick= useCallback(node => {
      const origionalnode=omit(node,'__threeObj','x','y','z','vx','vy','vz','index','color','Top_10_Herb','Top_10_Herb_id','Top_10_Symptom_id','Top_10_Distance','Top_50_Distance')
      setnodeData(origionalnode)
      //console.log(node)
      }, [])

    function getindex(label){
      switch(label){
        case 'Herb':
          return 0
        case 'Herb_ingredient': 
          return 1
        case 'Disease': 
          return 2
        case 'Formula': 
          return 3
        case 'Symptom': 
          return 4
        case 'TCM_symptom': 
          return 5
        case 'Syndrome': 
          return 6
        case 'protein':
          return 7
        case 'symptom':
          return 8
        case 'drug':
          return 9
      }
    }
  
    const nodecolors=[
      {
        color: '#cdaa7d',
        transparent: true,
        opacity: 0.75,
        showName:"Herb_pinyin_name",
      },
      {
        color: '#2C2C2C',
        transparent: true,
        opacity: 0.75,
        showName:"Ingredient_name",
      },
      {
        color: '#c21c38',
        transparent: true,
        opacity: 0.75,
        showName:"Disease_name",
      },
      {
        color: '#99ff99',
        transparent: true,
        opacity: 0.75,
        showName:"拼音",
      },
      {
        color: '#ffb38a',
        transparent: true,
        opacity: 0.75,
        showName:"Symptom_name",
      },
      {
        color: '#74b5e6',
        transparent: true,
        opacity: 0.75,
        showName:"Symptom_pinYin",
      },
      {
        color: '#1983c9',
        transparent: true,
        opacity: 0.75,
        showName:"Syndrome_PinYin",
      },
      {
        color: '#fff13a',
        transparent: true,
        opacity: 0.75,
        showName:"Gene_Name",
      },
      {
        color: '#76fffb',
        transparent: true,
        opacity: 0.75,
        showName:"Node_id",
      },
      {
        color: '#e54ed0',
        transparent: true,
        opacity: 0.75,
        showName:"Name",
      },
    
    ]

    function runExample(index){
      switch (index) {
          case 1:
              setSearchWord('ZI SHI YING')
              setShown_index(0)
              break;
      
          case 2:
              setSearchWord('恶心呕吐')
              setShown_index(0)
              break;
              
      }
  }
  
        
    return(
        <section className="relative">
        <div className="feature-workspace gap-1">
            <div className="feature-search-panel h-full">
                <div className="row-1 kg-search-result-container mt-3 xl:h-1/2">

                    <form>
                        <div className="flex flex-wrap -mx-3 mb-4">
                        <div className="w-full px-8 pt-4">
                            <input id="drugname" type="text" className="form-input w-full text-gray-800" placeholder={searchword}  onChange={(e) => setSearchWord(e.currentTarget.value)}/>
                        </div>
                        </div>
                    </form>

                    
                {noresult &&(
                    <div className="flex p-4 mx-4 mb-4 text-sm text-yellow-800 border border-yellow-300 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300 dark:border-yellow-800" role="alert">
                    <svg aria-hidden="true" className="flex-shrink-0 inline w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
                    <span className="sr-only">Info</span>
                    <div>
                        <span className="font-medium">Sorry !</span> No results found.
                    </div>
                    </div>
                )}


                {results.length > 0 && (
                <Node_Search tbodyData={results} updateSelected={updateSelected}/>
                )}

                </div>  

                <div className="feature-search-examples row-2 xl:h-1/2" data-aos="zoom-y-out" data-aos-delay="350">
                    <div className="blue-example-card clickable mx-4 my-3" onClick={ ()=>runExample(1)}>
                        <div className="blue-example-card-content">
                            <h3 className='mb-2'>Example: ZI SHI YING</h3>
                            <p>Example of Herb</p>
                        </div>
                    </div>
                    <div className="blue-example-card clickable mx-4 my-3" onClick={ ()=>runExample(2)}>
                        <div className="blue-example-card-content">
                            <h3 className='mb-2'>Example: 恶心呕吐</h3>
                            <p>Example of Symptom</p>
                        </div>
                    </div>
                </div> 

            </div>

            <div className="feature-main-panel tcm-main-panel h-full">

            <div ref={graphContainerRef} className="graph-container tcm-graph-container">


            {/*instruction*/}
            {searchword==="eg: ZI SHI YING, 恶心呕吐" &&(
                <div className='feature-instructions' data-aos="zoom-y-out" data-aos-delay="150">
                    <h1 className='h1 text-gray-300 justify-center flex'>Instructions</h1>
                    <br />
                    <h2 className='h4 text-gray-400 justify-center flex'>You may search drugs from the left hand side </h2>
                    <br />
                    <h2 className='h4 text-gray-400 justify-center flex'>Simply type without pressing Enter and results will show up </h2>
                    <br />
                    <h2 className='h4 text-gray-400 justify-center flex'>You may also click the example buttons on the left </h2>
                    <br />
                    <h2 className='h4 text-gray-400 justify-center flex'>Click any intersted result and Top 10 Distance will show below</h2>
                    <br />
                    <h2 className='h4 text-gray-400 justify-center flex'>Click any rows to view the knowledge graph</h2>
                </div>
            )}

                  {!noresult && (Object.keys(gData).length > 0) && graphSize.width > 0 && graphSize.height > 0 &&(
                    <Fragment>

                    <ForceGraph3D 
                        className="kg-graph"
                        height={graphSize.height}
                        width={graphSize.width}
                        graphData={gData}
                        linkColor={link => nodecolors[getindex(link.tlabel)]['color']}
                        linkWidth={1.2}
                        onNodeClick={handleClick}
                        onNodeHover={() => {console.log('node hovered')}}
                        warmupTicks={15}
                        cooldownTicks={5}
                        enableNodeDrag={false}

                        nodeThreeObject={(node) => {
                          const sprite = new SpriteText(node[nodecolors[getindex(node['label'])]['showName']])
                          sprite.color = "#D9D9D9";
                          sprite.textHeight = 2;
                          sprite.position.set(0,10,0);
                        if(isNaN(node['degree'])){
                            return(
                            new THREE.Mesh(
                                new THREE.SphereGeometry(5,17,17),
                                new THREE.MeshLambertMaterial(nodecolors[getindex(node['label'])])
                            ).add(sprite)
                            )
                        }else{
                            return(
                            new THREE.Mesh(
                                new THREE.SphereGeometry(Math.log(node['degree']*600),17,17),
                                new THREE.MeshLambertMaterial(nodecolors[getindex(node['label'])])
                            ).add(sprite)
                            )
                        }
                        }
                    
                        }
                        
                        nodeResolution={5}
                        nodeLabel={node => node[nodecolors[getindex(node['label'])]['showName']]}
                        backgroundColor='#373737'
                    />

                  </Fragment>
                  )}
              </div>

              {!noresult && (Object.keys(gData).length > 0) && (
                <div className="graph-support-grid">
                  <section className="graph-legend-panel" aria-labelledby="tcm-legend-title">
                    <h2 id="tcm-legend-title" className="graph-panel-heading">Node legend</h2>
                    <SmallNodeList/>
                  </section>
                  <section className="graph-help-panel" aria-labelledby="tcm-help-title">
                    <h2 id="tcm-help-title" className="graph-panel-heading">Graph help</h2>
                    <p>Left click a node to show details. Right click to focus on it.</p>
                    <div className="graph-abbreviations">
                      <span><strong>TCM:</strong> Traditional Chinese Medicine</span>
                      <span><strong>UMLS:</strong> Unified Medical Language System</span>
                      <span><strong>CP:</strong> Chinese Pharmacopoeia</span>
                    </div>
                  </section>
                </div>
              )}

              <div className="tcm-results-panel bg-gray-300">
                {results.length > 0 && shown_index>=0 &&( 
                  <Top_10_Distance_Table_View
                    tbodyData={results} 
                    foundindex={shown_index} 
                    onNodeDataChange={(data)=>setnodeData(data)}
                    ongDataChange={(data)=>setData(data)} 
                    onRowValueChange={(row)=>setRow(row)}/>
                )}
              </div>

            </div>  

            <div className="feature-details-panel h-full">
                {!noresult && (Object.keys(gData).length > 0) &&(
                    <div className='mx-4 my-3'>
                    <div className="white-node-info-card">   
                        <div className="white-node-info-card-content">
                            <h1>How to Use?</h1>
                            <h3>Left Click Node to Show Details, Right Click to Focus on it</h3>
                            <ShowAllDDINodeProperties data={nodeData}/>
                        </div>
                    </div>
                    </div>
                    )}

            </div>  

        </div>  
    
        </section>
    )
}

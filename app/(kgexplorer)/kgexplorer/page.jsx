'use client'

const drug_example = require("./example_data/Ibuprofen_data.json");
const tcm_example = require("./example_data/Lianhua_QingWen_Jiaonang_data.json");

import Link from 'next/link'
import dynamic from "next/dynamic";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Node_Search from "./NodeSearch";
import ShowAllDDINodeProperties from "./ShowDDINodeProp"
import All_Records_Table from "./All_Records_Table"
import Connected_Table_view from './Connected_Table';
//import ForceGraph3D from 'react-force-graph-3d';
import * as THREE from 'three';
import NodeList from "../../../components/ui/node_list"
import { GoogleDocs } from 'iconoir-react';
import SpriteText from "three-spritetext";
import useElementSize from '../../../components/utils/use-element-size';

const ForceGraph3D = dynamic(() => import('react-force-graph-3d'), { ssr: false });

export default function KGExplorer() {
    const [forceGraphLoaded, setForceGraphLoaded] = useState(false);
    const [searchword, setSearchWord] = useState("Search by any id/name");
    const [noresult, setResultflag] = useState(false);
    const [results, setResult]=useState([]);
    const [gData,setData]=useState({});
    const [nodeData,setnodeData]=useState({});
    const [id,setid]=useState();
    const [radioValue, setRadioValue] = useState("Name_index");
    const [showConnectedNodes, setShowConnectedNodes] = useState(false);
    const [showAllRecords, setShowAllRecords] = useState(false);
    const [example, setExample] = useState(0);

    const handleRadioChange = (event) => {
      setRadioValue(event.target.value);
    };

    const [graphContainerRef, graphSize] = useElementSize();

    const options = [
        {
          name: 'Enable body scrolling',
          scroll: true,
          backdrop: false,
        },
      ];

    
    const fetchAllRecords = async()=> {
    const scope = radioValue === "Name_index_en" ? "western" : "tcm";
    const response = await fetch(
      `/api/kg-explorer/search?q=${encodeURIComponent(searchword)}&scope=${scope}`
    );

    if (!response.ok) {
      throw new Error("KG Explorer search failed");
    }

    return await response.json();
    }  

    
    useEffect(() => {
        if (searchword !== "Search by any id/name" && searchword !== "Search by any id/name "){
        fetchAllRecords().then((data)=>{
            setResult(data);
            if(data.length == 0){
            setResultflag(true)
            }else setResultflag(false)
        }).catch((error) => {
            console.error(error)
            setResult([])
        })
        }

    }, [searchword,radioValue]);

    const updateSelected = (item) => {
        let row={}
        row['node_properties']=item
        
        setid(row['node_properties']['id']);
    }

    useEffect(() => {
        if (typeof id === 'string' && id.length > 0){
            const loadData = async()=> {
                const scope = radioValue === "Name_index_en" ? "western" : "tcm";
                const response = await fetch('/api/kg-explorer/graph', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ id, scope }),
                });

                if (!response.ok) {
                    throw new Error("KG Explorer graph query failed");
                }

                return await response.json();
            }    
            
            loadData().then((data)=>{
                //add nodedegree
                let degrees = {};
                data.nodes.forEach(node => {
                    degrees[node.id] = 0;
                });
        
                // Iterate through the edges and increment the degree of the source and target nodes
                data.links.forEach(edge => {
                degrees[edge.source]++;
                degrees[edge.target]++;
                });
        
                // Calculate the maximum degree among all of the nodes
                let maxDegree = Math.max(...Object.values(degrees));
        
                // Normalize the degree of each node
                data.nodes.forEach(node => {
                node.degree = degrees[node.id] / maxDegree;
                });
        
                setData(data)
        
                //setnodeData(data['nodes'][0])

            }).catch((error) => {
                console.error(error)
            })
        }
    
      },[id]);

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

      useEffect(() => {
        setShowAllRecords(false)
        switch (example) {
            case 1:
                setSearchWord('Ibuprofen')
                setRadioValue("Name_index_en")
                setData(drug_example)
                //setnodeData(drug_example['nodes'][0])
                break;
        
            case 2:
                setSearchWord('Lianhua QingWen Jiaonang')
                setRadioValue("Name_index")
                setData(tcm_example)
                //setnodeData(tcm_example['nodes'][0])
                break;
                
        }
      }, [example]);

        
    return(
        <section className="relative">
        <div className="feature-workspace gap-1">
            <div className="feature-search-panel h-full">
                <div className="row-1 kg-search-result-container mt-3 xl:h-1/2">

                <div className="kg-category-options">
                <div className="flex items-center pl-4 border border-gray-200 rounded dark:border-gray-700 mx-4 mb-2">
                    <input
                    id="bordered-radio-1"
                    type="radio"
                    value="Name_index_en"
                    name="bordered-radio"
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    checked={radioValue === "Name_index_en"}
                    onChange={handleRadioChange}
                    />
                    <label
                    htmlFor="bordered-radio-1"
                    className="w-full py-4 ml-2 text-sm font-medium text-gray-900 dark:text-gray-800"
                    >
                    Western Drug
                    </label>
                </div>
                <div className="flex items-center pl-4 border border-gray-200 rounded dark:border-gray-700 mx-4">
                    <input
                    id="bordered-radio-2"
                    type="radio"
                    value="Name_index"
                    name="bordered-radio"
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    checked={radioValue === "Name_index"}
                    onChange={handleRadioChange}
                    />
                    <label
                    htmlFor="bordered-radio-2"
                    className="w-full py-4 ml-2 text-sm font-medium text-gray-900 dark:text-gray-800"
                    >
                    Traditional Chinese Medicine
                    </label>
                </div>
                </div>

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
                    <div className="blue-example-card clickable mx-4 my-3" onClick={ ()=>setExample(1)}>
                        <div className="blue-example-card-content">
                            <h3 className='mb-2'>Example: Ibuprofen</h3>
                            <p>Example of Western drug</p>
                        </div>
                    </div>
                    <div className="blue-example-card clickable mx-4 my-3" onClick={ ()=>setExample(2)}>
                        <div className="blue-example-card-content">
                            <h3 className='mb-2'>Example: Lianhua QingWen Jiaonang</h3>
                            <p>Example of TCM</p>
                        </div>
                    </div>
                </div> 

            </div>

            <div className="feature-main-panel kg-explorer-main h-full">
                <div className="graph-toolbar">
                    <button
                        type="button"
                        className="graph-toolbar-icon-button"
                        onClick={()=>setShowAllRecords(!showAllRecords)}
                        aria-pressed={showAllRecords}
                    >
                        <GoogleDocs width={28} height={28} color="#FFFFFF" aria-hidden="true"/>
                        <span>{showAllRecords ? 'Back to graph' : 'All records'}</span>
                    </button>

                    {!showAllRecords && !noresult && (Object.keys(gData).length > 0) && (
                        <button
                            type="button"
                            onClick={() => setShowConnectedNodes((prev) => !prev)}
                            className="graph-toolbar-button"
                        >
                            {showConnectedNodes ? "Show Node Details" : "Show Connected Nodes in Table"}
                        </button>
                    )}
                </div>

                {showAllRecords &&(
                    <div className="all-records">
                        <All_Records_Table 
                            id={id} 
                            OnidChange={(id)=>{
                              setid(id)
                              setShowAllRecords(false)
                              setSearchWord("Search by any id/name ")
                            }} 
                            radioValue={radioValue}/>
                    </div>
                )}

                <div ref={graphContainerRef} className={`graph-container kg-explorer-graph-container ${showAllRecords ? 'hidden' : ''}`}>
                {/*instruction*/}
                {searchword==="Search by any id/name" &&(
                    <div className='feature-instructions' data-aos="zoom-y-out" data-aos-delay="150">
                        <h1 className='h1 text-gray-300 justify-center flex'>Instructions</h1>
                        <br />
                        <h2 className='h4 text-gray-400 justify-center flex'>You may search Western drugs or TCM by first choosing the category from the top left </h2>
                        <br />
                        <h2 className='h4 text-gray-400 justify-center flex'>Then simply type the keyword without pressing Enter and results will show up </h2>
                        <br />
                        <h2 className='h4 text-gray-400 justify-center flex'>You may also click the example buttons on the left or click the document icon on the top right </h2>
                        <br />
                        <h2 className='h4 text-gray-400 justify-center flex'>Use Toggle button on top left to switch between Western Drug Table and TCM Table</h2>
                        <br />
                        <h2 className='h4 text-gray-400 justify-center flex'>Clicking Document icon will show all records and clicking rows will show the knowledge graph </h2>
                        <br />

                    </div>
                )}

                {!noresult && (Object.keys(gData).length > 0) && graphSize.width > 0 && graphSize.height > 0 &&(
                    <ForceGraph3D 
                        className="kg-graph"
                        height={graphSize.height}
                        width={graphSize.width}
                        graphData={gData}
                        linkColor={link => nodecolors[getindex(link.tlabel)]['color']}
                        linkWidth={1.2}
                        onNodeClick={handleClick}
                        onNodeHover={null}
                        /*nodeLabel={node => {
                          const sprite = new SpriteText(node[nodecolors[getindex(node['label'])]['showName']])
                          sprite.color = "white";
                          sprite.textHeight = 1.5;
                          return sprite;
                        }}*/
                        //nodeLabel={("id")}
                        warmupTicks={15}
                        cooldownTicks={5}
                        enableNodeDrag={false}

                        nodeThreeObject={(node) => {
                          const sprite = new SpriteText(node[nodecolors[getindex(node['label'])]['showName']])
                          sprite.color = "#B4ACAC";
                          sprite.textHeight = 1.5;
                          sprite.position.set(0,6,0);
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
                        backgroundColor='#373737'
                    />
                )}
                </div>

                {!showAllRecords && !noresult && (Object.keys(gData).length > 0) && (
                    <div className="graph-support-grid">
                        <section className="graph-legend-panel" aria-labelledby="kg-legend-title">
                            <h2 id="kg-legend-title" className="graph-panel-heading">Node legend</h2>
                            <NodeList/>
                        </section>
                        <section className="graph-help-panel" aria-labelledby="kg-help-title">
                            <h2 id="kg-help-title" className="graph-panel-heading">Graph help</h2>
                            <p>Left click a node to show details. Right click to focus on it.</p>
                            <div className="graph-abbreviations">
                                <span><strong>TCM:</strong> Traditional Chinese Medicine</span>
                                <span><strong>UMLS:</strong> Unified Medical Language System</span>
                                <span><strong>CP:</strong> Chinese Pharmacopoeia</span>
                            </div>
                        </section>
                    </div>
                )}
            </div>

            <div className="feature-details-panel h-full">
                {!noresult && (Object.keys(gData).length > 0) && !showConnectedNodes &&(
                    <div className='mx-4 my-3'>
                    <div className="white-node-info-card">   
                        <div className="white-node-info-card-content">
                            <h1>How to Use?</h1>
                            <h3>Left Click Node to Show Details, Right Click to Focus on it</h3>
                            <ShowAllDDINodeProperties data={nodeData}/>
                        </div>
                    </div>
                        <button type="button" className=" w-full justify-center text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
                            onClick={() => { 
                                let row={};
                                row['node_properties']=nodeData;
                                let id;
                                if (nodeData.hasOwnProperty('node_properties')){
                                id=nodeData['node_properties']['id']
                                }
                                else id=nodeData['id']

                                setid(id)
                            }}
                            >
                            Checkout this Node
                        </button>    
                    </div>
                    )}


                {!noresult && (Object.keys(gData).length > 0) && showConnectedNodes &&(
                    <div className='mx-4 my-3'>
                    <div className="white-node-info-card">   
                        <div className="white-node-info-card-content">
                            <h1>Connected Nodes</h1>
                            <h3>This table shows all nodes on the graph</h3>
                            <Connected_Table_view itemsPerPage={30} 
                                  theadData={["Node Type","Node Name"]} 
                                  tbodyData={typeof gData.rootId === 'string'
                                    ? gData.nodes.filter((node) => node.id !== gData.rootId)
                                    : gData.nodes.slice(1)}
                                  OnidChange={(id)=>{
                                  setid(id)
                                  setShowAllRecords(false)
                                  setSearchWord("Search by any id/name ")
                                }} />
                        </div>
                    </div>
                    </div>
                  
                )}
            </div>  

        </div>  
    
        </section>
    )
}

import React, {useState, useEffect,useRef, useCallback} from "react";
import dynamic from "next/dynamic";
//import ForceGraph2D from 'react-force-graph-2d';
import useElementSize from '../../../components/utils/use-element-size';

const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), { ssr: false });

export default function MultipleDDIView({data,ids,items,names,chosenNode,onChosenNodeChange}) {
    const [forceGraphLoaded, setForceGraphLoaded] = useState(false);
    const [combinegData,setCombineData]=useState({})
    const [first_name, second_name]=names
    
    const [graphContainerRef, graphSize] = useElementSize();
    //=================================================================================

    const [x,y] = ids
    const id1 = x
    const id2 = y

    let first_label,second_label

    if (items.size===1){
        [second_label]=[first_label] = items
    }else{
        [first_label,second_label] = items
    }


    const linkcolors={
        first: '#15a4ed',//blue
        //first_sub: '#8ad1f6',//lightblue
        second: '#e31337',//red
        //second_sub:'#e8425e',//lightred
        common: '#ffd700',//yellow
    }
    
    const Severity_choice={
        Unknown:"primary",
        Major:"danger",
        Moderate:"warning",
        Minor:"secondary",
    }

    const Label_choice={
        negative:"danger",
        positive:"success",
        ddi_unknown:"primary",
        predicted:"secondary"
    }

    let severity_color
    let label_color

    if (Object.keys(data).length >0){
        if (!('Label' in data)){
            data['Label']='predicted'
        }
        severity_color=Severity_choice[data['Severity']]
        label_color=Label_choice[data['Label']]
    }

    //settings for quries
    const querySetting={
        //does not work with symptom , icd  10, protein and Herb_target
        Formula:{
            mxlvl:2,
            filter:'+Herb|+protein',
            showName:'拼音',
            hop:2,
        },
        Herb:{
            showName:'Herb_pinyin_name',
        },
        drug:{
            mxlvl:1,
            filter:'+protein',
            showName:'Name',
            hop:1,
        },
        protein:{
            showName:'Gene_Name'
        }

    }


    async function runQueriesInSeries(signal) {
        const response = await fetch('/api/interaction/graph', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id1, id2 }),
            signal,
        });

        if (!response.ok) {
            throw new Error("Interaction graph query failed");
        }

        const result = await response.json();
        const [resolvedFirstLabel, resolvedSecondLabel] = result.labels;

        const nodes = result.first.nodes.map((node) => ({
            ...node,
            belongs: node.label === 'protein' || node.label === resolvedFirstLabel
                ? 'first'
                : 'first_sub',
        }));
        const links = result.first.links.map((link) => ({
            ...link,
            belongs: 'first',
        }));
        const nodes2 = result.second.nodes.map((node) => ({
            ...node,
            belongs: node.label === 'protein' || node.label === resolvedSecondLabel
                ? 'second'
                : 'second_sub',
        }));
        const links2 = result.second.links.map((link) => ({
            ...link,
            belongs: 'second',
        }));

        return [
            { nodes, links },
            { nodes: nodes2, links: links2 },
            result.bridges,
        ];
    }
  
    useEffect(() => {
        const controller = new AbortController();

        async function fetchData() {
            const results = await runQueriesInSeries(controller.signal);

            const combinedObject = { ...results[0], ...results[1], nodes: [...results[0].nodes, ...results[1].nodes], 
                                                                    links: [...results[0].links, ...results[1].links] };


            const commonNodes= new Set([])

            //remove dupliacted nodes and add back as a common node
            let duplicatedKeyObjects = combinedObject.nodes.filter(obj1 => {
                return combinedObject.nodes.some(obj2 => {
                    return obj1.id === obj2.id && obj1 !== obj2;
                });
                }).sort((a, b) => String(a.id).localeCompare(String(b.id)));
            

            if(duplicatedKeyObjects.length>0){

                let updatedCombinedList = combinedObject.nodes.filter(obj => !duplicatedKeyObjects.includes(obj));
                
                for (let i = 0; i < duplicatedKeyObjects.length; i++) {
                    if (i % 2 === 0) {
                      const item = { ...duplicatedKeyObjects[i] }; // create a copy of the object
                      item['belongs']='common'; // update the value
                      updatedCombinedList.push(item);
                      commonNodes.add(item.id); // add ids of common nodes to setsOfcommonNodes
                    }
                  }
                  
                combinedObject.nodes=updatedCombinedList

            }



            // add orgional search ids to protected list
            commonNodes.add(id1)
            commonNodes.add(id2)

            const To_be_removed= new Set([])

            //randomly cut some nodes with label protein if id not in setofcommonNodes
            if (combinedObject.links.length>500){
   
                    let count=0;
                    let goal=combinedObject.links.length-500

                    //const index = Math.floor(Math.random() * combinedObject.links.length);
                    let index=combinedObject.links.length-1
                    while (count<=goal && index>=0 ) {
                        const item = combinedObject.links[index];
                        // if chosen index is protein and not ppi  or  common nodes
                        if (!commonNodes.has(item.source)&& !commonNodes.has(item.target) && item.tlabel === 'protein') {
                        
                            combinedObject.links.splice(index, 1);
                            //append id of removed target
                            To_be_removed.add(item.target);
                            count++;
                        }
                        index--;
                    }

            }

            //add ppi links
            if(results[2].length>0){
                combinedObject.links.push(...results[2])
            }


            //add nodedegree
            let degrees = {};
            combinedObject.nodes.forEach(node => {
                degrees[node.id] = 0;
            });

            // Iterate through the edges and increment the degree of the source and target nodes
            combinedObject.links.forEach(edge => {
            degrees[edge.source]++;
            degrees[edge.target]++;
            });

            // Calculate the maximum degree among all of the nodes
            let maxDegree = Math.max(...Object.values(degrees));

            // Normalize the degree of each node
            combinedObject.nodes.forEach(node => {
            node.degree = degrees[node.id] / maxDegree;
            });

            //console.log(combinedObject)

            if (combinedObject.nodes.length > 0) {
                setCombineData(combinedObject)

                let first_node_eg=combinedObject.nodes[0]
                let first_example= omit(first_node_eg,'__indexColor','x','y','z','vx','vy','vz','fx','fy','id','belongs','degree','index','Top_50_Herb','Top_50_Distance')
                onChosenNodeChange(first_example)
            } else {
                setCombineData({})
            }
          }
        
        fetchData().catch((error) => {
            if (error.name !== 'AbortError') {
                console.error(error)
                setCombineData({})
            }
        });

        return () => controller.abort();

    },[id1,id2]);

    /*useEffect(() => {
        if (Object.keys(combinegData).length > 0) console.log(combinegData);
      }, [combinegData]);*/


    const fgRef = useRef();


    function omit(obj, ...props) {
        const result = { ...obj };
        props.forEach(function (prop) {
          delete result[prop];
        });
        return result;
      }

    const handleClick= useCallback(node => {
        const origionalnode=omit(node,'__indexColor','x','y','z','vx','vy','vz','fx','fy','id','belongs','degree','index','Top_50_Herb','Top_50_Distance')
        onChosenNodeChange(origionalnode)
        //console.log(node)
       }, [])

    return (
        <div ref={graphContainerRef} className="graph-container interaction-graph-container">
            {Object.keys(combinegData).length>0 && graphSize.width > 0 && graphSize.height > 0 &&(
            
            <ForceGraph2D
                className="kg-graph"
                ref={fgRef}
                height={graphSize.height}
                width={graphSize.width}
                graphData={combinegData}
                nodeCanvasObject={(node, ctx) => {
                    // add ring just for highlighted nodes
                    ctx.beginPath();

                    // Set fill color based on the belongs property of the node
                    if (node.belongs === 'first') {
                        ctx.fillStyle = 'rgba(21, 164, 237, 0.7)';//blue
                    } else if (node.belongs === 'first_sub'){
                        ctx.fillStyle = 'rgba(138, 209, 246, 0.7)';//light blue
                    }else if (node.belongs === 'second'){
                        ctx.fillStyle = 'rgba(227, 19, 55, 0.7)';// red
                    }else if (node.belongs === 'second_sub'){
                        ctx.fillStyle = 'rgba(232, 66, 94, 0.7)';//light red
                    }else {
                        ctx.fillStyle = 'rgba(176, 20, 230, 0.7)';//purple
                    }

                    // Set stroke style and width
                    ctx.strokeStyle = 'black';
                    ctx.lineWidth = 0.2;

                    if (node.label === first_label | node.label === second_label) {
                        // Define a square path with a size of 20 pixels
                        ctx.rect(node.x-10, node.y-10, 20, 20);

                        // Fill and stroke the path
                        ctx.fill();
                        ctx.stroke();

                        // Set text style
                        ctx.font = '12px Arial';
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                    
                        ctx.strokeStyle = 'white';
                        ctx.lineWidth = 1;
                        
                        // Set transparency of text fill color
                        ctx.globalAlpha = 0.7;


                        // Draw text on the canvas
                        ctx.strokeText(node[querySetting[node.label].showName], node.x, node.y);

                        ctx.globalAlpha = 0.9;
                        ctx.fillStyle = 'black';
                        ctx.fillText(node[querySetting[node.label].showName], node.x, node.y);

                        // Reset globalAlpha to 1
                        ctx.globalAlpha = 1;
                        
                    } else {
                        // Define a circle path with a radius of 3 pixels
                        if (first_label==="Formula" || second_label==="Formula"){
                            //  use larger size for formula
                            if (node.degree > 0) {
                              ctx.arc(node.x, node.y, Math.sqrt(node.degree*200), 0, 2 * Math.PI, false);
                            }
                          } else {
                            if (node.degree > 0) {
                              ctx.arc(node.x, node.y, Math.sqrt(node.degree*150), 0, 2 * Math.PI, false);
                            }
                          }

                        // Fill and stroke the path
                        ctx.fill();
                        ctx.stroke();
                    }
                }}
                nodeLabel={(node)=> node[querySetting[node.label].showName]}
                linkColor={link => linkcolors[link.belongs]}
                linkWidth={1}
                warmupTicks={60}
                cooldownTicks={150}
                //onEngineStop={() => fgRef.current.zoomToFit(0,80)}
                onNodeClick={handleClick}
                backgroundColor='#373737'
            />
            )}

        </div>
    )
}

'use client'

const drug_drug_example = require("./example_data/drug_drug_example.json");
const drug_formula_example = require("./example_data/drug_formula_example.json");
const formula_formula_example = require("./example_data/formula_formula_example.json");

import Link from 'next/link'

import React, { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import SpriteText from 'three-spritetext';
import * as TWEEN from '@tweenjs/tween.js';
import { Plus, Minus, Maximize, Cancel, WarningCircle } from 'iconoir-react';
import DDILabels from "../../../components/ui/ddi_labels";
import DDI_Node_Search from "./ddi_nodesearch";
import ReactTable from "./ReactTable";
import MultipleDDIView from "./MultipleDDI";
import ShowAllDDINodeProperties from "./ShowDDINodeProp"

const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), { ssr: false });

export default function InteractionChecker() {
    const [forceGraphLoaded, setForceGraphLoaded] = useState(false);
    const [searchword, setSearchWord] = useState("Search by any id/name");
    const [results, setResult] = useState([]);
    const [isLoading, setLoading] = useState(false);
    const [noresult, setResultflag] = useState(false);
    const [morethantwo, setMorethantwo] = useState(false);
    const [noddi, setNoddi] = useState(false);
    const [notdrug, setNotdrug] = useState(false);
    const [SingleddiData, setSingleddiData] = useState({})
    const [MultipleddiData, setMultipleddiData] = useState({})

    const [searchdrugs, setSearchDrugs] = useState(new Set());
    const [searchids, setSearchIDs] = useState(new Set());
    const [searchitems, setSearchItems] = useState(new Set());

    const [showDisclaimer, setShowDisclaimer] = useState(true);

    const [chosenNode, setChosenNode] = useState({})
    const exampleLookupId = useRef(0)

    const handleDismiss = () => {
        setShowDisclaimer(false);
    };

    const handleDelete = (i) => {
        exampleLookupId.current += 1
        setMorethantwo(false)
        let indexToDelete = i;
        let current_search_size = searchdrugs.size

        let newSet1 = new Set(searchdrugs);
        let newSet2 = new Set(searchids);
        let newSet3 = new Set(searchitems);
        newSet1.delete(Array.from(searchdrugs)[indexToDelete]);
        newSet2.delete(Array.from(searchids)[indexToDelete]);

        if (!(current_search_size == 2) && !(searchitems.size == 1)) {
            newSet3.delete(Array.from(searchitems)[indexToDelete]);
        }

        setSearchDrugs(newSet1)
        setSearchIDs(newSet2)
        setSearchItems(newSet3)
        setMultipleddiData({})
        if (current_search_size == 1) {
            setSingleddiData({})
            setNotdrug(false)
        }
    }

    const fetchSingleDDI = async () => {
        const [only_item] = searchids
        const response = await fetch(
            `/api/interaction/single?id=${encodeURIComponent(only_item)}`
        );

        if (!response.ok) {
            throw new Error("Single interaction query failed");
        }

        const data = await response.json();

        if (data.nodes.length > 0) {
            setNoddi(false)
            return data
        }

        setNoddi(true)
        return {}
    }

    const fetchMultipleDDI = async () => {
        const [id1, id2] = searchids

        const response = await fetch('/api/interaction/pair', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id1, id2 }),
        });

        if (!response.ok) {
            throw new Error("Pair interaction query failed");
        }

        const relationship = await response.json();

        if (!relationship) {
            setNoddi(true)
            return {}
        }

        const [first] = searchitems;
        const ddidetail = { ...relationship.properties };

        if (searchitems.size == 1 && first == 'drug') {
            ddidetail['Label'] = relationship.type;
        }

        setNoddi(false)
        return ddidetail
    }

    const fetchAllRecords = async () => {
    const response = await fetch(
        `/api/interaction/search?q=${encodeURIComponent(searchword)}`
    );

    if (!response.ok) {
        throw new Error("Search failed");
    }

        return await response.json();
    }

    useEffect(() => {
        if (searchword !== "Search by any id/name") {
            fetchAllRecords().then((data) => {
                setResult(data);

                if (data.length == 0) {
                    setResultflag(true)
                } else setResultflag(false)
            }).catch((error) => {
                console.error(error)
            })
        }
    }, [searchword]);

    const updateSelected = (item) => {
        exampleLookupId.current += 1
        /*Check if can add to query list*/
        if (searchdrugs.size <= 1) {
            let name;
            switch (item['label']) {
                case 'drug':
                    name = 'Name';
                    break;
                case 'Formula':
                    name = '拼音';
                    break;
            }

            setSearchDrugs((current) => new Set(current).add(item[name]));
            setSearchIDs((current) => new Set(current).add(item['id']));
            setSearchItems((current) => new Set(current).add(item['label']));

            /*Handle Check before query*/
            setSingleddiData({});
            setMultipleddiData({});
            setNotdrug(false);
        } else if (!searchids.has(item['id'])) {
            setMorethantwo(true);
        }
    };

    useEffect(() => {
        // Perform any actions that depend on the updated state here
        if (searchids.size === 1) {
            const first = Array.from(searchitems)[0];
            if (first === 'drug') {
                fetchSingleDDI().then((data) => {
                    setSingleddiData(data);
                }).catch((error) => {
                    console.error(error)
                    setNoddi(true)
                    setSingleddiData({})
                });
            } else {
                setNotdrug(true);
            }
        } else if (searchids.size === 2) {
            fetchMultipleDDI().then((data) => {
                setMultipleddiData(data);
            }).catch((error) => {
                console.error(error)
                setNoddi(true)
                setMultipleddiData({})
            });
        }
    }, [searchdrugs, searchids, searchitems]);

    const resolveExampleNodeId = async ({ name, label }) => {
        const response = await fetch(
            `/api/interaction/search?q=${encodeURIComponent(name)}`
        );

        if (!response.ok) {
            return null;
        }

        const data = await response.json();
        const nameProperty = label === 'drug' ? 'Name' : '拼音';
        const exactMatches = data.filter((item) => (
            item.label === label && item[nameProperty] === name
        ));

        return exactMatches.length === 1 ? exactMatches[0].id : null;
    }

    function runExample(index) {
        const lookupId = exampleLookupId.current + 1
        exampleLookupId.current = lookupId
        setNoddi(false)
        setMorethantwo(false)
        setSingleddiData({})

        let example

        switch (index) {
            case 1:
                example = {
                    nodes: [
                        { name: "Ibuprofen", label: "drug" },
                        { name: "Acetylsalicylic acid", label: "drug" },
                    ],
                    data: drug_drug_example,
                }
                break;

            case 2:
                example = {
                    nodes: [
                        { name: "Ibuprofen", label: "drug" },
                        { name: "Lianhua Qingwen Jiaonang", label: "Formula" },
                    ],
                    data: drug_formula_example,
                }
                break;

            case 3:
                example = {
                    nodes: [
                        { name: "Lianhua Qingwen Jiaonang", label: "Formula" },
                        { name: "Wuweizi Keli", label: "Formula" },
                    ],
                    data: formula_formula_example,
                }
                break;

            default:
                return;
        }

        setSearchDrugs(new Set(example.nodes.map((node) => node.name)))
        setSearchIDs(new Set())
        setSearchItems(new Set(example.nodes.map((node) => node.label)))
        setMultipleddiData(example.data)

        Promise.all(example.nodes.map(resolveExampleNodeId)).then((ids) => {
            if (lookupId !== exampleLookupId.current) {
                return
            }

            if (ids.every((id) => typeof id === 'string') && new Set(ids).size === 2) {
                setSearchIDs(new Set(ids))
            }
        }).catch((error) => {
            console.error("Example lookup failed", error)
        })
    }

    return (
        <section className="relative">

            <div className="feature-workspace gap-1">
                <div className="feature-search-panel h-full">
                    <div className="row-1 search-result-container xl:h-1/2">
                        <form>
                            <div className="flex flex-wrap -mx-3 mb-4">
                                <div className="w-full px-8 pt-4">
                                    <input id="drugname" type="text" className="form-input w-full text-gray-800" placeholder={searchword} onChange={(e) => setSearchWord(e.currentTarget.value)} />
                                </div>
                            </div>
                        </form>

                        {noresult && (
                            <div class="flex p-4 mx-4 mb-4 text-sm text-yellow-800 border border-yellow-300 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300 dark:border-yellow-800" role="alert">
                                <svg aria-hidden="true" class="flex-shrink-0 inline w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
                                <span class="sr-only">Info</span>
                                <div>
                                    <span class="font-medium">Sorry !</span> No results found.
                                </div>
                            </div>
                        )}

                        {morethantwo && (
                            <div class="flex p-4 mx-4 mb-4 text-sm text-yellow-800 border border-yellow-300 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300 dark:border-yellow-800" role="alert">
                                <svg aria-hidden="true" class="flex-shrink-0 inline w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
                                <span class="sr-only">Info</span>
                                <div>
                                    <span class="font-medium">Sorry !</span> More than two selected. Cross out one on the right first.
                                </div>
                            </div>
                        )}

                        {notdrug && (
                            <div class="flex p-4 mx-4 mb-4 text-sm text-yellow-800 border border-yellow-300 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300 dark:border-yellow-800" role="alert">
                                <svg aria-hidden="true" class="flex-shrink-0 inline w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
                                <span class="sr-only">Info</span>
                                <div>
                                    <span class="font-medium">Sorry !</span> For single item, we only support choosing drug. You may add 1 more item and check their DDI.
                                </div>
                            </div>
                        )}

                        {noddi && (
                            <div class="flex p-4 mx-4 mb-4 text-sm text-yellow-800 border border-yellow-300 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300 dark:border-yellow-800" role="alert">
                                <svg aria-hidden="true" class="flex-shrink-0 inline w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
                                <span class="sr-only">Info</span>
                                <div>
                                    <span class="font-medium">No DDI detected !</span>  We have not detected any DDI. Note that our results may noy include all possible DDI.
                                </div>
                            </div>
                        )}

                        {results.length > 0 && (
                            <DDI_Node_Search tbodyData={results} updateSelected={updateSelected} />
                        )}

                    </div>
                    <div data-aos="zoom-y-out" data-aos-delay="350" className="feature-search-examples row-2 xl:h-1/2">
                        <div className="blue-example-card clickable mx-4 my-3" onClick={() => runExample(1)}>
                            <div className="blue-example-card-content">
                                <h3 className='mb-2'>Drug Drug Example</h3>
                                <p>Acetylsalicylic acid & Ibuprofen</p>
                            </div>
                        </div>
                        <div className="blue-example-card clickable mx-4 my-3" onClick={() => runExample(2)}>
                            <div className="blue-example-card-content">
                                <h3 className='mb-2'>Drug Formula Example</h3>
                                <p>Ibuprofen & Lianhua Qingwen Jiaonang</p>
                            </div>
                        </div>
                        <div className="blue-example-card clickable mx-4 my-3" onClick={() => runExample(3)}>
                            <div className="blue-example-card-content">
                                <h3 className='mb-2'>Formula Formula  Example</h3>
                                <p>Wuweizi Keli & Lianhua Qingwen Jiaonang</p>
                            </div>
                        </div>

                        <div className="green-example-card mx-4 my-4">
                            <div className="green-example-card-content">
                                <h3 className='mb-2'>About search function</h3>
                                <p>For 1 item search, only drug search is supported.For 2 items search, freely pick a combination of drug/TCM Formula</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="feature-main-panel interaction-main-panel h-full px-3 py-6 sm:px-6 xl:px-10 xl:pt-10">

                    {/*instruction*/}
                    {searchdrugs.size === 0 && (
                        <div className='feature-instructions mt-12 xl:mt-20' data-aos="zoom-y-out" data-aos-delay="150">
                            <h1 className='h1 text-gray-300 justify-center flex'>Instructions</h1>
                            <br />
                            <h2 className='h4 text-gray-400 justify-center flex'>You may search drugs from the left hand side </h2>
                            <br />
                            <h2 className='h4 text-gray-400 justify-center flex'>Simply type without pressing Enter and results will show up </h2>
                            <br />
                            <h2 className='h4 text-gray-400 justify-center flex'>You may also click the example buttons on the left </h2>
                            <br />
                            <h2 className='h4 text-gray-400 justify-center flex'>Click any intersted result </h2>
                            <br />
                            <h2 className='h4 text-gray-400 justify-center flex'>You can have at most 2 items </h2>
                            <br />
                            <h2 className='h4 text-gray-400 justify-center flex'>Having 1 item will show a table</h2>
                            <br />
                            <h2 className='h4 text-gray-400 justify-center flex'>Having 2 items will show DDI graph</h2>
                        </div>
                    )}

                    {searchdrugs.size > 0 && (
                        <div className="interaction-selection-toolbar">
                        {Array.from(searchdrugs).map((drug, i) =>
                            <button key={i} className="search-result-btn-round" onClick={() => handleDelete(i)}>
                                <span className="flex items-center">
                                    {drug}
                                    <Cancel width={20} height={20} color="#000000" className="ml-2 octicon" />
                                </span>
                            </button>
                        )}
                        </div>
                    )}

                    {/*Single search case*/}
                    {!noddi && (Object.keys(SingleddiData).length > 0) && (
                        <ReactTable data={SingleddiData} />
                    )}

                    {/*2 drugs search case*/}
                    {!noddi && (Object.keys(MultipleddiData).length > 0) && (
                        <div className="interaction-result-layout">
                            <section className="interaction-metadata" aria-label="Interaction metadata">
                            <div className="row-1 mb-2">
                                <span className='flex ddi-info items-center'>
                                    <h3 className='ml-10  mr-4'>Label in dataset:</h3>
                                    {MultipleddiData['Label'] === 'negative' && (
                                        <span className="bg-red-100 text-red-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-red-900 dark:text-red-300">
                                            {MultipleddiData['Label']}
                                        </span>
                                    )}

                                    {MultipleddiData['Label'] === 'positive' && (
                                        <span className="bg-green-100 text-green-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-green-900 dark:text-green-300">
                                            {MultipleddiData['Label']}
                                        </span>
                                    )}

                                    {MultipleddiData['Label'] === 'ddi_unknown' && (
                                        <span className="bg-gray-100 text-gray-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300">
                                            {MultipleddiData['Label']}
                                        </span>
                                    )}

                                    {MultipleddiData['Label'] === 'predicted' && (
                                        <span className="bg-blue-100 text-blue-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
                                            {MultipleddiData['Label']}
                                        </span>
                                    )}
                                    <h3 className='ml-10  mr-4'>Severity:</h3>
                                    {MultipleddiData['Severity'] === 'Unknown' && (
                                        <span className="bg-blue-100 text-blue-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
                                            {MultipleddiData['Severity']}
                                        </span>
                                    )}

                                    {MultipleddiData['Severity'] === 'Major' && (
                                        <span className="bg-red-100 text-red-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-red-900 dark:text-red-300">
                                            {MultipleddiData['Severity']}
                                        </span>
                                    )}

                                    {MultipleddiData['Severity'] === 'Moderate' && (
                                        <span className="bg-yellow-100 text-yellow-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-yellow-900 dark:text-yellow-300">
                                            {MultipleddiData['Severity']}
                                        </span>
                                    )}

                                    {MultipleddiData['Severity'] === 'Minor' && (
                                        <span className="bg-indigo-100 text-indigo-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-indigo-900 dark:text-indigo-300">
                                            {MultipleddiData['Severity']}
                                        </span>
                                    )}
                                    {!('Severity' in MultipleddiData) && (
                                        <span class="bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-400 border border-gray-500">
                                            {'Not Avaliable'}
                                        </span>
                                    )}
                                    <h3 className='ml-10  mr-4'>References:</h3>
                                    <p>{MultipleddiData['References']}</p>
                                    {!('References' in MultipleddiData) && (
                                        <span class="bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-400 border border-gray-500">
                                            {'Not Avaliable'}
                                        </span>
                                    )}
                                </span>
                            </div>
                            <div className="row-2 mb-1">
                                <span className='flex ddi-info items-center'>
                                    <h3 className='ml-10  mr-4'>Description:</h3>
                                    <p>{MultipleddiData['Description']}</p>
                                    {!('Description' in MultipleddiData) && (
                                        <span class="bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-400 border border-gray-500">
                                            {'Not Avaliable'}
                                        </span>
                                    )}
                                </span>
                            </div>
                            <div className="row-3">
                                <span className='flex ddi-info items-center'>
                                    <h3 className='ml-10 mr-4'>Predicted Probability:</h3>
                                    <p className='mr-3'>{Number.parseFloat(MultipleddiData['predicted_label']).toPrecision(4)+' (cor. to 4 sig. fig.)'}</p>
                                    <div className="flex p-2 text-sm text-gray-800 rounded-lg bg-gray-50 dark:bg-gray-800 dark:text-gray-300" role="alert">
                                        <svg aria-hidden="true" className="flex-shrink-0 inline w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
                                        <span className="sr-only">Info</span>
                                        <div>
                                            Further information can be found in our paper.
                                        </div>
                                    </div>
                                </span>
                            </div>
                            </section>

                            {searchids.size === 2 && (
                                <MultipleDDIView
                                    data={MultipleddiData}
                                    ids={searchids}
                                    items={searchitems}
                                    names={searchdrugs}
                                    chosenNode={chosenNode}
                                    onChosenNodeChange={(node) => setChosenNode(node)}
                                />
                            )}

                            <div className="graph-support-grid interaction-support-grid">
                                <section className="graph-legend-panel" aria-labelledby="ddi-legend-title">
                                    <h2 id="ddi-legend-title" className="graph-panel-heading">Graph legend</h2>
                                    <DDILabels
                                        first_drug={Array.from(searchdrugs)[0]}
                                        second_drug={Array.from(searchdrugs)[1]}
                                    />
                                </section>
                                <section className="graph-help-panel" aria-labelledby="ddi-help-title">
                                    <h2 id="ddi-help-title" className="graph-panel-heading">Graph help</h2>
                                    <p>Click a node to view its details. Scroll over the graph to zoom.</p>
                                </section>
                            </div>
                        </div>
                    )}

                    <div className={`disclaimer ${showDisclaimer ? '' : 'hidden'}`}>
                        <div id="alert-additional-content-4" className="p-4 mb-4 text-yellow-800 border border-yellow-300 rounded-lg bg-yellow-50 dark:bg-gray-800 dark:text-yellow-300 dark:border-yellow-800" role="alert">
                            <div className="flex items-center">
                                <svg aria-hidden="true" className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
                                <span className="sr-only">Info</span>
                                <h3 className="text-lg font-medium">Disclaimer</h3>
                            </div>
                            <div className="mt-2 mb-4 text-sm">
                                The information provided by this tool is for educational purposes only and is not intended to be a substitute for professional medical advice, diagnosis, or treatment. The recommendations provided by this tool should not be used as a sole source of decision making, and users should consult with a healthcare professional before making any changes to their medication regimen. This tool does not cover all possible drug interactions and may not account for individual variations in metabolism or other factors. The user should not rely on this tool as a sole source of information and should always consult the prescribing information for any medications being taken. The user assumes all risks of using this tool.
                            </div>
                            <div className="flex">
                                <button type="button" className="text-yellow-800 bg-transparent border border-yellow-800 hover:bg-yellow-900 hover:text-white focus:ring-4 focus:outline-none focus:ring-yellow-300 font-medium rounded-lg text-xs px-3 py-1.5 text-center dark:hover:bg-yellow-300 dark:border-yellow-300 dark:text-yellow-300 dark:hover:text-gray-800 dark:focus:ring-yellow-800" data-dismiss-target="#alert-additional-content-4" aria-label="Close" onClick={handleDismiss}>
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="feature-details-panel h-full">
                    {!noddi && Object.keys(chosenNode).length > 0 && (Object.keys(MultipleddiData).length > 0) && (
                        <div className="white-node-info-card  mx-4 my-3">
                            <div className="white-node-info-card-content">
                                <h1>How to Use?</h1>
                                <h3>Click Node for Details, Scroll to Magnify</h3>
                                <ShowAllDDINodeProperties data={chosenNode} />
                            </div>
                        </div>
                    )}
                </div>
            </div>

        </section>
    )
}


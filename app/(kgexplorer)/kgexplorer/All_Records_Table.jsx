import React, { useState, useEffect, useRef, useCallback, Fragment } from "react";
import All_Records_Table_view from './All_Records_Table_View'


export default function All_Records_Table({ id,OnidChange,radioValue}) {
    
    const [category, setCategory] = useState(radioValue=="Name_index_en"? "drug": "Herb");
    const [TotalReocrds, setTotalRecords] = useState(radioValue=="Name_index_en"? 14595 : 8787)
    const [page,setPage]= useState(0)

    const [pageHerb, setpageHerb] =useState(0);
    const [pageHerbIngredient, setpageHerbIngredient] =useState(0);
    const [pageDisease, setpageDisease] =useState(0);
    const [pageFormula, setpageFormula] =useState(0);
    const [pageSymptom, setpageSymptom] =useState(0);
    const [pageCPSymptom, setpageCPSymptom] =useState(0);
    const [pageTCMSymptom, setpageTCMSymptom] =useState(0);
    const [pageSyndrome, setpageSyndrome] =useState(0);
    const [pageDrug, setpageDrug] = useState(0);
    const [pageProtein, setpageProtein] = useState(0);

    const [heading, setHeading]= useState(radioValue=="Name_index_en"? ['Name','Node_id','Drug_Type','Description','id'] : ['Herb_ID','Herb_cn_name','Herb_en_name','Function','id'])

    const [results, setResult]=useState([]);

    const fetchAllRecords = async()=> {
        switch (category) {
            case "drug":
                setTotalRecords(14595)
                setHeading(['Name','Node_id','Drug_Type','Description','id'])
                break;
            case "protein":
                setTotalRecords(22697)
                setHeading(['Gene_Name','Node_id','GenBank_Protein_ID','Name','id'])
                break;
            case "symptom":
                setTotalRecords(9138)
                setHeading(['IND_Name','SE_Name','UMLS_Concept_IDs_for_MedDRA_Term_SE',	'Detection_Methods','id'])
                break;
            case "Disease":
                setTotalRecords(42646)
                setHeading(['Disease_name',	'Disease_id','Symmap_ID','UMLS_id','id'])
                break;
            case "Herb":
                setTotalRecords(8787)
                setHeading(['Herb_ID','Herb_cn_name','Herb_en_name','Function','id'])
                break;
            case "Herb_ingredient":
                setTotalRecords(74705)
                setHeading(['Ingredient_name','Symmap_ID','Ingredient_id','Ingredient_Smile','id'])
                break;    
            case "Formula":
                setTotalRecords(1572)
                setHeading(['Formula_name','功能与主治','处方','性状','id'])
                break;
            case "Symptom":
                setTotalRecords(45)
                setHeading(['Symptom_name','id'])
                break;
            case "TCM_symptom":
                setTotalRecords(2364)
                setHeading(['TCM_symptom_name','Symptom_locus','Symptom_property','Symptom_definition','id'])
                break;
            case "Syndrome":
                setTotalRecords(233)
                setHeading(['Syndrome_name','Syndrome_English',	'Syndrome_definition','Syndrome_PinYin','id'])
                break;                       
        }

        const response = await fetch(
          `/api/kg-explorer/records?category=${encodeURIComponent(category)}&page=${page}`
        );

        if (!response.ok) {
          throw new Error("KG Explorer records query failed");
        }

        const data = await response.json();
        return data.items;
        }  


    useEffect(() => {
        fetchAllRecords().then((data)=>{
            setResult(data);
        }).catch((error) => {
            console.error(error)
            setResult([])
        })
    }, [category,page,radioValue]);

    useEffect(() => {
        // Set the initial page value for the new category
        switch (category) {
            case "drug":
                setPage(pageDrug)
                break;
            case "protein":
                setPage(pageProtein)
                break;
            case "symptom":
                setPage(pageSymptom)
                break;
            case "Disease":
                setPage(pageDisease)
                break;
            case "Herb":
                setPage(pageHerb)
                break;
            case "Herb_ingredient":
                setPage(pageHerbIngredient)
                break;
            case "Formula":
                setPage(pageFormula)
                break;
            case "Symptom":
                setPage(pageCPSymptom)
                break;
            case "TCM_symptom":
                setPage(pageTCMSymptom)
                break;
            case "Syndrome":
                setPage(pageSyndrome)
                break;
        }
      }, [category]);
    
    useEffect(() => {
        if (radioValue === "Name_index_en") {
          setCategory("drug");
        } else setCategory("Herb");
      }, [radioValue]);

    function handlePageChange(page_selected) {
        switch (category) {
            case "drug":
              setPage(page_selected);
              setpageDrug(page_selected);
              break;
            case "protein":
              setPage(page_selected);
              setpageProtein(page_selected);
              break;
            case "symptom":
              setPage(page_selected);
              setpageSymptom(page_selected);
              break;
            case "Disease":
              setPage(page_selected);
              setpageDisease(page_selected);
              break;
            case "Herb":
              setPage(page_selected);
              setpageHerb(page_selected);
              break;
            case "Herb_ingredient":
              setPage(page_selected);
              setpageHerbIngredient(page_selected);
              break;    
            case "Formula":
              setPage(page_selected);
              setpageFormula(page_selected);
              break;
            case "Symptom":
              setPage(page_selected);
              setpageCPSymptom(page_selected);
              break;
            case "TCM_symptom":
              setPage(page_selected);
              setpageTCMSymptom(page_selected);
              break;
            case "Syndrome":
              setPage(page_selected);
              setpageSyndrome(page_selected);
              break;                       
          }
    }

    return(
        <div className="white-all-records-card px-4 py-5">
            

            { radioValue=="Name_index_en" && (
            <div className="records-category-tabs mb-4 rounded-md shadow-sm" role="group">
                <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-l-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={()=>setCategory("drug")}>
                    Western Drug
                </button>
                <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={()=>setCategory("protein")}>
                    Protein
                </button>
                <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={()=>setCategory("symptom")}>
                    UMLS Symptom
                </button>
                <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-r-md hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={()=>setCategory("Disease")}>
                    Disease
                </button>
            </div>
            )}

            { radioValue=="Name_index" && (
            <div className="records-category-tabs mb-4 rounded-md shadow-sm" role="group">
                <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-l-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={()=>setCategory("Herb")}>
                    Herb
                </button>
                <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={()=>setCategory("Herb_ingredient")}>
                    Herb Ingredient
                </button>
                <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={()=>setCategory("Formula")}>
                    Formula
                </button>
                <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={()=>setCategory("Symptom")}>
                    Cp Symptom
                </button>
                <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={()=>setCategory("TCM_symptom")}>
                    TCM Symptom
                </button>
                <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-r-md hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white"
                    onClick={()=>setCategory("Syndrome")}>
                    TCM Syndrome
                </button>
            </div>
            )}


            { (Object.keys(results).length > 0)  &&
                <All_Records_Table_view itemsPerPage={25} 
                    theadData={heading.slice(0, heading.length - 1)}
                    tbodyData={results.map(item =>  heading.map(key => item[key]))}
                    page={page}
                    OnPageChange={handlePageChange}
                    OnidChange={(id)=>OnidChange(id)}
                    TotalReocrds={TotalReocrds}
                />
            }

        </div>
    )
}

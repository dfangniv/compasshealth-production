import React, {useState, useEffect,useRef, useCallback} from "react";

export default function Top_10_Distance_Table_View({tbodyData,foundindex,onNodeDataChange,ongDataChange,onRowValueChange}) {
   
   const theadData = Object.keys(tbodyData[foundindex]);
      
   var thead;
   var attr;
   if (theadData.includes('Top_10_Symptom')){
      thead=['Top 10 TCM symptoms','Top 10 distances'];
      attr=['Top_10_Symptom','Top_10_Distance'];
    }
   else{
      thead=['Top 10 herbs','Top 10 distances'];
      attr=['Top_10_Herb','Top_10_Distance'];
    }
   
   var entity=tbodyData[foundindex];
   var id=entity['id'];
   var tbody_1=entity[attr[0]].split(",");
   var tbody_2=entity[attr[1]].split(",");
   var tbody=[tbody_1,tbody_2];

   function omit(obj, ...props) {
    const result = { ...obj };
    props.forEach(function (prop) {
      delete result[prop];
    });
    return result;
  }

  function show_ssp(row){
   
    //console.log(id);
    const loadData = async()=> {
         const mode = theadData.includes('Herb_ID')
            ? 'herb-to-symptom'
            : 'symptom-to-herb';
         const response = await fetch('/api/tcm-recommendation/path', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
            },
            body: JSON.stringify({
               selectedId: id,
               recommendationName: row,
               mode,
            }),
         });

         if (!response.ok) {
            throw new Error('TCM recommendation path query failed');
         }

         const data = await response.json();
         return data.graph;
      }
      
   loadData().then((data)=>{
      ongDataChange(data)
      let node_0 = omit(entity,'__threeObj','x','y','z','vx','vy','vz','index','color','Top_10_Herb','Top_10_Herb_id','Top_10_Symptom','Top_10_Symptom_id','Top_10_Distance','Top_50_Distance');
      let node_1 = Object.fromEntries(Object.entries(node_0).filter(([_, v]) => v != null)); //remove keys with null value
      onNodeDataChange( node_1)
      }).catch((error)=>{
         console.error('TCM recommendation path query failed:', error)
      })
   }
   
  return (


    <div className="relative block h-full overflow-x-auto shadow-md sm:rounded-lg">
    <table className="w-full min-w-[32rem] text-sm text-left text-gray-500">

        <thead  className="text-xs text-gray-700 uppercase bg-gray-50">
        <tr>
            {thead.map(heading => {
            return <th key={heading}>{heading}</th>
            })}
        </tr>
        </thead>
        <tbody>
            {tbody_1.map((row, index0) => {
                return  <tr className="bg-white border-b hover:bg-gray-50" key={row} onClick={() => show_ssp(row)}>
                            {attr.map((key, index1) => {
                                return <td key={tbody[index1][index0]}>{tbody[index1][index0]}</td>
                            })}
                        </tr>;
            })}
        </tbody>

    </table>
    </div>
  );
   
}


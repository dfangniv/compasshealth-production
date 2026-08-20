import React from "react";


export default function Node_Search({tbodyData,updateSelected}) {

    return (
        tbodyData.map(function(item, i){
            return(
                <div key={item.id} className="card clickable mx-2 my-4" onClick={ ()=>updateSelected(item)}>
                    <div className="card-content">
                      {item.hasOwnProperty('Herb_cn_name') && <h3>{item['Herb_cn_name']}</h3>}      
                      {item.hasOwnProperty('Ingredient_name') && <h3>{item['Ingredient_name']}</h3>} 
                      {item.hasOwnProperty('Gene_name') && <h3>{item['Gene_name']}</h3>} 
                      {item.hasOwnProperty('Disease_name') && <h3>{item['Disease_name']}</h3>} 
                      {item.hasOwnProperty('Formula_name') && <h3>{item['Formula_name']}</h3>} 
                      {item.hasOwnProperty('拼音') && <h3>{item['拼音']}</h3>} 
                      {item.hasOwnProperty('Symptom_name') && <h3>{item['Symptom_name']}</h3>} 
                      {item.hasOwnProperty('MM_symptom_name') && <h3>{item['MM_symptom_name']}</h3>} 
                      {item.hasOwnProperty('TCM_symptom_name') && <h3>{item['TCM_symptom_name']}</h3>} 
                      {item.hasOwnProperty('Syndrome_name') && <h3>{item['Syndrome_name']}</h3>} 
                    </div>
                    <div className="card-content">
                        {item.hasOwnProperty('Herb_en_name') && <p>{item['Herb_en_name']}</p>}
                        {item.hasOwnProperty('Herb_ID') && <p>{item['Herb_ID']}</p>}
                        {item.hasOwnProperty('Symmap_ID') && <p>{item['Symmap_ID']}</p>}
                        {item.hasOwnProperty('Ingredient_Smile') && <p>{item['Ingredient_Smile']}</p>}
                        {item.hasOwnProperty('Chromosome') && <p>{item['Chromosome']}</p>}
                        {item.hasOwnProperty('Description') && <p>{item['Description']}</p>}
                        {item.hasOwnProperty('Disease_definition') && <p>{item['Disease_definition']}</p>}
                        {item.hasOwnProperty('UMLS_id') && <p>{item['UMLS_id']}</p>}
                        {item.hasOwnProperty('MeSH_id') && <p>{item['MeSH_id']}</p>}
                        {item.hasOwnProperty('功能与主治') && <p>{item['功能与主治']}</p>}
                        {item.hasOwnProperty('处方') && <p>{item['处方']}</p>}
                        {item.hasOwnProperty('性状') && <p>{item['性状']}</p>}
                        {item.hasOwnProperty('Symptom_definition') && <p>{item['Symptom_definition']}</p>}
                        {item.hasOwnProperty('Syndrome_English') && <p>{item['Syndrome_English']}</p>}
                        {item.hasOwnProperty('Syndrome_definition') && <p>{item['Syndrome_definition']}</p>}
                      </div>
                </div>
            )
          })
   );
}
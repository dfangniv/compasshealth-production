import React from "react";

export default function DDI_Node_Search({tbodyData,updateSelected}) {
  
    return (
        tbodyData.map(function(item, i){
            return(
                <div className="card clickable mx-2 my-4" onClick={ ()=>updateSelected(item)}>
                    <div className="card-content">
                        {item.hasOwnProperty('Name') && <h3>{item['Name']}</h3>}

                        {item.hasOwnProperty('Formula_name') && <h3>{item['Formula_name']}</h3>}

                        {item.hasOwnProperty('拼音') && <h3>{item['拼音']}</h3>}

                    </div>
                    <div className="card-content">

                        {item.hasOwnProperty('CAS_Number') && <p>{item['CAS_Number']}</p>}

                        {item.hasOwnProperty('Node_id') && <p>{item['Node_id']}</p>}

                        {item.hasOwnProperty('功能与主治') && <p>{item['功能与主治']}</p>}

                    </div>
                </div>
            )
            })
    );
}



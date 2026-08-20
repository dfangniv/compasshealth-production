import React from "react";

    function Withproperties(props){

        const {data,Setdata} =props

        return(
            <div className="white-node-info-card-content">

                {/*Object.keys(data['node_properties']).map((key, i) => (
                    <div  key={i}>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">{key}</span>
                    <h5>{data['node_properties'][key]}</h5>
                    </div >
                ))*/}
            </div>
        )
    }

    function Noproperties(data){

        return(
            <div className="white-node-info-card-content">

                {Object.entries(data['data']['data']).map(([key, i]) => (
                    <div key={key}>
                    <span className="bg-blue-100 text-blue-800 text-large font-medium mr-2 px-4 py-1 rounded-full dark:bg-blue-900 dark:text-blue-300">{key}</span>
                    <h5>{i}</h5>
                    </div>
                ))}

                      
            </div>
        )
    }

export default function  ShowAllDDINodeProperties (data){


    if (data.hasOwnProperty('node_properties')){
        return <Withproperties data={data}/>
    }
    return <Noproperties data={data}/>
}
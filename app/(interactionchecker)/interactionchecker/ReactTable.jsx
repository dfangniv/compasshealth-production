import React, { useEffect, useState, useMemo } from 'react';
import TableContainer from './TableContainer';
import { SelectColumnFilter } from './filters';


export default function ReactTable({data}) {

    function containsWhitespace(str) {
      return /\s/.test(str);
    }

    const renderRowSubComponent = (row) => {
        const {
            References,
        } = row.original;

        let filteredList=[]
        
        if (References != null){
          let str =(References);
          if (!containsWhitespace(str)){
            let arr = str.split(/\[(\d+)\]/);
            filteredList = arr.filter(function(str) {
                return str.match(/d+/);
              });
            //console.log(filteredList);
          }
        }
        return (
            <div className='ddi-card'>
                {filteredList.length>0 && filteredList.map((row, index) => {return <p>{row.replace(/', '|\']/g, ' ')}</p>})}
                {References !=null && !containsWhitespace(References) && <p>{References}</p>}
            </div>
        );
    };

  const columns = useMemo(
    () => [
      {
        Header: () => null,
        id: 'expander', // 'id' is required
        Cell: ({ row }) => (
            <span {...row.getToggleRowExpandedProps()}>
            {row.isExpanded ? '🔽' : '▶'}
            </span>
        ),
      },
      {
        Header: 'Severity',
        accessor: 'Severity',
        disableSortBy: true,
        Filter: SelectColumnFilter,
        filter: 'equals',
      },
      {
        Header: 'Drug Name',
        accessor: 'Name',
      },
      {
        Header: 'Description',
        accessor: 'Description',
      },
      {
        Header: 'References',
        accessor: 'References',
        /*disableSortBy: true,
        Filter: SelectColumnFilter,
        filter: 'equals',*/
      },
    ],
    []
  );

  const combinedList = data['nodes'].map((x, i) => ({...x, ...data['links'][i]}));

  return (
    <div className='grey-card'>
      <h3 className='h3 mb-4'><span span className="bg-clip-text text-transparent" style={{backgroundColor:'#666666'}}>All DDI of the selected drug in our database</span></h3>
      <hr className="mb-2" /> 
      <TableContainer columns={columns} data={combinedList} renderRowSubComponent={renderRowSubComponent}/>
    </div>
  );
};


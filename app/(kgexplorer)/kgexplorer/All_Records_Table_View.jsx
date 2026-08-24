import React, {useState, useEffect} from "react";
import ReactPaginate from 'react-paginate';



function Items({ theadData, tbodyData,OnidChange }) {

      return (
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="min-w-[42rem] w-full text-sm text-left text-gray-500 ">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
              <tr>
                {theadData && theadData.map(heading => {
                  return <th scope="col" className="px-6 py-3" key={heading}>{heading}</th>
                })}
              </tr>
            </thead>
            <tbody>
              {tbodyData && tbodyData.map((row, index) => {

                return <tr className="bg-white border-b hover:bg-gray-50" key={row[0]} onClick={() =>  { 
                  OnidChange(row[row.length-1])}}>

                            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{row[0]}</th>

                          {Object.entries(row.slice(1,4)).map(([key, value]) => (
                            <td  key={key} className="px-6 py-4">{value}</td>
                          ))}
                      </tr>;
              })}
            </tbody>
        </table>
        </div>
      );

    }



export default function All_Records_Table_view({itemsPerPage ,theadData, tbodyData,page,OnPageChange,OnidChange, TotalReocrds}) {
  
    function handlePageClick(event){
        OnPageChange(event.selected);
    }

    return (
        
        <>
        <Items theadData={theadData} tbodyData={tbodyData} OnidChange={(id)=>OnidChange(id)}/> 
        <ReactPaginate
          className="mt-4"
          breakLabel="..."
          nextLabel="next >"
          forcePage={page}
          onPageChange={handlePageClick}
          pageRangeDisplayed={5}
          pageCount={Math.ceil(TotalReocrds / itemsPerPage)}
          previousLabel="< previous"
          pageClassName="page-item"
          pageLinkClassName="page-link"
          previousClassName="page-item"
          previousLinkClassName="page-link"
          nextClassName="page-item"
          nextLinkClassName="page-link"
          breakClassName="page-item"
          breakLinkClassName="page-link"
          containerClassName="pagination"
          activeClassName="active"
          renderOnZeroPageCount={null}
        />
      </>

   );
}

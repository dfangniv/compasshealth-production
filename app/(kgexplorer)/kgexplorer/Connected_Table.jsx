import React, {useState, useEffect} from "react";
import ReactPaginate from 'react-paginate';

/*const handleRowClick = (row, event) => {
  // 👇️ calculate next state based on current state
  const navigate = useNavigate();
  navigate(`/chinesemed/${row['id']}`, { state: {row} })
};*/

function omit(obj, ...props) {
  const result = { ...obj };
  props.forEach(function (prop) {
    delete result[prop];
  });
  return result;
}

function Items({ theadData, currentItems,OnidChange}) {

      return (
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500 ">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
              <tr>
                {theadData && theadData.map(heading => {
                  return <th scope="col" className="px-6 py-3" key={heading}>{heading}</th>
                })}
              </tr>
            </thead>
            <tbody>
              {currentItems && currentItems.map((row, index) => {

                let name
                switch (row['label'])
                {
                    case 'Herb':
                      name='Herb_cn_name';
                    break;
                
                    case 'Herb_ingredient': 
                      name='Ingredient_name';
                    break;
                
                    case 'Herb_target': 
                      name='Gene_name';
                    break;
                
                    case 'Disease': 
                      name='Disease_name';
                    break;
                
                    case 'Formula': 
                      name='Formula_name';
                    break;
                
                    case 'Symptom': 
                      name='Symptom_name';
                    break;
                
                    case 'MM_symptom': 
                      name='MM_symptom_name';
                    break;
                
                    case 'TCM_symptom': 
                      name='Symptom_property';
                    break;
                
                    case 'Syndrome': 
                      name='Syndrome_name';
                    break;

                    case 'drug':
                      name='Node_id';
                    break;

                    case 'protein':
                      name='Node_id';
                    break;

                    case 'symptom':
                      name='Node_id';
                    break;

                    case 'icd10':
                      name='Node_id';
                    break;
                }

                return <tr className="bg-white border-b hover:bg-gray-50" key={row['id']} onClick={() =>  {  
                                                      OnidChange(row['id'])
                                                      }}>

                          <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap" key={row['label']}>{row['label']}</th>

                          <td className="px-6 py-4" key={row[name]}>{row[name]}</td>
                      </tr>;
              })}
            </tbody>
        </table>
        </div>
      );

    }

export default function Connected_Table_view({itemsPerPage ,theadData, tbodyData,OnidChange}) {
  
      // We start with an empty list of items.
      const [currentItems, setCurrentItems] = useState(null);
      const [pageCount, setPageCount] = useState(0);
      // Here we use item offsets; we could also use page offsets
      // following the API or data you're working with.
      const [itemOffset, setItemOffset] = useState(0);

      useEffect(() => {
        // Fetch items from another resources.
        const endOffset = itemOffset + itemsPerPage;
        //console.log(`Loading items from ${itemOffset} to ${endOffset}`);
        setCurrentItems(tbodyData.slice(itemOffset, endOffset));ReactPaginate
        setPageCount(Math.ceil(tbodyData.length / itemsPerPage));
      }, [itemOffset, itemsPerPage]);

      // Invoke when user click to request another page.
      const handlePageClick = (event) => {
        const newOffset = event.selected * itemsPerPage % tbodyData.length;
        //console.log(`User requested page number ${event.selected}, which is offset ${newOffset}`);
        setItemOffset(newOffset);
      };

    return (
        
        <>
        <Items  theadData={theadData} currentItems={currentItems} OnidChange={(id)=>OnidChange(id)}/> 
        <ReactPaginate
          className="mt-4"
          nextLabel="next >"
          onPageChange={handlePageClick}
          pageRangeDisplayed={3}
          marginPagesDisplayed={2}
          pageCount={pageCount}
          previousLabel="< previous"
          pageClassName="page-item"
          pageLinkClassName="page-link"
          previousClassName="page-item"
          previousLinkClassName="page-link"
          nextClassName="page-item"
          nextLinkClassName="page-link"
          breakLabel="..."
          breakClassName="page-item"
          breakLinkClassName="page-link"
          containerClassName="pagination"
          activeClassName="active"
          renderOnZeroPageCount={null}
        />
      </>

   );
}

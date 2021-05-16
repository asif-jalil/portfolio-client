import React from "react";
import { TreeCard } from "../../Styles/Style";

const SingleWork = ({ work }) => {
   const { position, company, start, end, website, responsibility } = work;
   return (
      <TreeCard>
         <h5>
            {position} at {company}
         </h5>
         <span>
            {start} - {end}
         </span>
         {responsibility && (
            <>
               <p className="mb-0">Responsibility:</p>
               <ul>
                  {responsibility.map((item, index) => (
                     <li key={index}>{item}</li>
                  ))}
               </ul>
            </>
         )}
         <p>
            <a href={website} target="_blank" rel="noreferrer">
               Visit Website
            </a>
         </p>
      </TreeCard>
   );
};

export default SingleWork;

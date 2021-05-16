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
            <p className="mb-0">
               Responsibility:
               <ul>
                  {responsibility.map((item) => (
                     <li>{item}</li>
                  ))}
               </ul>
            </p>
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

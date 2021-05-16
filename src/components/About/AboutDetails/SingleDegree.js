import React from "react";
import { TreeCard } from "../../Styles/Style";

const SingleDegree = ({ edu }) => {
   const { degree, subject, institute, start, passed } = edu;

   return (
      <TreeCard>
         <h5>
            {degree} in {subject}
         </h5>
         <h6>At {institute}</h6>
         <span>{passed !== "" && `Passed in ${passed}`}</span>
         <span>{passed === "" && `${start} - Present`}</span>
      </TreeCard>
   );
};

export default SingleDegree;

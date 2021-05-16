import React from "react";

const SingleInfo = ({ title, detail }) => {
   return (
      <div className="single-info">
         <span className="info-title">{title}</span>
         <span className="info-detail">{detail}</span>
      </div>
   );
};

export default SingleInfo;

import React from "react";

const SingleInfo = ({ title, detail }) => {
   return (
      <div class="single-info">
         <span class="info-title">{title}</span>
         <span class="info-detail">{detail}</span>
      </div>
   );
};

export default SingleInfo;

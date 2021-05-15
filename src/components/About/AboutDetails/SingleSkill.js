import React from "react";

const SingleSkill = ({ title, icon }) => {
   return (
      <div className="about-single-icon">
         <img src={icon} alt="" />
         <p className="mb-0">{title}</p>
      </div>
   );
};

export default SingleSkill;

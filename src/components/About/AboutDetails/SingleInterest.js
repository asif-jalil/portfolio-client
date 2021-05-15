import React from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

const SingleInterest = ({ title, icon }) => {

   return (
      <div className="single-interest">
         <OverlayTrigger placement="top" overlay={<Tooltip>{title}</Tooltip>}>
            <i className={icon}></i>
         </OverlayTrigger>
      </div>
   );
};

export default SingleInterest;

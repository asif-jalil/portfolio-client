import React from "react";
import mailIcon from "../../../assets/image/contact/mail.svg";
import phoneIcon from "../../../assets/image/contact/phone.svg";
import webIcon from "../../../assets/image/contact/web.svg";
import gitIcon from "../../../assets/image/contact/github.svg";
import linkedInIcon from "../../../assets/image/contact/linkedin.svg";
import ContactCard from "./ContactCard";

const infoList = [
  { name: "email", detail: "asifjalil0@gmail.com", icon: mailIcon },
  { name: "phone", detail: "+8801719836117", icon: phoneIcon },
  { name: "website", detail: "Visit Website", link: "https://asifjalil.netlify.app", icon: webIcon },
  { name: "github", detail: "Take A Look On Github", link: "https://github.com/asif-jalil", icon: gitIcon },
  { name: "linkedin", detail: "View Profile", link: "https://www.linkedin.com/in/asifjalil0/", icon: linkedInIcon },
];

const ContactInfo = () => {
  return (
    <div className="contact-info">
      {infoList.map((info, idx) => (
        <ContactCard key={idx} info={info}></ContactCard>
      ))}
    </div>
  );
};

export default ContactInfo;

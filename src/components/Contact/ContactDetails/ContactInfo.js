import React from "react";
import gitIcon from "../../../assets/image/contact/github.svg";
import linkedInIcon from "../../../assets/image/contact/linkedin.svg";
import mailIcon from "../../../assets/image/contact/mail.svg";
import phoneIcon from "../../../assets/image/contact/phone.svg";
import webIcon from "../../../assets/image/contact/web.svg";
import ContactCard from "./ContactCard";

const infoList = [
  {id: 1, name: "email", detail: "asifjalil0@gmail.com", icon: mailIcon },
  {id: 2, name: "phone", detail: "+8801719836117", icon: phoneIcon },
  {id: 3, name: "website", detail: "Visit Website", link: "https://asifjalil.netlify.app", icon: webIcon },
  {id: 4, name: "github", detail: "Take A Look On Github", link: "https://github.com/asif-jalil", icon: gitIcon },
  {id: 5, name: "linkedin", detail: "View Profile", link: "https://www.linkedin.com/in/asifjalil0/", icon: linkedInIcon },
];

const ContactInfo = () => {
  return (
    <div className="contact-info">
      {infoList.map((info) => (
        <ContactCard key={info.id} info={info}></ContactCard>
      ))}
    </div>
  );
};

export default ContactInfo;

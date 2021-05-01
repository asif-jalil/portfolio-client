import React from 'react';
import "./Social.css";

const socialInfo = [
  {icon: <i class="fab fa-github"></i>, link: 'https://github.com/asif-jalil'},
  {icon: <i class="fab fa-linkedin-in"></i>, link: 'https://www.linkedin.com/in/asifjalil0/'},
  {icon: <i class="fab fa-facebook-f"></i>, link: 'https://www.facebook.com/asif.jalil55/'},
]

const Social = () => {
  return (
    <div className="social-icon">
      {
        socialInfo.map(info=> <a href={info.link} rel="noreferrer" target="_blank"><span>{info.icon}</span></a>)
      }
    </div>
  );
};

export default Social;
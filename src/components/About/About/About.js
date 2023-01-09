import React from 'react';
import Footer from '../../Footer/Footer';
import AboutHeader from '../AboutDetails/AboutHeader';
import PersonalInfo from '../AboutDetails/PersonalInfo';

const About = () => {
   return (
      <main className="content-body">
         <AboutHeader />
         <PersonalInfo />
         <Footer></Footer>
      </main>
   );
};

export default About;
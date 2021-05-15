import React from 'react';
import Footer from '../../Footer/Footer';
import { Content } from '../../Styles/Style';
import AboutHeader from '../AboutDetails/AboutHeader';
import Background from '../AboutDetails/Background';
import PersonalInfo from '../AboutDetails/PersonalInfo';

const About = () => {
   return (
      <main className="content-body">
         <AboutHeader />
         <Content>
            <PersonalInfo />
            <Background />
         </Content>
         <Footer></Footer>
      </main>
   );
};

export default About;
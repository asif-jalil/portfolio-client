import React from 'react';
import Footer from '../../Footer/Footer';
import Header from '../../Header/Header';
import Portfolio from '../Portfolio/Portfolio';
import "./Work.css"

const Work = () => {
  return (
    <main className="content-body">
      <Header title="Work"></Header>
      <Portfolio></Portfolio>
      <Footer></Footer>
    </main>
  );
};

export default Work;
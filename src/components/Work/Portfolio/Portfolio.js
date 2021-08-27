import React, { useEffect, useState } from 'react';
import { Container } from 'react-bootstrap';
import portfolioData from "../../../assets/Data/portfolioData";
import { Content } from '../../Styles/Style';
import PortfolioItem from './PortfolioItem';



const Portfolio = () => {
  const [portfolioList, setPortfolioList] = useState([]);

  useEffect(() => {
    setPortfolioList(portfolioData);
  }, []);

  return (
    <Content className="sec-pad-top-sm sec-pad-bottom-sm">
      <Container>
        {portfolioList.map((work) => (
          <PortfolioItem key={work.id} work={work}></PortfolioItem>
        ))}
      </Container>
    </Content>
  );
};

export default Portfolio;
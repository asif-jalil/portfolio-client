import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import portfolioData from "../../../assets/Data/portfolioData";
import { Content } from "../../Styles/Style";
import PortfolioItem from "./PortfolioItem";

const filter = [
  { value: "All", label: "all", isChecked: true },
  { value: "Vanilla JS App", label: "jsapp", isChecked: false },
  { value: "React App", label: "reactapp", isChecked: false },
  { value: "Node", label: "node", isChecked: false },
  { value: "HTML Template", label: "htmltemplate", isChecked: false },
];

const Portfolio = () => {
  const [portfolioList, setPortfolioList] = useState([]);
  const [filters, setFilters] = useState(filter);
  const [filteredList, setFilteredList] = useState([])
  const itemPerPage = 5;
  const [visible, setVisible] = useState({ start: 0, end: itemPerPage });
  const [hideLoadMore, setHideLoadMore] = useState(false);

  useEffect(() => {
    setPortfolioList(portfolioData);
  }, []);

  useEffect(() => {
    setFilteredList(prev => {
      let newList = { ...prev };
      newList = portfolioList.filter((w) => {
        const category = filters.find((f) => f.isChecked);
        if (category.label === "all") {
          return w;
        } else if (w.filter.includes(category.label.toLowerCase())) {
          return w;
        }
    
        return false;
      });
      return newList;
    })
  }, [filters, portfolioList])

  const onFilter = (event) => {
    const {
      target: { value, checked },
    } = event;

    setFilters((state) =>
      state.map((f) => {
        if (f.label === value) {
          return {
            ...f,
            isChecked: checked,
          };
        } else {
          return {
            ...f,
            isChecked: false,
          };
        }
      })
    );

    setVisible((prev) => {
      const load = { ...prev };
      load.end = itemPerPage;
      return load;
    });

    // setTimeout(() => {
    //   filteredList.length ? setHideLoadMore(false) : setHideLoadMore(true)
    // }, 1);
    setHideLoadMore(false)
  };

  const handleLoadMore = () => {
    if (visible.end < filteredList.length) {
      setVisible((prev) => {
        const load = { ...prev };
        load.end = load.end + itemPerPage;
        return load;
      });
    } else {
      setHideLoadMore(true);
    }
  };

  return (
    <Content className="sec-pad-top-sm sec-pad-bottom-sm">
      <Container>
        <div className="portfolio-filter-wrapper">
          <div className="portfolio-filter">
            {filters.map((f) => (
              <button className={`button filter-btn ${f.isChecked && "active"}`} key={f.label}>
                <input id={f.label} type="radio" value={f.label} onChange={onFilter} checked={f.isChecked} />
                <label htmlFor={f.label}>{f.value}</label>
              </button>
            ))}
          </div>
        </div>
        {filteredList.slice(visible.start, visible.end).map((work) => (
          <PortfolioItem key={work.id} work={work}></PortfolioItem>
        ))}
        {filteredList.length && !hideLoadMore && (
          <div className="text-center mt-5">
            <button onClick={handleLoadMore} className="button main-btn-alt main-btn-lg">
              Load More
            </button>
          </div>
        )}
      </Container>
    </Content>
  );
};

export default Portfolio;

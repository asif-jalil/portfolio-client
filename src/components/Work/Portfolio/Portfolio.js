import React, { useEffect, useState } from "react";
import { Container, Row } from "react-bootstrap";
import portfolioData from "../../../assets/Data/portfolioData";
import { Content } from "../../Styles/Style";
import PortfolioItem from "./PortfolioItem";

const filter = [
  { label: "All", value: "all", isChecked: true },
  { label: "JS Application", value: "jsapp", isChecked: false },
  { label: "Web Application", value: "web", isChecked: false },
  { label: "Chrome Extension", value: "extension", isChecked: false },
];

const Portfolio = () => {
  const [portfolioList, setPortfolioList] = useState([]);
  const [filters, setFilters] = useState(filter);
  const [filteredList, setFilteredList] = useState(portfolioData);
  const itemPerPage = 12;
  const [visible, setVisible] = useState({ start: 0, end: itemPerPage });
  const [hideLoadMore, setHideLoadMore] = useState(false);

  useEffect(() => {
    setPortfolioList(portfolioData);
  }, []);

  useEffect(() => {
    setFilteredList((prev) => {
      let newList = [...prev];
      newList = portfolioList.filter((w) => {
        const category = filters.find((f) => f.isChecked);
        if (category.value === "all") {
          return w;
        } else if (
          Object.keys(w.filter).includes(category.value.toLowerCase())
        ) {
          return w;
        }

        return false;
      });
      newList.length <= itemPerPage
        ? setHideLoadMore(true)
        : setHideLoadMore(false);
      return newList;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, portfolioList]);

  const onFilter = (event) => {
    const {
      target: { value, checked },
    } = event;

    setFilters((state) =>
      state.map((f) => {
        if (f.value === value) {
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
  };

  const handleLoadMore = () => {
    if (visible.end < filteredList.length) {
      setVisible((prev) => {
        const load = { ...prev };
        load.end = load.end + itemPerPage;
        load.end >= filteredList.length && setHideLoadMore(true);
        return load;
      });
    }
  };

  return (
    <Content className="sec-pad-top-sm sec-pad-bottom-sm">
      <Container>
        <div className="portfolio-filter-wrapper">
          <div className="portfolio-filter">
            {filters.map((f) => (
              <button
                className={`button filter-btn ${f.isChecked && "active"}`}
                key={f.value}
              >
                <input
                  id={f.value}
                  type="radio"
                  value={f.value}
                  onChange={onFilter}
                  checked={f.isChecked}
                />
                <label htmlFor={f.value}>{f.label}</label>
              </button>
            ))}
          </div>
        </div>
        <Row>
          {filteredList.slice(visible.start, visible.end).map((work) => (
            <PortfolioItem key={work.id} work={work}></PortfolioItem>
          ))}
        </Row>
        {!hideLoadMore && (
          <div className="text-center mt-5">
            <button
              onClick={handleLoadMore}
              className="button main-btn-alt main-btn-lg"
            >
              Load More
            </button>
          </div>
        )}
      </Container>
    </Content>
  );
};

export default Portfolio;

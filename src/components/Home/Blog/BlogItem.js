import React from "react";
import { Card, Col, OverlayTrigger, Tooltip } from "react-bootstrap";

const BlogItem = (props) => {
    const { title, excerpt, tags, date, link, img } = props?.blog;
    return (
        <Col lg={4} md={6}>
            <Card className="blog-item shadow border-0">
                <div className="blog-header">
                    <div className="tags">
                        {tags.map((tag, index) => (
                            <span key={index}>{tag}</span>
                        ))}
                    </div>
                    <a href={link} target="_blank" rel="noreferrer">
                        <img src={img} className="card-img-top" alt="..." />
                    </a>
                </div>
                <Card.Body>
                    <span className="date">{date}</span>
                    <h4 className="title">
                        <a href={link} target="_blank" rel="noreferrer">
                            <OverlayTrigger
                                placement="bottom"
                                delay={{ show: 250, hide: 400 }}
                                overlay={<Tooltip>{title}</Tooltip>}
                            >
                                <span>
                                    {title.length > 28
                                        ? title.slice(0, 28)
                                        : title}
                                    ...
                                </span>
                            </OverlayTrigger>
                        </a>
                    </h4>
                    <p className="excerpt">
                        {excerpt.length > 30 ? excerpt.slice(0, 70) : excerpt}...
                    </p>
                    <a
                        href={link}
                        target="_blank"
                        rel="noreferrer"
                        className="button main-btn"
                    >
                        Read More <i className="far fa-angle-right"></i>
                    </a>
                </Card.Body>
            </Card>
        </Col>
    );
};

export default BlogItem;

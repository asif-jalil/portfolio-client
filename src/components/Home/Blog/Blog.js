import React, { useEffect, useRef } from "react";
import { Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import blog1 from "../../../assets/image/blog/1.jpg";
import blog2 from "../../../assets/image/blog/2.jpg";
import blog3 from "../../../assets/image/blog/3.jpg";
import "./Blog.css";
import blogStyle from "./Blog.module.css";
import BlogItem from "./BlogItem";
import blogShape from "../../../assets/image/blog/blog-shape.png";
import Parallax from "parallax-js";

const blogList = [
  {
    title: "Lorem, ipsum dolor.",
    excerpt: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas, quibusdam.",
    tags: ["React", "React Router"],
    date: "01 Jan 2021",
    link: "https://facebook.com",
    img: blog1,
  },
  {
    title: "Lorem, ipsum dolor.",
    excerpt: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas, quibusdam.",
    tags: ["CSS"],
    date: "01 Jan 2021",
    link: "https://facebook.com",
    img: blog2,
  },
  {
    title: "Lorem, ipsum dolor.",
    excerpt: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas, quibusdam.",
    tags: ["CSS", "Checkbox"],
    date: "01 Jan 2021",
    link: "https://facebook.com",
    img: blog3,
  },
];

const Blog = () => {
  const sceneEl = useRef(null);

  useEffect(() => {
    const parallaxInstance = new Parallax(sceneEl.current, {
      relativeInput: true,
      hoverOnly: true,
    });

    parallaxInstance.enable();

    return () => parallaxInstance.disable();
  }, []);

  return (
    <section className={`${blogStyle.blog} sec-pad-bottom`}>
      <div ref={sceneEl} className={blogStyle.blogShape}>
        <img data-depth="0.6" src={blogShape} className={blogStyle.shape1} alt="" />
        <img data-depth="0.6" src={blogShape} className={blogStyle.shape2} alt="" />
      </div>
      <Container>
        <div className="section-title">
          <h5>Blog</h5>
          <h3>Read My Article</h3>
        </div>
        <div className="blog-wrapper">
          <Row>
            {blogList.map((blog, idx) => (
              <BlogItem key={idx} blog={blog}></BlogItem>
            ))}
          </Row>
          <div className="text-center mt-5">
            <Link to="/blog" className="button main-btn-alt main-btn-lg">
              See All Blog
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Blog;

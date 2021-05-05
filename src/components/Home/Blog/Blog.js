import React, { useEffect, useRef } from "react";
import { Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Blog.css";
import blogStyle from "./Blog.module.css";
import BlogItem from "./BlogItem";
import blogShape from "../../../assets/image/blog/blog-shape.png";
import Parallax from "parallax-js";
import blogData from "../../../assets/Data/blogData";
import { useState } from "react";


const Blog = () => {
  const sceneEl = useRef(null);
  const [blogList, setBlogList] = useState([])

  useEffect(()=>{
    setBlogList(blogData.reverse().slice(0,3))
  },[])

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

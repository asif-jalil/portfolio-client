import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Container, Row } from "react-bootstrap";
import blogData from "../../../assets/Data/blogData";
import SinglePost from "./SinglePost";

const Posts = () => {
  const [blogList, setBlogList] = useState([])

  useEffect(()=>{
    setBlogList(blogData.reverse())
  },[])

  return (
    <section className="content">
      <Container>
        <div className="blog-wrapper">
          <Row>
            {blogList.map((post, idx) => (
              <SinglePost key={idx} post={post}></SinglePost>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default Posts;

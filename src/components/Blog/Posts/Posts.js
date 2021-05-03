import React from "react";
import { Container, Row } from "react-bootstrap";
import blog1 from "../../../assets/image/blog/1.jpg";
import blog2 from "../../../assets/image/blog/2.jpg";
import blog3 from "../../../assets/image/blog/3.jpg";
import SinglePost from "./SinglePost";

const postList = [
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

const Posts = () => {
  return (
    <section className="content">
      <Container>
        <div className="blog-wrapper">
          <Row>
            {postList.map((post, idx) => (
              <SinglePost key={idx} post={post}></SinglePost>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default Posts;

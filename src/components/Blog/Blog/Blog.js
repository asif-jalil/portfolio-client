import React from "react";
import Footer from "../../Footer/Footer";
import Header from "../../Header/Header";
import Posts from "../Posts/Posts";
import "./Blog.css"

const Blog = () => {
  return (
    <main className="content-body">
      <Header title="Blog"></Header>
      <Posts></Posts>
      <Footer></Footer>
    </main>
  );
};

export default Blog;

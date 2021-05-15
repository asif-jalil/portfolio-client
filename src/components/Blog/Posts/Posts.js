import React, { useEffect, useState } from "react";
import { Container, Row } from "react-bootstrap";
import blogData from "../../../assets/Data/blogData";
import { Content } from "../../Styles/Style";
import SinglePost from "./SinglePost";

const Posts = () => {
   const [blogList, setBlogList] = useState([]);

   useEffect(() => {
      setBlogList(blogData);
   }, []);

   return (
      <Content className="sec-pad-top-sm sec-pad-bottom-sm ">
         <Container>
            <div className="blog-wrapper">
               <Row>
                  {blogList.map((post, index) => (
                     <SinglePost key={index} post={post}></SinglePost>
                  ))}
               </Row>
            </div>
         </Container>
      </Content>
   );
};

export default Posts;

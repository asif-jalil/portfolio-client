import React from "react";
import Footer from "../../Footer/Footer";
import Social from "../../Social/Social";
import Blog from "../Blog/Blog";
import Hero from "../Hero/Hero";
import Skill from "../Skill/Skill";
import Work from "../Work/Work";

const Home = () => {
  return (
    <main className="content-body">
      <Hero></Hero>
      <Social></Social>
      <Skill></Skill>
      <Work></Work>
      <Blog></Blog>
      <Footer></Footer>
    </main>
  );
};

export default Home;

import React from "react";
import Social from "../../Social/Social";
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
    </main>
  );
};

export default Home;

import React from "react";
import { Container } from "react-bootstrap";
import Typed from "react-typed";
import asif from "../../../assets/image/asif.jpg";
import "./Hero.css";

const Hero = () => {
	return (
		<section className="hero">
			<Container>
				<div className="hero-content">
					<div className="person-img">
						<img src={asif} alt="" />
					</div>
					<h1 className="title">Hello, I'm Asif Jalil</h1>
					<h3 className="subtitle">
						<Typed
							strings={["Full stack developer", "Open source enthusiast"]}
							typeSpeed={60}
							backSpeed={40}
							backDelay={1500}
							smartBackspace
							loop
						></Typed>
					</h3>
					<a
						className="button home-btn"
						href="https://drive.google.com/file/d/1DPup96T-hdifTV8JTBSNTp0uBOgdNa-f/view?usp=sharing"
						rel="noreferrer"
						target="_blank"
					>
						Download CV
					</a>
				</div>
			</Container>
		</section>
	);
};

export default Hero;

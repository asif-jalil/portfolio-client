import React from 'react';
import { Container } from 'react-bootstrap';
import work1 from "../../../assets/image/work/1.jpg";
import work2 from "../../../assets/image/work/2.jpg";
import work3 from "../../../assets/image/work/3.jpg";
import work4 from "../../../assets/image/work/4.jpg";
import work5 from "../../../assets/image/work/5.jpg";
import { Content } from '../../Styles/Style';
import PortfolioItem from './PortfolioItem';


const portfolioList = [
  {
    id: 1,
    name: "Nouka Baich Website",
    description: "A single page application where user can hire their desired boat. And users can pay with stripe.",
    features: ["Users can payment with Stripe", "Admin can update Booking status", "Review system integrated", "Separate User and admin panel"],
    technologies: ["React JS", "Node JS", "Express JS", "MongoDB", "React Router", "React Bootstrap", "Firebase", "Stripe"],
    github: "https://github.com/asif-jalil/nouka-baich-client",
    live: "https://noukabaich.netlify.app/",
    img: work1,
    scrollTime: 5,
  },
  {
    id: 2,
    name: "Kena Kata Ecommerce Website",
    description: "An ecommerce application where user can buy products. A dashboard is added for maintenance and it is fully responsive for all devices.",
    features: ["Check Out", "Product management", "order history"],
    technologies: ["React JS", "Node JS", "Express JS", "MongoDB", "React Router", "React Bootstrap", "Firebase"],
    github: "https://github.com/asif-jalil/kena-kata-client",
    live: "https://kenakata.netlify.app/",
    img: work2,
    scrollTime: 0.5,
  },
  {
    id: 3,
    name: "Daktar Bari Clinic Website",
    description: "A single page application for clinic where patient can make appointment with doctor. It is fully responsive for all devices.",
    features: ["Appointment with date and time", "Appointment management", "Doctor Management"],
    technologies: ["React JS", "Node JS", "Express JS", "MongoDB", "React Router", "React Bootstrap", "Firebase"],
    github: "https://github.com/asif-jalil/daktar-bari-client",
    live: "https://daktarbari.netlify.app/",
    img: work3,
    scrollTime: 6,
  },
  {
    id: 4,
    name: "Book Stylist HTML Template",
    description: "Book stylist is a barber shop html template. Cart, Booking, profile pages are included.",
    features: ['Cart Design', "Login Registration Page Design", "Booking Page Design"],
    technologies: ["HTML", "CSS", "Bootstrap", "jQuery"],
    github: "https://github.com/asif-jalil/book-stylist",
    live: "https://asif-jalil.github.io/book-stylist/",
    img: work4,
    scrollTime: 6,
  },
  {
    id: 5,
    name: "Admin Dashboard HTML Template",
    description: "This is a admin dashboard template. It can be used for any website.",
    features: ['Data Table', "Form Design", "Form Elements", "Widgets"],
    technologies: ["HTML", "CSS", "Bootstrap", "jQuery"],
    github: "https://github.com/asif-jalil/voicepro-admin-dashboard",
    live: "https://asif-jalil.github.io/voicepro-admin-dashboard/",
    img: work5,
    scrollTime: 1.2,
  },
];

const Portfolio = () => {
  return (
    <Content className="sec-pad-top-sm sec-pad-bottom-sm">
      <Container>
        {portfolioList.map((work) => (
          <PortfolioItem key={work.id} work={work}></PortfolioItem>
        ))}
      </Container>
    </Content>
  );
};

export default Portfolio;
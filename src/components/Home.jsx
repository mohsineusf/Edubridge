import React from "react";
import { cardData } from "./data";
import Card from "./Card";

const Home = () => {
  return (
    <section id="home">
      <div className="container">
        <div className="home-header">
          <span>Join Us</span>
          <h1>Best Learning Opportunities </h1>
          <p>We Know how to make learning engaging and effective.</p>
          <a href="#" className="btn btn-red">
            Get Quote Now
          </a>
          <a href="#" className="btn btn-transparent">
            Learn More
          </a>
        </div>
        <div className="card-container">
          {cardData.map((card) => {
            const { title, id, bgColor, color, description, img } = card;
            return (
              <Card
                key={id}
                title={title}
                description={description}
                img={img}
                bgColor={bgColor}
                color={color}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Home;

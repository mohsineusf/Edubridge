import React from "react";
import SectionHeader from "./SectionHeader";
import { ratingData } from "./data";
import Review from "./Review";

const Reviews = () => {
  return (
    <section id="reviews">
      <div className="container">
        <SectionHeader
          title={"Each and every client is important to us"}
          description={
            "We value all our clients and strive to provide the best experience possible with each interaction that we have with them finally."
          }
        />
        <div className="ratings">
          {ratingData.map((rating) => {
            const { id, stars, img, description, name, job } = rating;
            return (
              <Review
                key={id}
                stars={stars}
                img={img}
                description={description}
                name={name}
                job={job}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

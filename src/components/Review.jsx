import React from "react";

const Review = ({ stars, img, description, name, job }) => {
  return (
    <div className="rating">
      <span className="stars">{stars}</span>
      <p className="description">{description}</p>
      <div className="person">
        <img src={img} alt={name} />
        <div className="person-info">
          <h3 className="text-primary">{name}</h3>
          <p>{job}</p>
        </div>
      </div>
    </div>
  );
};

export default Review;

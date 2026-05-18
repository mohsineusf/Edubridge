import React from "react";
import { FaStar } from "react-icons/fa";
import { IoMdAlarm } from "react-icons/io";
import { FaBookOpen } from "react-icons/fa";
import { FaChevronCircleRight } from "react-icons/fa";
const Course = ({
  department,
  title,
  rating,
  description,
  sales,
  price,
  discount,
  duration,
  lessons,
  img,
}) => {
  return (
    <div className="course">
      <span className="sale">Sale</span>
      <img src={img} alt={title} />
      <div className="content">
        <div className="course-field">
          <p className="department">{department}</p>
          <p className="rating">
            <FaStar />
            {rating}
          </p>
        </div>
        <h3>{title}</h3>
        <p className="description">{description}</p>
        <p className="sales">Sales: {sales}</p>
        <p className="price">
          <del>{price}</del>
          <span className="text-secondary">{discount}</span>
        </p>
        <div className="course-info">
          <p>
            <IoMdAlarm />
            {duration}
          </p>
          <p>
            <FaBookOpen />
            {lessons}
          </p>
        </div>
          <a href="#" className="btn-learn">
            Learn More
            <FaChevronCircleRight />
          </a>
      </div>
    </div>
  );
};

export default Course;

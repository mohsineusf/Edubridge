import React from "react";
import SectionHeader from "./SectionHeader";
import { courseData } from "./data";
import Course from "./Course";

const Courses = () => {
  return (
    <section id="courses">
      <div className="container">
        <SectionHeader
          title="Make Online education accessible to everyone"
          description="Explore our range of courses and find the perfect fit for your learning journey."
        />
        <div className="courses-container">
          {courseData.map((course) => {
            const {
              id,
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
            } = course;
            return (
              <Course
                key={id}
                department={department}
                title={title}
                rating={rating}
                description={description}
                sales={sales}
                price={price}
                discount={discount}
                duration={duration}
                lessons={lessons}
                img={img}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Courses;

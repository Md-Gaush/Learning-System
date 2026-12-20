import React from "react";
import Course from "./Course";
import { useGetPublishedCourseQuery } from "@/features/api/courseApi";
import { Link } from "react-router-dom";

const Courses = () => {
  const { data, isLoading, isSuccess, error } = useGetPublishedCourseQuery();

  const courses = data && data?.courses;
  

 

  return (
    <div className="bg-gray-50 dark:bg-[#0A0A0A] min-h-screen py-12">
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="font-bold text-2xl text-center mb-10 dark:text-white">
          Our Courses
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {isLoading || !courses
            ? Array(5) // show 5 skeletons while loading
                .map((_, idx) => <CourseCardSkeleton key={idx} />)
            : courses.map((course) => (
              
               <Link to={`/courseDetails/${course._id}`} key={course._id}>
               <Course  course={course} />
               </Link>
                
              
              ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;

const CourseCardSkeleton = () => {
  return (
    <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 animate-pulse">
      <div className="h-40 w-full bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>
      <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
      <div className="h-4 w-1/2 bg-gray-300 dark:bg-gray-700 rounded"></div>
    </div>
  );
};

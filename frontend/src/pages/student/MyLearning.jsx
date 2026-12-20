import React from "react";
import Course from "./Course";

const MyLearning = () => {
    const isLoading = false
    const myLearningCourses = [1,2];
  return (
    <div className="max-w-4xl mx-auto my-20 px-10 md:px-0 ">
      <h1 className="font-bold text-2xl">My Learning</h1>
      <div className="my-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5">
      {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => <LearningSkeleton key={i} />)
          ) : myLearningCourses.length === 0 ? (
            <p>You are not enrolled in any course</p>
          ) : (
            myLearningCourses.map((course, i) => <Course key={i} />)
          )}
       </div>
      </div>
    </div>
  );
};

export default MyLearning;

const LearningSkeleton = () => {
    return (
      <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 animate-pulse">
        <div className="h-40 w-full bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>
        <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
        <div className="h-4 w-1/2 bg-gray-300 dark:bg-gray-700 rounded"></div>
      </div>
    );
  };

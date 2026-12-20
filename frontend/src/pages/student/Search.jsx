import React, { useEffect, useState } from "react";
import FilterPage from "./FilterPage";
import SearchResult from "./SearchResult";
import { SearchX } from "lucide-react";
import { useGetSearchCourseQuery } from "@/features/api/courseApi";
import { useNavigate, useSearchParams } from "react-router-dom";

const Search = () => {
  const navigate = useNavigate()
   const [searchParams] = useSearchParams()
   const query = searchParams.get("query")
   const [selectedCategories,setSelectedCategories] = useState([])
   const [sortByPrice,setSortByPrice] = useState("")


    

    const {data,isLoading} = useGetSearchCourseQuery({
      query,
      categories: selectedCategories,
      sortByPrice
    })
 

  const isEmpty = !isLoading && data?.courses?.length === 0 
 
  

   const handleFilterChange = (categories,price) => {
      setSelectedCategories(categories);
      setSortByPrice(price)
   }
  
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 mt-5">
      <div className="my-6">
        <h1 className="font-bold text-xl md:text-2xl ">Result for "{query}"</h1>
        <p>
          showing results for :-{" "}
          <span className="text-blue-800 font-bold italic">
            {query}
          </span>
        </p>
      </div>
      <div className="flex flex-col md:flex-row gap-10">
        <FilterPage  handleFilterChange={handleFilterChange}/>
        <div className="flex-1">
          {isLoading ? (
            Array.from({ length: 3 }).map((_,idx) => (
              <CourseSkeleton key={idx} />
            ))
          ) : isEmpty ? (
            <CourseNotFound />
          ) : (
            data?.courses?.map((course) => (
              <SearchResult key={course._id} course={course} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;

const CourseSkeleton = () => {
  return (
     <div className="grid gird-col grid-cols-3 animate-pulse bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
    {/* Thumbnail */}
    <div className="h-40 bg-gray-300 dark:bg-gray-700 w-full" />

    <div className="p-4 space-y-3">
      {/* Title */}
      <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />

      {/* Subtitle */}
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />

      {/* Category / Info */}
      <div className="flex items-center gap-2">
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-16" />
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-10" />
      </div>

      {/* Button */}
      <div className="mt-4 h-10 bg-gray-300 dark:bg-gray-700 rounded w-full" />
    </div>
  </div>
  )
};

const CourseNotFound = () => {
    return (
        <div className="flex  items-center flex-col text-center">
          <SearchX className="h-12 w-12 text-gray-400 mb-3 " />
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 py-5">
            No Courses Found
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Try adjusting your filters or create a new course.
          </p>
        </div>
      );
};

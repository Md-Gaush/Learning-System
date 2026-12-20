import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
    const [searchQuery,setSearchQuery] = useState("")
    const navigate = useNavigate()
     const searchHandler = (e) =>{
      e.preventDefault();
     
      if(searchQuery.trim() !== ""){
        navigate(`/course/search?query=${searchQuery}`)
      }
      setSearchQuery("")
     }
    

  return (
    <div className="relative bg-gradient-to-r from-blue-500 to bg-indigo-600 dark:from-gray-800 dark:to-gray-900 text-center py-24 px-4 mt-2">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-white text-4xl font-bold mb-4">
          Find The Best Courses for you
        </h1>
        <p className="text-gray-200 dark:text-gray-400 mb-8">
          Lorem ipsum dolor sit amet consectetur.
        </p>
        <form onSubmit={searchHandler}>
          <div className="relative w-[70%] mx-auto">
            <input
              type="text"
              value={searchQuery}
              placeholder="Search for a course..."
              className="w-full px-5 py-3 pr-12 rounded-full text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
              onChange={(e)=>setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full transition"
            >
              <Search size={18} />
            </button>
          </div>
        </form>
        <Button onClick={()=>navigate(`/course/search?query`)} className='bg-white dark:bg-gray-800 text-blue-600 mt-8 rounded-full' type="submit">Explore Courses</Button>
      </div>
    </div>
  );
};

export default HeroSection;

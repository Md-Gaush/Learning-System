import { Edit } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router-dom';

const Lecture = ({lecture,index,courseId}) => {
    if (!lecture) return null;
     
    const navigate = useNavigate()

    const goToUpdateLecture = () => {
       navigate(`${lecture._id}/edit`)
    }

  return (
    <div
    key={lecture._id || index}
    className=" flex items-center justify-between w-[60%] bg-[#bdccd3] dark:bg-[#50b3e5] px-4 py-2 rounded-md my-2"
      >
    <div className="flex items-center gap-3">
      <span className="text-gray-800 font-bold">Lecture{" - "}{index + 1}.</span>
      <h1 className="font-semibold text-gray-800 dark:text-white">
        {lecture.lectureTitle || "Untitled Lecture"}
      </h1>

    </div>
    <Edit
    onClick={goToUpdateLecture}
     className='cursor-pointer text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
    />
  </div>
  )
}

export default Lecture
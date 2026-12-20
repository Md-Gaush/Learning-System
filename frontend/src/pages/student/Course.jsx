import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import React from "react";

const Course = ({course}) => {
  return (
    <Card className="overflow-hidden rounded-lg dark:bg-gray-800 bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
      <div className="relative">
        <img
          className="w-full h-36 object-cover rounded-t-lg"
          src={course?.courseThumbnail || "https://tse4.mm.bing.net/th/id/OIP.k7ErHfXV9j9fCf3hQ8OY_gHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3"}
          alt="image"
        />
      </div>
      <CardContent className='space-y-3'>
        <h1 className="hover:underline font-bold text-lg truncate">
         {course?.courseTitle}
        </h1>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 ">
            <Avatar className="h-10 w-10 rounded-full">
              <AvatarImage src={course?.creator?.photoUrl || "https://github.com/shadcn.png"} alt="avatar" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <h1 className="font-medium text-sm">{course?.creator?.name?.toUpperCase()}</h1>
          </div>
          <Badge className="bg-blue-500 text-white px-2 py-1 rounded-full text-sm font-medium">
           {course?.courseLevel}
          </Badge>
        </div>
        <div className="mt-1">
            <span className="font-semibold">Price: {course?.coursePrice}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default Course;

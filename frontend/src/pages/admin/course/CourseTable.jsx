import { Button } from "@/components/ui/button";
import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import { useGetCreatorCoursesQuery } from "@/features/api/courseApi";
import { Edit } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const CourseTable = () => {
  const { data, isSucess, isLoading ,refetch} = useGetCreatorCoursesQuery();
  
 
  const navigate = useNavigate();

  const courses = data && data?.courses;
 
  if (isLoading) return <h1>Loading...</h1>;
  return (
    <div className="mt-15">
      <Button onClick={() => navigate("create")}>Create Course</Button>
      <Table>
        <TableCaption>A list of your courses.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Price</TableHead>

            <TableHead>Status</TableHead>
            <TableHead className="w-[100px]">Title</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {courses.map((course) => (
            <TableRow key={course._id}>
              <TableCell>{course.coursePrice || "NA"}</TableCell>

              <TableCell>
                <Badge> {course.isPublished ? "Published" : "Draft"}</Badge>
               
              </TableCell>
              <TableCell className="font-medium">
                {course.courseTitle}
              </TableCell>
              <TableCell className="text-right">
                <Button variant="outline" onClick={()=>navigate(`${course._id}`)}>
                  <Edit />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default CourseTable;

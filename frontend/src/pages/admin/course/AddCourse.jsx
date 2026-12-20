import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useCreateCourseMutation } from "@/features/api/courseApi";
import { toast } from "sonner";

const AddCourse = () => {
  const [courseTitle, setCourseTitle] = useState("");
  const [category, setCategory] = useState(undefined);
//   const isLoading = false;

  const [createCourse,{isLoading,isSuccess,isError,error,data}] = useCreateCourseMutation()

  const createCourseHandler = async () => {
    await createCourse({courseTitle,category})
    
  };
  const getCategory = (value) => {
    setCategory(value);
  };
  useEffect(()=>{
        if(isSuccess){
            toast.success(data?.message || "Create Course Successfully")
            setCourseTitle("")
            setCategory(undefined); // ✅ this will reset Select
            navigate('/admin/course')
        }
       
  },[isSuccess,error])

  const navigate = useNavigate();
  return (
    <div className="flex-1 mx-10 mt-15">
      <div className="mb-4">
        <h1 className="font-bold text-xl">
          Let's add course,add some basic details for you new course{" "}
        </h1>
        <p className="text-sm">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Soluta,
          quibusdam?
        </p>
      </div>
      <div className="space-y-4">
        <div className="w-[90%] md:w-[60%] ">
          <Label className="mb-2">Title</Label>
          <Input
            type="text"
            name="courseTitle"
            placeholder="Your course name"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
          />
        </div>
        <div>
          <Label className="mb-2">Category</Label>
          <Select key={category || "empty"} value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Next Js">Next Js</SelectItem>
              <SelectItem value="Data Science">Data Science</SelectItem>
              <SelectItem value="Frontend Development">
                Frontend Development
              </SelectItem>
              <SelectItem value="FullStack Development">
                FullStack Development
              </SelectItem>
              <SelectItem value="Backend Development">
                Backend Development
              </SelectItem>
              <SelectItem value="Mern Stack Development">
                Mern Stack Development
              </SelectItem>
              <SelectItem value="JavaScript">JavaScript</SelectItem>
              <SelectItem value="Python">Python</SelectItem>
              <SelectItem value="Docker">Docker</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => navigate("/admin/course")}>
            Cancle
          </Button>
          <Button disabled={isLoading} onClick={createCourseHandler}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait...
              </>
            ) : (
              "Create"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddCourse;

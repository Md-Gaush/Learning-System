import React, { useEffect, useState } from "react";
import RichTextEditor from "@/components/RichTextEditor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate, useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import {
  useDeleteCourseMutation,
  useEditCourseMutation,
  useGetCourseByIdQuery,
  usePublishCourseMutation,
} from "@/features/api/courseApi";
import { toast } from "sonner";

const CourseTab = () => {
  const [previewThumbnail, setPreviewThumbnail] = useState("");
  const [formData, setFormData] = useState({
    courseTitle: "",
    subTitle: "",
    description: "",
    category: "",
    courseLevel: "",
    coursePrice: "",
    courseThumbnail: "",
  });
  const params = useParams();
  const id = params.id;

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDescriptionChange = (html) => {
    setFormData((prev) => ({ ...prev, description: html }));
  };
  const {
    data: courseByIdData,
    isLoading: courseByIdloading,
    refetch,
  } = useGetCourseByIdQuery(id);

  useEffect(() => {
    if (courseByIdData?.course) {
      const course = courseByIdData?.course;
      setFormData({
        courseTitle: course.courseTitle,
        subTitle: course.subTitle,
        description: course.description,
        category: course.category,
        courseLevel: course.courseLevel,
        coursePrice: course.coursePrice,
      });
    }
  }, [courseByIdData?.course, id]);

  const [editCourse, { data, isSuccess, isLoading, error }] =
    useEditCourseMutation();
  const handleSave = async () => {
    // You can dispatch an API call or mutation here
    const allData = new FormData();
    allData.append("courseTitle", formData.courseTitle);
    allData.append("subTitle", formData.subTitle);
    allData.append("description", formData.description);
    allData.append("category", formData.category);
    allData.append("courseLevel", formData.courseLevel);
    allData.append("coursePrice", formData.coursePrice);

    allData.append("courseThumbnail", formData.courseThumbnail);

    await editCourse({ allData, id });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data.message || "Course Update");
      navigate("/admin/course");
    }
    if (error) {
      toast.error(error.data.message || "Failed to update course");
    }
  }, [isSuccess, error]);

  const [publishCourse, { data: publishData }] = usePublishCourseMutation();
  const [deleteCourse,{data:deleteData,isLoading:deleteLoading,isSuccess:deleteSuccess,error:deleteError}] = useDeleteCourseMutation();

  const publishStatusHandler = async (action) => {
    try {
      const response = await publishCourse({ courseId: id, query: action });
      if (response?.data) {
        refetch();
        toast.success(response?.data?.message);
      }
    } catch (error) {
      toast.error("Failed to publish or unpublish course");
    }
  };

  const selectCategory = (value) => {
    setFormData({ ...formData, category: value });
  };
  const selectCourseLevel = (value) => {
    setFormData({ ...formData, courseLevel: value });
  };
  // get file
  const selectThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, courseThumbnail: file });
      const fileReader = new FileReader();
      fileReader.onloadend = () => setPreviewThumbnail(fileReader.result);
      fileReader.readAsDataURL(file);
    }
  };
  const handleDelete = async () => {
    try {
      const response = await deleteCourse(id);
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        navigate("/admin/course");
      } else {
        toast.error(
          response?.error?.data?.message || "Failed to delete course"
        );
      }
    } catch (error) {
      toast.error("Failed to delete course");
    }
  };
  useEffect(()=>{
    if(deleteSuccess){
      toast.success(deleteData?.message || "Deleted Successfully..")
    }
    if(deleteError){
      toast.error(error?.deleteData?.message || "Not Deleted")
    }
  },[deleteSuccess,deleteError])

  if (courseByIdloading) return <h1>Loading...</h1>;

  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <div>
          <CardTitle>Basic Course Information</CardTitle>
          <CardDescription>
            Make changes to your course here. Click save when you're done.
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button
            disabled={courseByIdData?.course?.lectures?.length === 0}
            variant="outline"
            onClick={() =>
              publishStatusHandler(
                courseByIdData?.course.isPublished ? "false" : "true"
              )
            }
          >
            {courseByIdData?.course.isPublished ? "Unpublish" : "Publish"}
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            Remove Course
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          <div>
            <Label>Course Title</Label>
            <Input
              type="text"
              placeholder="Ex. Fullstack Developer"
              name="courseTitle"
              value={formData.courseTitle}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label>Sub Title</Label>
            <Input
              type="text"
              placeholder="Ex. Become a fullstack developer from zero to hero"
              name="subTitle"
              value={formData.subTitle}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label>Description</Label>
            <RichTextEditor
              value={formData.description}
              onChange={handleDescriptionChange}
            />
          </div>

          <div className="flex items-center gap-5">
            <div>
              <Label>Category</Label>
              <Select onValueChange={selectCategory}>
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
            <div>
              <Label>Course Level</Label>
              <Select onValueChange={selectCourseLevel}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Course Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Advance">Advance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Price in (INR)</Label>
              <Input
                type="number"
                name="coursePrice"
                value={formData.coursePrice}
                onChange={handleChange}
                placeholder="Enter Price"
              />
            </div>
          </div>
          <div>
            <Label>Thumbnail</Label>
            <Input
              type="file"
              accept="image/*"
              className="w-fit"
              onChange={selectThumbnail}
            />
            {previewThumbnail && (
              <img src={previewThumbnail} className="w-64 h-50" alt="image" />
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => navigate("/admin/course")}>
              Cancel
            </Button>

            <Button onClick={handleSave} disabled={isLoading}>
              {isLoading ? (
                <>
                  {" "}
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait
                </>
              ) : (
                "Save"
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseTab;

const Course = require("../models/courseModel");
const Lecture = require("../models/lectureModle");
const { deleteMedia, uploadMedia, deleteMediaVideo } = require("../utils/Cloudinary");

// create course
const createCourse = async (req, res) => {
  try {
    const { courseTitle, category } = req.body;
    if (!courseTitle || !category) {
      return res.status(401).json({
        message: "Course title and category are required",
        success: true,
      });
    }
    const course = await Course.create({
      courseTitle,
      category,
      creator: req.id,
    });

    return res.status(201).json({
      course,
      message: "Course Created Successfully.",
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create course",
      success: false,
    });
  }
};
 // get all courses which published
 const getPublishedCourse = async(req,res)=>{
    try {
       const courses = await Course.find({isPublished:true}).populate({
        path:"creator",
        select:"name photoUrl"
       })
       if(!courses){
        return res.status(404).json({
          message:"courses not found"
        })
       }
       return res.status(200).json({
         courses,

       })
    } catch (error) {
      return res.status(500).json({
        message: "Failed to get published course",
        success: false,
      });
    }
 }


// get course by admin
const getCreatorCourses = async (req, res) => {
  try {
    const userId = req.id;

    const courses = await Course.find({ creator: userId });
    if (!courses) {
      return res.status(404).json({
        courses: [],
        message: "Courses not found",
      });
    }
    return res.status(201).json({
      courses,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get Courses",
      success: false,
    });
  }
};
// update course

const editCourse = async (req, res) => {
  try {
    const courseId = req.params.id;

    const {
      courseTitle,
      subTitle,
      description,
      category,
      courseLevel,
      coursePrice,
    } = req.body;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        message: "Course Not Found",
        success: false,
      });
    }

    const updateData = {
      courseTitle,
      subTitle,
      description,
      category,
      courseLevel,
      coursePrice,
    };

    // Upload new thumbnail
    if (req.file) {
      const cloudResponse = await uploadMedia(req.file);

      updateData.courseThumbnail = cloudResponse.secure_url;
      updateData.thumbnailPublicId = cloudResponse.public_id;

      // Delete old thumbnail
      if (course.thumbnailPublicId) {
        await deleteMedia(course.thumbnailPublicId);
      }
    }

    const updatedCourse = await Course.findByIdAndUpdate(
      courseId,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      course: updatedCourse,
      message: "Course Updated Successfully",
      success: true,
    });

  } catch (error) {
    console.error("Edit Course Error:", error);

    return res.status(500).json({
      message: "Failed to edit Course",
      success: false,
    });
  }
};

 
const getCourseById = async(req,res)=>{
    try {
        const id = req.params.id
        let course = await Course.findById(id)
        if(!course){
          return res.status(404).json({
            message:"Course Not Found"
          })
        }
      return res.status(200).json({
         course,
         success:true
      })
          
    } catch (error) {
      console.log("getCourse",error)
      return res.status(500).json({
        message: "Failed to get Course by id",
        success: false,
      });
    }
}

// lecture 
const createLecture = async(req,res)=>{
   try {
       const {lectureTitle} = req.body
       const {courseId} = req.params
       
       if(!lectureTitle || !courseId){
           return res.status(400).json({
            message:"LectureTitle is required"
           })
       }
      const lecture = await Lecture.create({lectureTitle})
      const course = await Course.findById(courseId)
       if(course){
         course.lectures.push(lecture._id)
         await course.save();
       }
       return res.status(200).json({
        lecture,
        message:"Lecture Created Successfully..",
        success:true
       })

   } catch (error) {
    return res.status(500).json({
      message: "Failed to create lecture",
      success: false,
    });
   }
}

// getAll lecture 
const getCourseLecture = async (req,res)=>{
   try {
     const {courseId} = req.params
     const course = await Course.findById(courseId).populate("lectures")
      if(!course){
        return res.status(404).json({
          message :"Course not found",
          success : false
        })
      }
      return res.status(201).json({
        lectures:course.lectures,

      })
   } catch (error) {
    return res.status(500).json({
      message: "Failed to get lecture",
      success: false,
    });
   }
}
// edit lecture
     const editLecture = async(req,res)=>{
      try {
         const {lectureTitle,isPreviewFree,videoInfo} = req.body
         const {courseId,lectureId} = req.params
         const lecture = await Lecture.findById(lectureId);
         if(!lecture){
          return res.status(404).json({
            message:"Lecture not found",
            success:false
          })
         }
         //update lecture
         if(lectureTitle) lecture.lectureTitle = lectureTitle;
         if(videoInfo.videoUrl) lecture.videoUrl = videoInfo.videoUrl;
         if(videoInfo.publicId) lecture.publicId = videoInfo.publicId;
        if(isPreviewFree) lecture.isPreviewFree = isPreviewFree

        await lecture.save()

        // ensure course to store lecture
        const course = await Course.findById(courseId)
        if(course && !course.lectures.includes(lecture._id)){
          course.lectures.push(lecture._id)
           await course.save()
        }
        return res.status(200).json({
          message:"Lecture update successfully",
          lecture,
          success:true
        })
      } catch (error) {
        return res.status(500).json({
          message: "Failed to edit lecture",
          success: false,
        });
      }
     }
     // remove
     const removeLecture = async(req,res)=>{
        try {
           const {lectureId} = req.params;
           const lecture = await Lecture.findByIdAndDelete(lectureId);
           // delete lecture video
           if(lecture.publicId){
            await deleteMediaVideo(lecture.publicId)
           }
        // remove the lecture from course refernce
        await Course.updateOne({lectures:lectureId},{$pull:{lectures:lectureId}})
        return res.status(200).json({
          message :"Lecture remove successfully",
          success :true
        })
            
        } catch (error) {
           console.log(error)
           return res.status(500).json({
            message:"Failed to remove lecture",
            success:false
           })
        }
     }
     // getLectureById
     const getLectureById = async(req,res)=>{
        try {
           const {lectureId} = req.params;
           const lecture = await Lecture.findById(lectureId)
           if(!lecture){
            return res.status(404).json({
              message:"lecture not found",
              success:false,
              })
           }
           return res.status(200).json({
            lecture
           })
          
        } catch (error) {
          console.log(error)
          return res.status(500).json({
           message:"Failed to get lecture by id",
           success:false
          })
        }
     }
     // public unpublic course logic
     const togglePublishCourse = async (req, res) => {
      try {
        const { courseId } = req.params;
       
    
        const { publish } = req.query; // true , false
       
        const course = await Course.findById(courseId); // <-- use id, not object
        if (!course) {
          return res.status(404).json({
            message: "Course not found",
            success: false,
          });
        }
    
        // Published status based on the query parameter
        course.isPublished = publish === "true";
        await course.save();
    
        const statusMessage = course.isPublished ? "Published" : "Unpublished";
        return res.status(200).json({
          message: `Course is ${statusMessage}`,
        });
      } catch (error) {
        console.log(error);
        return res.status(500).json({
          message: "Failed to update Status",
          success: false,
        });
      }
    };
    
    // search course

    const searchCourse = async(req,res) =>{
          try {
             const {query="",categories=[],sortByPrice=""} = req.query
            
             // create Search query
             const searchCriteria = {
              isPublished :  true,
              $or:[
                 {courseTitle:{$regex:query,$options:"i"}},
                 {subTitle:{$regex:query,$options:"i"}},
                 {category:{$regex:query,$options:"i"}},
              ]
             }
           // if categories selected
           if(categories.length > 0){
            searchCriteria.category = {$in:categories};
           }

           // define sorting order
           const sortOptions = {};
           if(sortByPrice === "low"){
               sortOptions.coursePrice = 1 ; // sort by price in ascending
           }else if(sortByPrice === "high"){
            sortOptions.coursePrice = -1 // sort by price in descending order
           }

           let courses = await Course.find(searchCriteria).populate({path:"creator",select:"name photoUrl"}).sort(sortOptions);

            return res.status(200).json({
              success:true,
              courses : courses || []
            })
            
          } catch (error) {
            console.log(error)
          }
    }
// delete course
const deleteCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findById(courseId).populate("lectures");
    if (!course) {
      return res.status(404).json({
        message: "Course not found",
        success: false,
      });
    }

    // 1️⃣ Delete all associated lectures (and their videos)
    for (const lecture of course.lectures) {
      if (lecture.publicId) {
        await deleteMediaVideo(lecture.publicId);
      }
      await Lecture.findByIdAndDelete(lecture._id);
    }

    // 2️⃣ Delete course thumbnail if exists
    if (course.courseThumbnail) {
      const publicId = course.courseThumbnail.split("/").pop().split(".")[0];
      await deleteMedia(publicId);
    }

    // 3️⃣ Delete the course itself
    await Course.findByIdAndDelete(courseId);

    return res.status(200).json({
      message: "Course deleted successfully",
      success: true,
    });
  } catch (error) {
    console.log("Delete course error:", error);
    return res.status(500).json({
      message: "Failed to delete course",
      success: false,
    });
  }
};



module.exports = {
  createCourse,
  getCreatorCourses,
  editCourse,
  getCourseById,
  createLecture,
  getCourseLecture,
  removeLecture,
  getLectureById,
  editLecture,
  togglePublishCourse,
  getPublishedCourse,
  searchCourse,
  deleteCourse
  
};

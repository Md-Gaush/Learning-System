const CourseProgress = require("../models/courseProgress");
const Course = require("../models/courseModel");

const getCourseProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.id;

    // step-1 fetch the user Course Progress
    let courseProgress = await CourseProgress.findOne({
      courseId,
      userId,
    }).populate("courseId");
    const courseDetails = await Course.findById(courseId).populate('lectures')
   
    if (!courseDetails) {
      return res.status(404).json({
        messsage: "Course Not found",
        success: false,
      });
    }
    // step-2 if no Progress found , return course details with an empty progress
    if (!courseProgress) {
      return res.status(200).json({
        data: {
          courseDetails,
          progress: [],
          completed: false,
        },
      });
    }
    // step-3 return the user's course progress along with course details

    return res.status(200).json({
      data: {
        courseDetails,
        progress: courseProgress.lectureProgress,
        completed: courseProgress.completed,
      },
    });
  } catch (error) {
    console.log(error);
  }
};

//  view completed
const updateLectureProgress = async (req, res) => {
  try {
    const { courseId, lectureId } = req.params;
    const userId = req.id;

    // fetch or create course progress
    let courseProgress = await CourseProgress.findOne({ courseId, userId });
    // step-2 if no Progress found , return course details with an empty progress
    if (!courseProgress) {
      // if no progress exist, create a new record
      courseProgress = new CourseProgress({
        userId,
        courseId,
        completed: false,
        lectureProgress: [],
      });
    }
    // find the lecture progress in the course progress
    const lectureIndex = courseProgress.lectureProgress.findIndex(
      (lecture) => lecture.lectureId === lectureId
    );
    if (lectureIndex !== -1) {
      // if lecture already exist, update its status
      courseProgress.lectureProgress[lectureIndex].viewed = true;
    } else {
      // Add new lecture progress
      courseProgress.lectureProgress.push({
        lectureId,
        viewed: true,
      });
    }

    // if all lecture is complete
    const lectureProgressLength = courseProgress.lectureProgress.filter(
      (lectureProg) => lectureProg.viewed
    ).length;
    const course = await Course.findById(courseId);
    if (course.lectures.length === lectureProgressLength) {
      courseProgress.completed = true;
    }
    await courseProgress.save();
    return res.status(200).json({
      messsage: "Lecture progress updated successfully..",
    });
  } catch (error) {
    console.log(error);
  }
};
// marks as completed
const markAsCompleted = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.id;

    const courseProgress = await CourseProgress.findOne({ courseId, userId });
    if (!courseProgress) {
      return res.status(404).json({ messsage: "Course progress not founded" });
    }
    courseProgress.lectureProgress.map(
      (lectureProgress) => lectureProgress.viewed === true
    );
    courseProgress.completed = true;
    await courseProgress.save();
    return res.status(200).json({
      messsage: "Course marked as completed",
    });
  } catch (error) {
    console.log(error);
  }
};

// mark as uncompleted

const markAsInCompleted = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.id;

    const courseProgress = await CourseProgress.findOne({ courseId, userId });
    if (!courseProgress) {
      return res.status(404).json({ messsage: "Course progress not founded" });
    }
    courseProgress.lectureProgress.map(
      (lectureProgress) => lectureProgress.viewed === false
    );
    courseProgress.completed = false;
    await courseProgress.save();
    return res.status(200).json({
      messsage: "Course marked as Incompleted",
    });
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  getCourseProgress,
  updateLectureProgress,
  markAsCompleted,
  markAsInCompleted,
};

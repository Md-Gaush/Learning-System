const {createCourse, getCreatorCourses, editCourse, getCourseById, createLecture, getCourseLecture, editLecture, removeLecture, getLectureById, togglePublishCourse, getPublishedCourse, searchCourse, deleteCourse} = require("../controllers/courseController");
const isAuthenticated = require("../middleware/isAuthenticated");
const upload = require("../utils/Multer");


const router = require("express").Router()



router.post("/createCourse",isAuthenticated,createCourse)
router.get("/search",isAuthenticated,searchCourse)
router.get('/publishedcourse',getPublishedCourse)
router.get("/getcreatorCourses",isAuthenticated,getCreatorCourses)
router.put('/:id',isAuthenticated,upload.single('courseThumbnail'),editCourse)
router.get('/:id',isAuthenticated,getCourseById)
router.post('/:courseId/lecture',isAuthenticated,createLecture)
router.get('/:courseId/lecture',isAuthenticated,getCourseLecture)
router.post("/:courseId/lecture/:lectureId/edit",isAuthenticated,editLecture)
router.delete("/lecture/:lectureId",isAuthenticated,removeLecture)
router.get("/lecture/:lectureId",isAuthenticated,getLectureById)
router.put('/:courseId/publish', isAuthenticated, togglePublishCourse)
router.delete('/:courseId', isAuthenticated, deleteCourse);



module.exports = router;
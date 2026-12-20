const router = require("express").Router()
const {register,login, getUserProfile, logout, updateProfile} = require('../controllers/user.controller')
const isAuthenticated = require("../middleware/isAuthenticated")
const upload = require("../utils/Multer")



router.post("/register",register)
router.post("/login",login)
router.get("/logout",logout)
router.get('/profile',isAuthenticated,getUserProfile)
router.put('/profile/update',isAuthenticated,upload.single('profilePhoto'),updateProfile) 



module.exports = router;
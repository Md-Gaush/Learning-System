const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const genrateToken = require("../utils/genrateToken");
const {
  deleteMediaVideo,
  deleteMedia,
  uploadMedia,
} = require("../utils/Cloudinary");

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    // Validate role
    const allowedRoles = ["student", "instructor"];

    if (role && !allowedRoles.includes(role)) {
      return res.status(400).json({
        message: "Invalid role",
        success: false,
      });
    }

    const user = await User.findOne({ email });

    if (user) {
      return res.status(409).json({
        message: "User already exists",
        success: false,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 16);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "student",
    });

    return res.status(201).json({
      message: "User created successfully",
      success: true,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to register",
      success: false,
    });
  }
};

// login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(401).json({
        message: "All fields are required",
        success: false,
      });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Enter Invalid Email and Password",
        success: false,
      });
    }
    const passwordIsMatch = await bcrypt.compare(password, user.password);
    if (!passwordIsMatch) {
      return res.status(400).json({
        message: "Enter Invalid Email and Password",
        success: false,
      });
    }
    genrateToken(res, user, `Welcome back ${user.name}`);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to login",
      success: true,
    });
  }
};

// logout
const logout = async (req, res) => {
  try {
    return res.status(200).cookie("token", "", { maxAge: 0 }).json({
      message: "Logout Successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to logout",
      success: false,
    });
  }
};

// get UserProfile
const getUserProfile = async (req, res) => {
  try {
    const userId = req.id;

    const user = await User.findById(userId).select("-password");

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get profile",
      success: false,
    });
  }
};

// update profile

const updateProfile = async (req, res) => {
  try {
    const userId = req.id;
    const { name } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    let updatedData = {};

    if (name) {
      updatedData.name = name;
    }

    if (req.file) {
      // Upload new image
      const cloudResponse = await uploadMedia(req.file);

      updatedData.photoUrl = cloudResponse.secure_url;

      // Delete old image after successful upload
      if (user.photoUrl) {
        const publicId = user.photoUrl
          .split("/")
          .slice(-2)
          .join("/")
          .split(".")[0];

        await deleteMedia(publicId);
      }
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updatedData,
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });

  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};


module.exports = {
  register,
  login,
  logout,
  getUserProfile,
  updateProfile
};

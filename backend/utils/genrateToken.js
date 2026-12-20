const jwt = require("jsonwebtoken");

const genrateToken = async (res, user, message) => {
  try {
    const token = await jwt.sign({ userId: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });
    return res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000,
      }).json({
        success:true,
        user,
        message
      });
  } catch (error) {
    return res.status(500).json({
        message:"Failed to login",
        success:false
    })
  }
};

module.exports = genrateToken;

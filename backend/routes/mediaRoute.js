
const express = require("express");
const upload = require("../utils/Multer");
const { uploadMedia } = require("../utils/Cloudinary");

const router = express.Router();

router.post(
  "/upload-video",
  upload.single("file"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: "Please upload a video",
          success: false,
        });
      }

      const result = await uploadMedia(req.file);

      return res.status(200).json({
        message: "File uploaded successfully",
        data: result,
        success: true,
      });

    } catch (error) {
      console.log("UPLOAD ERROR:", error);

      return res.status(500).json({
        message: "Error uploading file",
        error: error.message,
        success: false,
      });
    }
  }
);

module.exports = router;

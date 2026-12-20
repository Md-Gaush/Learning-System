
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_KEY,
  api_secret: process.env.CLOUD_SECRET,
});

const uploadMedia = (file) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          resource_type: "auto",
          folder: "courses",
        },
        (error, result) => {
          if (error) {
            return reject(error);
          }

          resolve(result);
        }
      )
      .end(file.buffer);
  });
};

const deleteMedia = async (publicId) => {
  return await cloudinary.uploader.destroy(publicId);
};

const deleteMediaVideo = async (publicId) => {
  return await cloudinary.uploader.destroy(publicId, {
    resource_type: "video",
  });
};

module.exports = {
  uploadMedia,
  deleteMedia,
  deleteMediaVideo,
};

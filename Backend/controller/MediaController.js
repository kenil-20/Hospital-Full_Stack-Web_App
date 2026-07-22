import { Media } from "../models/MediaModel.js";
import cloudinary from "cloudinary";
import { CatchAsyncError } from "../middlewares/CatchAsyncError.js";
import ErrorHandler from "../middlewares/ErrorMiddleware.js";

// ✅ Helper function to convert YouTube URL to embed URL
const convertToEmbedUrl = (url) => {
  if (!url) return url;

  // If it's already an embed URL, return as is
  if (url.includes("youtube.com/embed/")) {
    return url;
  }

  // If it's a youtu.be short URL
  if (url.includes("youtu.be/")) {
    // Extract video ID from youtu.be URL
    let videoId = url.split("youtu.be/")[1];
    // Remove any query parameters
    if (videoId.includes("?")) {
      videoId = videoId.split("?")[0];
    }
    if (videoId.includes("&")) {
      videoId = videoId.split("&")[0];
    }
    return `https://www.youtube.com/embed/${videoId}`;
  }

  // If it's a watch URL
  if (url.includes("watch?v=")) {
    let videoId = url.split("v=")[1];
    if (videoId) {
      // Remove any additional parameters
      const ampersandIndex = videoId.indexOf("&");
      if (ampersandIndex !== -1) {
        videoId = videoId.substring(0, ampersandIndex);
      }
      const questionIndex = videoId.indexOf("?");
      if (questionIndex !== -1) {
        videoId = videoId.substring(0, questionIndex);
      }
      return `https://www.youtube.com/embed/${videoId}`;
    }
  }

  // If it contains youtube but not in a standard format, try to extract
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    const match = url.match(/(?:v=|embed\/|youtu.be\/)([a-zA-Z0-9_-]{11})/);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
  }

  return url;
};

// Upload Video - UPDATED with URL conversion
export const uploadVideo = CatchAsyncError(async (req, res, next) => {
  const { title, description, category, videoUrl } = req.body;

  if (!title) {
    return next(new ErrorHandler("Please provide a title", 400));
  }

  if (!videoUrl) {
    return next(new ErrorHandler("Please provide a video URL", 400));
  }

  // ✅ Convert to embed URL before saving
  const embedUrl = convertToEmbedUrl(videoUrl);

  // Validate it's a proper YouTube URL
  if (
    !embedUrl.includes("youtube.com/embed/") &&
    !embedUrl.includes("youtu.be/")
  ) {
    return next(
      new ErrorHandler("Please provide a valid YouTube video URL", 400),
    );
  }

  const media = await Media.create({
    type: "video",
    title,
    description,
    videoUrl: embedUrl, // ✅ Save the converted embed URL
    category: category || "general",
  });

  res.status(201).json({
    success: true,
    message: "Video uploaded successfully!",
    media,
  });
});

// Upload Before/After Images
export const uploadBeforeAfter = CatchAsyncError(async (req, res, next) => {
  const { title, description, category } = req.body;

  if (!title) {
    return next(new ErrorHandler("Please provide a title", 400));
  }

  if (!req.files || !req.files.beforeImage || !req.files.afterImage) {
    return next(
      new ErrorHandler("Please upload both before and after images", 400),
    );
  }

  const beforeFile = req.files.beforeImage;
  const afterFile = req.files.afterImage;

  // Upload to Cloudinary
  const beforeResult = await cloudinary.v2.uploader.upload(
    beforeFile.tempFilePath,
    {
      folder: "skincare/before",
      width: 800,
      crop: "scale",
    },
  );

  const afterResult = await cloudinary.v2.uploader.upload(
    afterFile.tempFilePath,
    {
      folder: "skincare/after",
      width: 800,
      crop: "scale",
    },
  );

  const media = await Media.create({
    type: "before-after",
    title,
    description,
    beforeImage: {
      public_id: beforeResult.public_id,
      url: beforeResult.secure_url,
    },
    afterImage: {
      public_id: afterResult.public_id,
      url: afterResult.secure_url,
    },
    category: category || "general",
  });

  res.status(201).json({
    success: true,
    message: "Before/After images uploaded successfully!",
    media,
  });
});

// Get All Media
export const getAllMedia = CatchAsyncError(async (req, res, next) => {
  const { type, category } = req.query;
  let filter = {};

  if (type) filter.type = type;
  if (category) filter.category = category;

  const media = await Media.find(filter).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    media: media || [],
  });
});

// Get Single Media
export const getMediaById = CatchAsyncError(async (req, res, next) => {
  const media = await Media.findById(req.params.id);

  if (!media) {
    return next(new ErrorHandler("Media not found", 404));
  }

  res.status(200).json({
    success: true,
    media,
  });
});

// Update Media - UPDATED with URL conversion
export const updateMedia = CatchAsyncError(async (req, res, next) => {
  let media = await Media.findById(req.params.id);

  if (!media) {
    return next(new ErrorHandler("Media not found", 404));
  }

  // ✅ If video URL is being updated, convert it
  if (req.body.videoUrl) {
    req.body.videoUrl = convertToEmbedUrl(req.body.videoUrl);
  }

  media = await Media.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: "Media updated successfully!",
    media,
  });
});

// Delete Media
export const deleteMedia = CatchAsyncError(async (req, res, next) => {
  const media = await Media.findById(req.params.id);

  if (!media) {
    return next(new ErrorHandler("Media not found", 404));
  }

  // Delete from Cloudinary if exists
  if (media.beforeImage?.public_id) {
    await cloudinary.v2.uploader.destroy(media.beforeImage.public_id);
  }
  if (media.afterImage?.public_id) {
    await cloudinary.v2.uploader.destroy(media.afterImage.public_id);
  }

  await media.deleteOne();

  res.status(200).json({
    success: true,
    message: "Media deleted successfully!",
  });
});

// Get Media Stats
export const getMediaStats = CatchAsyncError(async (req, res, next) => {
  const videosCount = await Media.countDocuments({ type: "video" });
  const beforeAfterCount = await Media.countDocuments({ type: "before-after" });

  res.status(200).json({
    success: true,
    stats: {
      videos: videosCount,
      beforeAfter: beforeAfterCount,
      total: videosCount + beforeAfterCount,
    },
  });
});

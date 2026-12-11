
const express = require("express");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Project = require("../models/project");

const router = express.Router();

const uploadDirectory = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Please login first" });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired login session",
    });
  }
}

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, uploadDirectory);
  },
  filename: (req, file, callback) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname).toLowerCase();

    callback(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, callback) => {
    if (file.mimetype.startsWith("image/")) {
      callback(null, true);
    } else {
      callback(new Error("Only image files are allowed"));
    }
  },
});

// Upload a new upcycling project
router.post("/", verifyToken, (req, res, next) => {
  upload.single("photo")(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        message:
          error.code === "LIMIT_FILE_SIZE"
            ? "Image must be smaller than 5 MB"
            : error.message,
      });
    }

    next();
  });
}, async (req, res) => {
  try {
    const { projectName, description } = req.body;

    if (!projectName?.trim() || !description?.trim() || !req.file) {
      return res.status(400).json({
        message: "Project name, description, and photo are required",
      });
    }

    const project = await Project.create({
      user: req.userId,
      projectName: projectName.trim(),
      description: description.trim(),
      photoUrl: `/uploads/${req.file.filename}`,
    });

    res.status(201).json({
      success: true,
      message: "Project uploaded successfully",
      project,
    });
  } catch (error) {
    console.error("Project Upload Error:", error);

    if (req.file) {
      fs.unlink(req.file.path, () => {});
    }

    res.status(500).json({
      message: "Unable to save project",
    });
  }
});

// Get only the logged-in user's projects
router.get("/my-projects", verifyToken, async (req, res) => {
  try {
    const projects = await Project.find({
      user: req.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      projects,
    });
  } catch (error) {
    console.error("Fetch Projects Error:", error);

    res.status(500).json({
      message: "Unable to fetch projects",
    });
  }
});

module.exports = router;

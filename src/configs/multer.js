const cloudinary = require("cloudinary").v2;

const dotenv = require("dotenv");
dotenv.config();

cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
	api_key: process.env.CLOUDINARY_API_KEY,
	api_secret: process.env.CLOUDINARY_API_SECRET,
});

const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

// Set up Cloudinary storage configuration
const storage = new CloudinaryStorage({
	cloudinary: cloudinary,
	params: {
		folder: "uploads",
		allowed_formats: ["jpg", "jpeg", "png", "gif", "pdf", "docx"],
	},
});

const upload = multer({ storage: storage });

module.exports = upload;

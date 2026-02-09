const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");

const { protect } = require("../middleware/authMiddleware");

router.get("/", (req, res) => res.redirect("/blogs"));
router.get("/blogs", blogController.getBlogs);
router.get("/blogs/new", protect, blogController.newBlogForm);
router.post("/blogs", protect, blogController.createBlog);
router.get("/blogs/:id", blogController.showBlog);
router.get("/blogs/:id/edit", protect, blogController.editBlogForm);
router.put("/blogs/:id", protect, blogController.updateBlog);
router.delete("/blogs/:id", protect, blogController.deleteBlog);

module.exports = router;

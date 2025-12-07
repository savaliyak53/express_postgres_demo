import express from "express";
import usersRoutes from "../features/users/users.routes.js";
import postsRoutes from "../features/posts/posts.routes.js";
import commentsRoutes from "../features/comments/comments.routes.js";

const router = express.Router();

router.use("/users", usersRoutes);
router.use("/posts", postsRoutes);
router.use("/comments", commentsRoutes);

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

export default router;

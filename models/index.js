import sequelize from "../config/clients/database.js";
import User from "./User.js";
import Post from "./Post.js";
import Comment from "./Comment.js";

// Define relationships
User.hasMany(Post, { foreignKey: "userId", as: "posts" });
Post.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasMany(Comment, { foreignKey: "userId", as: "comments" });
Comment.belongsTo(User, { foreignKey: "userId", as: "user" });

Post.hasMany(Comment, { foreignKey: "postId", as: "comments" });
Comment.belongsTo(Post, { foreignKey: "postId", as: "post" });

// Test database connection
export const connectDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connection established successfully.");

    // Sync models with database (creates tables if they don't exist)
    await sequelize.sync({ alter: true });
    console.log("✅ Database models synchronized.");

    return sequelize;
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error);
    throw error;
  }
};

export { sequelize, User, Post, Comment };

import sequelize from "../config/clients/database.js";
import User from "./User.js";
import Post from "./Post.js";
import Comment from "./Comment.js";
import UserAddress from "./UserAddress.js";
import Product from "./Products.js";
import Brand from "./BrandId.js";
import Review from "./productReview.js";

// Define relationships
User.hasMany(Post, { foreignKey: "userId", as: "posts" });
Post.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasOne(UserAddress, { foreignKey: "userId", as: "userAddress" });
UserAddress.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasMany(Product, { foreignKey: "userId", as: "products" });
Product.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasMany(Brand, { foreignKey: "createdBy", as: "createdBrands" });
User.hasMany(Brand, { foreignKey: "updatedBy", as: "updatedBrands" });

Brand.belongsTo(User, { foreignKey: "createdBy", as: "createdByUser" });
Brand.belongsTo(User, { foreignKey: "updatedBy", as: "updatedByUser" });

User.hasMany(Review, { foreignKey: "createdBy", as: "createdReviews" });
User.hasMany(Review, { foreignKey: "updatedBy", as: "updatedReviews" });

Review.belongsTo(User, { foreignKey: "createdBy", as: "createdByUser" });
Review.belongsTo(User, { foreignKey: "updatedBy", as: "updatedByUser" });

Product.hasMany(Review, { foreignKey: "productId", as: "reviews" });
Review.belongsTo(Product, { foreignKey: "productId", as: "product" });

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

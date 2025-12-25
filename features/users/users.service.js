import { User, Post, Comment } from "../../models/index.js";

export const getAllUsers = async (query = {}) => {
  const { includePosts, includeComments } = query;

  const include = [];

  if (includePosts === "true") {
    include.push({
      model: Post,
      as: "posts",
      attributes: ["id", "title", "content", "createdAt"],
    });
  }

  if (includeComments === "true") {
    include.push({
      model: Comment,
      as: "comments",
      attributes: ["id", "content", "createdAt"],
    });
  }

  return await User.findAll({
    include,
    order: [["createdAt", "DESC"]],
  });
};

export const getUserById = async (id) => {
  return await User.findByPk(id, {
    include: [
      {
        model: Post,
        as: "posts",
        attributes: ["id", "title", "content", "createdAt"],
      },
      {
        model: Comment,
        as: "comments",
        attributes: ["id", "content", "createdAt"],
      },
    ],
  });
};

export const createUser = async (userData) => {
  return await User.create(userData);
};

export const updateUser = async (id, userData) => {
  const user = await User.findByPk(id);
  if (!user) return null;

  await user.update(userData);
  return user;
};

export const deleteUser = async (id) => {
  const user = await User.findByPk(id);
  if (!user) return null;

  await user.destroy();
  return true;
};

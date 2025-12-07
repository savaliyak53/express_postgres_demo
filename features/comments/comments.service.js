import { Comment, Post, User } from "../../models/index.js";

export const getAllComments = async (query = {}) => {
  const { includeUser, includePost } = query;
  const include = [];

  if (includeUser === "true") {
    include.push({
      model: User,
      as: "user",
      attributes: ["id", "name", "email"],
    });
  }

  if (includePost === "true") {
    include.push({
      model: Post,
      as: "post",
      attributes: ["id", "title", "content"],
    });
  }

  return await Comment.findAll({
    include,
    order: [["createdAt", "DESC"]],
  });
};

export const getCommentById = async (id) => {
  return await Comment.findByPk(id, {
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "email"],
      },
      {
        model: Post,
        as: "post",
        attributes: ["id", "title", "content"],
      },
    ],
  });
};

export const createComment = async (commentData) => {
  return await Comment.create(commentData);
};

export const updateComment = async (id, commentData) => {
  const comment = await Comment.findByPk(id);
  if (!comment) return null;

  await comment.update(commentData);
  return comment;
};

export const deleteComment = async (id) => {
  const comment = await Comment.findByPk(id);
  if (!comment) return null;

  await comment.destroy();
  return true;
};

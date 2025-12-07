import { Post, User, Comment } from "../../models/index.js";

export const getAllPosts = async (query = {}) => {
  const { includeUser, includeComments } = query;
  const include = [];

  if (includeUser === "true") {
    include.push({
      model: User,
      as: "user",
      attributes: ["id", "name", "email"],
    });
  }

  if (includeComments === "true") {
    include.push({
      model: Comment,
      as: "comments",
      attributes: ["id", "content", "createdAt"],
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "name", "email"],
        },
      ],
    });
  }

  return await Post.findAll({
    include,
    order: [["createdAt", "DESC"]],
  });
};

export const getPostById = async (id) => {
  return await Post.findByPk(id, {
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "email"],
      },
      {
        model: Comment,
        as: "comments",
        attributes: ["id", "content", "createdAt"],
        include: [
          {
            model: User,
            as: "user",
            attributes: ["id", "name", "email"],
          },
        ],
      },
    ],
  });
};

export const createPost = async (postData) => {
  return await Post.create(postData);
};

export const updatePost = async (id, postData) => {
  const post = await Post.findByPk(id);
  if (!post) return null;

  await post.update(postData);
  return post;
};

export const deletePost = async (id) => {
  const post = await Post.findByPk(id);
  if (!post) return null;

  await post.destroy();
  return true;
};

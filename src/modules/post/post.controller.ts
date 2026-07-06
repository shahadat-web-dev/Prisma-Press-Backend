import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { postService } from "./post.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status"


// Done
const createPost = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const id = req.user?.id;

  const payload = req.body;

  const result = await postService.createPost(payload, id as string);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.CREATED,
    message: "Post Created Successfully",
    data: result
  });

});


// Done
const getAllPosts = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const query = req.query;
 
  const result = await postService.getAllPosts(query);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Post Retrieved Successfully",
    data : result.data,
      meta : result.meta
  });
});


// Done
const getPostById = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const postId = req.params.postId;

  if (!postId) {
    throw new Error("Post Id Required In Params")
  }

  const result = await postService.getPostById(postId as string);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Post Retrieved Successfully",
    data: result
  });

});


// Done
const updatePost = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const authorId = req.user?.id;
  const isAdmin = req.user?.role === "ADMIN";
  const postId = req.params.postId;
  const payload = req.body;

  if (!postId) {
    throw new Error("Post Id Required In Params")
  }

  const result = await postService.updatePost(postId as string, payload, authorId as string, isAdmin);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Post Updated Successfully",
    data: result
  });

});


// Done
const deletePost = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const authorId = req.user?.id;
  const isAdmin = req.user?.role === "ADMIN";
  const postId = req.params.postId;

  if (!postId) {
    throw new Error("Post Id Required In Params")
  }

  await postService.deletePost(postId as string, authorId as string, isAdmin);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Post Deleted Successfully",
    data: null
  });

});


// Done
const getPostsStatus = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const result = await postService.getPostsStatus();

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Post Stats Retrieved Successfully",
    data: result
  });

});


// Done
const getMyPosts = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const authorId = req.user?.id;

  const result = await postService.getMyPosts(authorId as string);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "My Post Retrieved Successfully",
    data: result
  });

});


export const postController = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
  getPostsStatus,
  getMyPosts
};
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { commentService } from "./comment.service";
import { sendResponse } from "../../utils/sendResponse";
import httpstatus from "http-status"



// Done
const createComment = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const id = req.user?.id;
  const payload = req.body;

  const result = await commentService.createComment(payload, id as string);

  sendResponse(res, {
    success: true,
    statusCode: httpstatus.CREATED,
    message: "Comment Created Successfully",
    data: result
  });

});


// Done
const getCommentByAuthorId = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const { authorId } = req.params;
  const result = await commentService.getCommentByAuthorId(authorId as string)
  sendResponse(res, {
    success: true,
    statusCode: httpstatus.OK,
    message: "Comments retrieved successfully",
    data: result
  });
});


// Done
const getCommentBypostId = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const { postId } = req.params;
  const result = await commentService.getCommentByCommentId(postId as string)
  sendResponse(res, {
    success: true,
    statusCode: httpstatus.OK,
    message: "Comments retrieved successfully",
    data: result
  });
});


// Done
const updateComment = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const user = req.user;
  const { commentId } = req.params;
  const authorId = user?.id as string;
  const payload = req.body;
  const result = await commentService.updateComment(commentId as string, payload, authorId)
  sendResponse(res, {
    success: true,
    statusCode: httpstatus.OK,
    message: "Comments Updated successfully",
    data: result
  });
});


// Done
const deleteComment = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const user = req.user;
  const { commentId } = req.params;
  const authorId = user?.id as string;
  const result = await commentService.deleteComment(commentId as string, authorId)
  sendResponse(res, {
    success: true,
    statusCode: httpstatus.OK,
    message: "Comments Deleted successfully",
    data: result
  });
});


// Done
const moderateComment = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
 const { id } = req.params;

    const result = await commentService.moderateComment(id as string, req.body);

    res.status(200).json({
      success: true,
      message: "Comment moderated successfully",
      data: result,
    });
});



export const commentController = {
  createComment,
  getCommentByAuthorId,
  getCommentBypostId,
  updateComment,
  deleteComment,
  moderateComment
};

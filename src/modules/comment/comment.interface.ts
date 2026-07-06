import { CommentSatus } from "../../../generated/prisma/enums";

export interface ICreateCommentPayload {
  content: string;
  postId: string;
  authorId: string;
}

export interface IUpdateCommentPayload {
  content?: string,
  status?: CommentSatus
}

export interface IModerateCommentPayload {
  status: CommentSatus
}
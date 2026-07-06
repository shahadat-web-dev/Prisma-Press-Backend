import { prisma } from "../../lib/prisma";
import { ICreateCommentPayload, IModerateCommentPayload, IUpdateCommentPayload } from "./comment.interface";


// Done
const createComment = async (payload: ICreateCommentPayload, userId: string) => {
  const result = await prisma.comment.create({
    data: {
      ...payload,
      authorId: userId
    }
  });
  return result;
};


// Done
const getCommentByAuthorId = async (authorId: string) => {
  const comments = await prisma.comment.findMany({
    where: {
      authorId
    },
    orderBy: {
      createdAt: "desc"
    },
    include: {
      post: {
        select: {
          id: true,
          title: true
        }
      }
    }
  });
  return comments;
};

// Done
const getCommentByCommentId = async (postId: string) => {
  const comment = await prisma.comment.findMany({
    where: {
     postId
    }
  });
  return comment;
};


// Done
const updateComment = async (commentId: string, data: IUpdateCommentPayload, authorId: string) => {
  const commentData = await prisma.comment.findFirstOrThrow({
    where: {
      id: commentId,
      authorId
    },
    select: {
      id: true
    }
  });

  const comment = await prisma.comment.update({
    where: {
      id: commentData.id
    },
    data
  });
  return comment
};


// Done
const deleteComment = async (commentId: string, authorId: string) => {
  const commentData = await prisma.comment.findFirstOrThrow({
    where: {
      id: commentId,
      authorId
    },
    select: {
      id: true
    }
  });


  const comment = await prisma.comment.delete({
    where: {
      id: commentData.id
    }
  });
  return null;
};


// Done
const moderateComment = async (id: string, data: IModerateCommentPayload) => {
  const commentData = await prisma.comment.findFirstOrThrow({
    where: {
      id
    },
    select: {
      id: true,
      status: true
    }
  });

  if(commentData.status === data.status){
    throw new Error(`Your provided status (${data.status}) is already up to date.`)
  }

  const comment = await prisma.comment.update({
    where : {
      id
    },
    data
  });
  return comment;
};



export const commentService = {
  createComment,
  getCommentByAuthorId,
  getCommentByCommentId,
  updateComment,
  deleteComment,
  moderateComment
};
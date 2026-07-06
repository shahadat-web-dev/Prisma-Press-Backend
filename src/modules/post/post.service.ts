import { CommentSatus, PostStatus } from "../../../generated/prisma/enums";
import { PostWhereInput } from "../../../generated/prisma/models";
import { prisma } from "../../lib/prisma";
import { ICreatePostPayload, IPostQuery, IUpdatePostPayload } from "./post.interface";

// Done
const createPost = async (payload: ICreatePostPayload,
  userId: string) => {
  const user = await prisma.user.findUniqueOrThrow({
    where: {
      id: userId
    },
    include : {
      subscription : true
    }
  });

  if(payload.idPremium && user.subscription?.status !== "ACTIVE"){
    throw new Error("You are not a premium user. so you can not careate Premium content");
  }

  const result = await prisma.post.create({
    data: {
      ...payload,
      authorId: userId
    }
  });
  return result;
};




// Done
const getAllPosts = async (query: IPostQuery) => {
  const limit = query.limit ? Number(query.limit) : 10;
  const page = query.page ? Number(query.page) : 1;
  const skip = (page - 1) * limit;
  const sortBy = query.sortBy ? query.sortBy : "createdAt";
  const sortOrder = query.sortOrder ? query.sortOrder : "desc";

  const tags = query.tags ? JSON.parse(query.tags as string) : null;
  const tagsArray = Array.isArray(tags) ? tags : [];



  const andConditions: PostWhereInput[] = [];


  if (query.searchTerm) {
    andConditions.push({
      OR: [
        {
          title: {
            contains: query.searchTerm,
            mode: "insensitive"
          }
        },
        {
          content: {
            contains: query.searchTerm,
            mode: "insensitive"
          }
        }
      ]
    })
  }

  if (query.title) {
    andConditions.push({
      title: query.title
    })
  }

  if (query.content) {
    andConditions.push({
      content: query.content
    })
  }

  if (query.authorId) {
    andConditions.push({
      authorId: query.authorId
    })
  }

  if (query.isFeatured) {
    andConditions.push({
      isFeatured: Boolean(query.isFeatured)
    })
  }

  if (query.tags) {
    andConditions.push({
      tags: {
        hasSome: tagsArray
      }
    })
  }

  if (query.status) {
    andConditions.push({
      status: query.status
    })
  }


  andConditions.push({
    isPremium: false
  });


  const posts = await prisma.post.findMany(

    {
      //TODO ---> daynamic serching , filtering

      where: {
        AND: andConditions
      },


      //TODO ---> daynamic pagination and sorting
      take: limit,
      skip: skip,


      // sortBy : sortOrder
      orderBy: {
        [sortBy]: sortOrder
      },

      include: {
        author: {
          omit: {
            password: true
          }
        },
        comments: true
      }
    }
  );

  const totalPostCount = await prisma.post.count({
    where : {
      AND : andConditions
    }
  });

  return {
    data : posts,
    meta : {
      page : page,
      limit : limit,
      total : totalPostCount,
      totalPages : Math.ceil(totalPostCount / limit)
    }
  }
  
};



// Done
const getPostById = async (postId: string) => {

  // await prisma.post.update({
  //     where: {
  //       id: postId
  //     },
  //     data: {
  //       views: {
  //         increment: 1
  //       }
  //     }
  //   });

  // throw new Error("Fake Error")

  // const post = await prisma.post.findUniqueOrThrow({
  //   where: {
  //     id: postId
  //   },
  //   include: {
  //     author: {
  //       omit: {
  //         password: true
  //       }
  //     },
  //     comments: {
  //       where: {
  //         status: CommentSatus.APPROVED
  //       },
  //       orderBy: {
  //         createdAt: "desc"
  //       }
  //     },
  //     _count: {
  //       select: {
  //         comments: true
  //       }
  //     }
  //   }
  // });

  // return post;

  const transactionResult = await prisma.$transaction(

    async (tx) => {
      await tx.post.update({
        where: {
          id: postId
        },
        data: {
          views: {
            increment: 1
          }
        }
      });

      // throw new Error("Fake Error")

      const post = await tx.post.findFirstOrThrow({
        where: {
          id: postId,
          isPremium: false
        },
        include: {
          author: {
            omit: {
              password: true
            }
          },
          comments: {
            where: {
              status: CommentSatus.APPROVED
            },
            orderBy: {
              createdAt: "desc"
            }
          },
          _count: {
            select: {
              comments: true
            }
          }
        }
      });
      return post;
    }
  );

  return transactionResult;

};



// Done
const updatePost = async (postId: string, payload: IUpdatePostPayload, authorId: string, isAdmin: boolean) => {

  const post = await prisma.post.findUnique({
    where: {
      id: postId
    }
  });

  if (!isAdmin && post?.authorId !== authorId) {
    throw new Error("You are not the owner of this post!")
  };

  const result = await prisma.post.update({
    where: {
      id: postId
    },
    data: payload,
    include: {
      author: {
        omit: {
          password: true
        }
      },
      comments: true
    }
  });

  return result;
};



// Done
const deletePost = async (postId: string, authorId: string, isAdmin: boolean) => {

  const post = await prisma.post.findUnique({
    where: {
      id: postId
    }
  });

  if (!isAdmin && post?.authorId !== authorId) {
    throw new Error("You are not the owner of this post!")
  };

  await prisma.post.delete({
    where: {
      id: postId
    }
  });

};


// Done
const getPostsStatus = async () => {

  const transactionResult = await prisma.$transaction(
    async (tx) => {

      const [
        totalPosts,
        totalPublishedPosts,
        totalDraftPosts,
        totalArchivedPosts,
        totalComments,
        totalApprovedComments,
        totalRejectedComments,
        totalPostViewsAggregate

      ] = await Promise.all([
        await tx.post.count(),
        await tx.post.count({
          where: {
            status: PostStatus.PUBLISHED
          }
        }),
        await tx.post.count({
          where: {
            status: PostStatus.DRAFT
          }
        }),
        await tx.post.count({
          where: {
            status: PostStatus.ARCHIVED
          }
        }),
        await tx.post.count(),
        await tx.comment.count({
          where: {
            status: CommentSatus.APPROVED
          }
        }),
        await tx.comment.count({
          where: {
            status: CommentSatus.REJECT
          }
        }),
        await tx.post.aggregate({
          _sum: {
            views: true
          }
        })
      ]);
      return {
        totalPosts,
        totalPublishedPosts,
        totalDraftPosts,
        totalArchivedPosts,
        totalComments,
        totalApprovedComments,
        totalRejectedComments,
        totalPostViews: totalPostViewsAggregate._sum.views
      }
    }
  );
  return transactionResult;
};


// Done
const getMyPosts = async (authorId: string) => {

  const result = await prisma.post.findMany({
    where: {
      authorId
    },
    orderBy: {
      createdAt: "desc"
    },
    include: {
      comments: true,
      author: {
        omit: {
          password: true
        }
      },
      _count: {
        select: {
          comments: true
        }
      }
    }
  });

  return result;
};



export const postService = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
  getPostsStatus,
  getMyPosts
};


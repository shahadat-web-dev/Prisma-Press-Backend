import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { Role } from "../../../generated/prisma/enums";
import { postController } from "./post.controller";


const router = Router();


// Done
router.post("/",
  auth(Role.USER, Role.ADMIN, Role.AUTHOR),
  postController.createPost
);

// Done
router.get("/", postController.getAllPosts);


// Done
router.get("/stats",
  auth(Role.ADMIN),
  postController.getPostsStatus
);


// Done
router.get("/my-posts",
  auth(Role.AUTHOR, Role.ADMIN, Role.USER),
  postController.getMyPosts
);


// Done
router.get("/:postId", postController.getPostById);


// Done
router.patch("/:postId",
  auth(Role.USER, Role.ADMIN, Role.AUTHOR),
  postController.updatePost
);


// Done
router.delete("/:postId",
  auth(Role.USER, Role.ADMIN, Role.AUTHOR),
  postController.deletePost
);



export const postRoutes = router;
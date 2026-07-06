import { Router } from "express";
import { subscriptionController } from "./subscription.controller";
import { auth } from "../../middlewares/auth";
import { Role } from "../../../generated/prisma/enums";


const router = Router();


// checkout
router.post(
  "/checkout",
  auth(Role.USER, Role.ADMIN, Role.AUTHOR),
  subscriptionController.createCheckoutSession
);

// webhook
router.post("/webhook", subscriptionController.handleWebhook);


// status
router.get(
  "/status" ,
  auth(Role.ADMIN,Role.USER,Role.AUTHOR),
   subscriptionController.getSubscripionStatus);




export const subscriptionRoutes = router;
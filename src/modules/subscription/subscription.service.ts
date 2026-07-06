import config from "../../config";
import { prisma } from "../../lib/prisma";
import stripe from "../../lib/stripe";

import { handleChangeSubscription, handlecheckoutCompleted } from "./subscription.utils";



const createCheckoutSession = async (userId: string) => {
  // ১. ইউজার ডাটা চেক করুন (কোনো ট্রানজেকশন ছাড়া)
  const user = await prisma.user.findFirstOrThrow({
    where: {
      id: userId
    },
    include: {
      subscription: true
    }
  });


  // old subscriber
  let stripeCustomerId = user.subscription?.stripeCustomerId;

  
  if (!stripeCustomerId) {
    // new subscriber
    const customer = await stripe.customers.create({
      email: user.email,
      name: user.name,
      metadata: { userId: user.id }
    });
    stripeCustomerId = customer.id;
  }

  // ২. স্ট্রাইপ সেশন তৈরি করুন
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price: config.stripe_product_Price_id,
        quantity: 1
      }
    ],
    mode: "subscription",
    customer: stripeCustomerId,
    payment_method_types: ["card"],
    success_url: `${config.app_url}/premium?success=true`,
    cancel_url: `${config.app_url}/payment?success=false`,
    metadata: { userId: user.id }
  });

  // সরাসরি পেমেন্ট ইউআরএল রিটার্ন করুন
  return {
    paymentUrl: session.url
  };
};


// 
const handleWebhook = async (payload: Buffer, signature: string) => {
  const endpointSecret = config.stripe_webhook_secret
  const event = stripe.webhooks.constructEvent(
    payload,
    signature,
    endpointSecret
  );

  // Handle the event
  switch (event.type) {

    case 'checkout.session.completed':
      await handlecheckoutCompleted(event.data.object);
      break;

  // stripe trigger customer.subscription.updated

    case 'customer.subscription.updated':
      await handleChangeSubscription(event.data.object);
      break;


      // stripe subscriptions cancel -> stripeSubscriptionId


    case 'customer.subscription.deleted':
      await handleChangeSubscription(event.data.object);
      break;


    default:
      // Unexpected event type
      console.log(`No events matched. Unhandled event type ${event.type}.`);
      break;
  }
};


const getSubscripionStatus = async(userId : string) =>{
   const isSubscriptionExist = await prisma.subscription.findFirstOrThrow({
      where : {
        userId
      }
   });


   const isActive = isSubscriptionExist.status === "ACTIVE" && isSubscriptionExist.currentPeriodEnd && new Date(isSubscriptionExist.currentPeriodEnd) > new Date();

   return {
    status : isSubscriptionExist.status,
    isSubscribed : isActive,
    currentPeriodEnd : isSubscriptionExist.currentPeriodEnd
   }
};







export const subscriptionServices = {
  createCheckoutSession,
  handleWebhook,
  getSubscripionStatus
};
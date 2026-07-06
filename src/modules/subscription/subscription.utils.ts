import Stripe from "stripe";
import stripe from "../../lib/stripe";
import { prisma } from "../../lib/prisma";
import { SubscriptionStatus } from "../../../generated/prisma/enums";

// 🎯 ১. এই ফাংশনটি ঠিক করা হয়েছে (সরাসরি payload থেকে current_period_end নেওয়া হয়েছে)
export const getPeriodEnd = (payload: any) => {
  const currentPeriodEndInSeconds = payload?.current_period_end;

  if (!currentPeriodEndInSeconds) {
    return new Date(); // সেফটি ব্যাকআপ
  }

  const currentPeriodEnd = new Date(currentPeriodEndInSeconds * 1000);
  return currentPeriodEnd;
};

export const handlecheckoutCompleted = async (session: Stripe.Checkout.Session) => {
  const userId = session.metadata?.userId;
  const stripeCustomerId = session.customer as string;
  const stripeSubscriptionId = session.subscription as string;

  if (!userId || !stripeSubscriptionId || !stripeCustomerId) {
    console.log("❌ Webhook Error: Missing values For Creating checkout Session");
    return;
  }

  const stripeSubscription = await stripe.subscriptions.retrieve(stripeSubscriptionId);
  const currentPeriodEnd = getPeriodEnd(stripeSubscription);

  console.log(`🚀 Attempting to save subscription for user: ${userId}`);

  // 🎯 ২. এখানে "ACTIVE" স্ট্রিং পরিবর্তন করে SubscriptionStatus.ACTIVE করা হয়েছে
  await prisma.subscription.upsert({
    where: {
      userId
    },
    create: {
      userId,
      stripeCustomerId,
      stripeSubscriptionId,
      status: SubscriptionStatus.ACTIVE, 
      currentPeriodEnd,
    },
    update: {
      stripeCustomerId,
      stripeSubscriptionId,
      status: SubscriptionStatus.ACTIVE, 
      currentPeriodEnd
    }
  });

  console.log("✅ Subscription successfully saved/updated in database!");
};

export const handleChangeSubscription = async (payload: Stripe.Subscription) => {
  const stripeSubscriptionId = payload.id;

  const status =
    (payload.status === "active" || payload.status === "trialing") 
      ? SubscriptionStatus.ACTIVE 
      : payload.status === "canceled" 
        ? SubscriptionStatus.CANCELED 
        : SubscriptionStatus.EXPIRED;

  const currentPeriodEnd = getPeriodEnd(payload);

  const isSubscriptionExist = await prisma.subscription.findUnique({
    where: {
      stripeSubscriptionId
    }
  });

  if (!isSubscriptionExist) {
    console.log(`Webhook : No subscription found for subscription id : ${stripeSubscriptionId}`);
    return;
  }

  await prisma.subscription.update({
    where: {
      stripeSubscriptionId
    },
    data: {
      status,
      currentPeriodEnd
    }
  });
  
  console.log(`🔄 Subscription status updated to: ${status}`);
};
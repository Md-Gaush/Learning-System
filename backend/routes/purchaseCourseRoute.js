const { createCheckoutSession, getCourseDetailWithPurchase, getAllPurchasedCourse, stripeWebhook } = require("../controllers/coursePurchase");
const isAuthenticated = require("../middleware/isAuthenticated");
const express = require("express");
const router = require("express").Router()

router.post("/checkout/create-checkout-session",isAuthenticated,createCheckoutSession) 
router.post("/webhook", express.raw({ type: "application/json" }),  stripeWebhook);
router.get("/course/:courseId/detail-with-status",isAuthenticated,getCourseDetailWithPurchase)
 router.get('/',isAuthenticated,getAllPurchasedCourse)

module.exports = router;

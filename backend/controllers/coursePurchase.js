const Course = require('../models/courseModel');
const CoursePurchase = require('../models/purchaseCourseModel');
const User = require('../models/userModel');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const createCheckoutSession = async (req, res) => {
  try {
    const userId = req.id;
    const { courseId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course Not Found", success: false });
    }

    // ✅ Create Purchase with temporary paymentId
    const coursePurchase = await CoursePurchase.create({
      courseId,
      userId,
      amount: course.coursePrice,
      status: "pending",
      paymentId: "temp"
    });

    // ✅ Create Stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: { name: course.courseTitle, images: [course.courseThumbnail] },
            unit_amount: course.coursePrice * 100
          },
          quantity: 1
        }
      ],
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/course-progress/${courseId}`,
      cancel_url: `${process.env.FRONTEND_URL}/courseDetails/${courseId}`,
      metadata: { courseId, userId },
     
    });

    // ✅ Update paymentId now that we have session id
    coursePurchase.paymentId = session.id;
    await coursePurchase.save();

    return res.status(200).json({ success: true, url: session.url });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error", success: false });
  }
};


// webhook stripe
const stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);

  } catch (err) {
    console.log(" Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    

    try {
      const purchase = await CoursePurchase.findOne({ paymentId: session.id });
    

      if (!purchase) {
        return res.status(400).json({ message: "Purchase not found" });
      }

      purchase.status = "completed";
      await purchase.save();

      
    } catch (err) {
      console.log(" Error updating purchase:", err.message);
    }
  }

  res.status(200).send("Webhook received");
};
  // get complete courses

  const getCourseDetailWithPurchase = async(req,res)=>{
      try {
        const {courseId} = req.params;
        const userId = req.id;
        const course = await Course.findById(courseId).populate({path:"creator"}).populate({path:"lectures"});
           const purchased = await CoursePurchase.findOne({userId,courseId})
          if(!course){
            return res.status(404).json({message:"course not found!"})
          }

       return res.status(200).json({
        course,
        purchased: !!purchased //true if purched otherwise false
       })

      } catch (error) {
        console.log(error)
      }
  }
  
 const getAllPurchasedCourse = async(req,res)=>{
    try {
      const purchasedCourse = await CoursePurchase.find({status:"completed"}).populate("courseId")
      if(!purchasedCourse){
        return res.status(404).json({
          purchasedCourse:[]
        })
      }
      return res.status(200).json({
        purchasedCourse,
      })
    } catch (error) {
      console.log(error)
    }
 }
  


module.exports = {
    createCheckoutSession,
    stripeWebhook,
    getCourseDetailWithPurchase,
    getAllPurchasedCourse 
}
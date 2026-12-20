const express = require("express");
const app = express();
require("dotenv").config();
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDb = require("./database/dbConnection");


// Routes
const userRoute = require("./routes/userRoute");
const courseRoute = require("./routes/courseRoute");
const mediaRoute = require("./routes/mediaRoute");
const purchaseRoute = require("./routes/purchaseCourseRoute");
const progressRoute = require("./routes/courseProgressRoute");



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ✅ Configure CORS properly
app.use(
  cors({
    origin: ["http://localhost:5173","https://lms-system-theta.vercel.app"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ✅ Mount routes
app.use("/user", userRoute);
app.use("/course", courseRoute);
app.use("/media", mediaRoute);
app.use("/purchase", purchaseRoute);
app.use("/progress", progressRoute);


app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is ready"
  });
});

// ✅ Start server
const port = process.env.PORT ;
app.listen(port, () => {
  console.log("🚀 Server running on", port);
  connectDb();
});

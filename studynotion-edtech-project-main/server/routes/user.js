// Import the required modules
const express = require("express")
const router = express.Router()


// Import the required controllers and middleware functions
const {
  login,
  signup,
  sendotp,
  changePassword,
} = require("../controllers/Auth")
const {
  resetPasswordToken,
  resetPassword,
} = require("../controllers/resetPassword")

const { auth } = require("../middleware/auth")

const {rateLimit} = require("express-rate-limit")

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  message: { success: false, message: "Too many requests, try again later" },
})
// Routes for Login, Signup, and Authentication

// ********************************************************************************************************
//                                      Authentication routes
// ********************************************************************************************************

// Route for user login
router.post("/login", authLimiter, login)

// Route for user signup
router.post("/signup", authLimiter, signup)

// Route for sending OTP to the user's email
router.post("/sendotp", authLimiter, sendotp)

// Route for Changing the password
router.post("/changepassword", auth, changePassword)

// ********************************************************************************************************
//                                      Reset Password
// ********************************************************************************************************

// Route for generating a reset password token
router.post("/reset-password-token", authLimiter, resetPasswordToken)

// Route for resetting user's password after verification
router.post("/reset-password", authLimiter, resetPassword)

// Export the router for use in the main application
module.exports = router

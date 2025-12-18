const express = require("express")
const router = express.Router()
const authenticateUser = require("../middleware/authentication")

const rateLimit = require("express-rate-limit")
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: {
    msg: "Too many requests from this IP, please try again after a 15 minute break",
  },
})

const { register, login, updateUser } = require("../controllers/auth")
router.post("/register", limiter, register)
router.post("/login", limiter, login)
router.patch("/updateUser", authenticateUser, updateUser)
module.exports = router

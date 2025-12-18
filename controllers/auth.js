const { BadRequestError, UnauthenticatedError } = require("../errors")
const User = require("../models/User")
const { StatusCodes } = require("http-status-codes")
const jwt = require("jsonwebtoken")

const register = async (req, res) => {
  const user = await User.create({ ...req.body })

  const token = user.createJWT()

  res.status(StatusCodes.CREATED).json({
    user: {
      email: user.email,
      name: user.name,
      lastName: user.lastName,
      location: user.location,
      token,
    },
  })
}

const login = async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    throw new BadRequestError("Please provide email and password")
  }

  const user = await User.findOne({ email })

  if (!user) {
    throw new UnauthenticatedError("Invalid Credentials")
  }

  const isPasswordCorrect = await user.comparePassword(password)
  if (!isPasswordCorrect) {
    throw new UnauthenticatedError("Invalid Credentials")
  }

  const token = user.createJWT()
  res.status(StatusCodes.OK).json({
    user: {
      email: user.email,
      name: user.name,
      lastName: user.lastName,
      location: user.location,
      token,
    },
  })
}

const updateUser = async (req, res) => {
  console.log(req.body)
  console.log(req.user)
  const { name, email, lastName, location } = req.body

  if (!name || !email || !lastName || !location) {
    throw new BadRequestError("Please provide all values")
  }

  const user = await User.findOne({ _id: req.user.userId })

  user.name = name
  user.email = email
  user.lastName = lastName
  user.location = location

  await user.save()

  const token = user.createJWT()

  res.status(StatusCodes.OK).json({
    user: {
      email: user.email,
      name: user.name,
      lastName: user.lastName,
      location: user.location,
      token,
    },
  })
}

module.exports = {
  register,
  login,
  updateUser,
}

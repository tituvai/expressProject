const express = require('express')
const signupController = require('../../../controllers/singupController')
const router = express.Router()

router.post("/singup", signupController)


module.exports = router

// http://localhost:4000/api/v1/auth/singup
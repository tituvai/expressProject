const express = require('express')
const router = express.Router()
const authSignup = require("./auth/registration")
const authLogin = require("./auth/logoin")
const shopProduct = require('./shop/product')

router.use(express.json())

router.use('/auth', authSignup)
router.use('/auth', authLogin)
router.use('/shop', shopProduct)


module.exports = router
const express = require('express')
const router = express.Router()

router.post("/login", (req, res)=>{
    res.send({
        name : "kabo Sarkar",
        email: "kabo@gmail.com",
        phone: "01761110819",
        password: '123456'
    })
})


module.exports = router

// http://localhost:4000/api/v1/auth/login
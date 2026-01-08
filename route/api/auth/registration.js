const express = require('express')
const router = express.Router()

router.post("/singup", (req, res)=>{
    res.send({
        name : "Titu Sarkar",
        email: "titu17940@gmail.com",
        phone: "01761110819",
        password: '123456'
    })
})


module.exports = router

// http://localhost:4000/api/v1/auth/singup
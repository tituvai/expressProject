const express = require('express')
const router = express.Router()

router.get("/product", (req, res)=>{
    res.send({
        title : "Jacket",
        slug: "jacket-19",
        price: "2,897",
        discount: '5%',
        image:"https://easyfashion.com.bd/wp-content/uploads/2025/11/3Y2A2499-Edit-Edit-800x1067.webp"
    })
})


module.exports = router


// http://localhost:4000/api/v1/shop/product
const emailValidation = require("../helpers/emailValidation")
const userSchema = require("../model/userSchema")

function signupController(req, res) {
   const {fristName , lestName , email , password} = req.body

   if(!fristName || !lestName){
   return res.json("neme required")
   }
   if(!email){
   return res.json("email required")
   }
   if(!password){
   return res.json("password required")
   }
   if(!emailValidation(email)){
   return res.json("email formate required")
   }

   const user = userSchema({
    fristName,
    lestName,
    email,
    password
   })
user.save()

res.json(user)
}



module.exports= signupController


const mongoose = require('mongoose');
require('dotenv').config()

function dbConnection(){
    // DB cannaction
mongoose.connect(process.env.DB_URL)
  .then(() => console.log('Connected!')); 

// DB cannaction 
}

module.exports = dbConnection
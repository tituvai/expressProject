const express = require('express')
const dbConnection = require('./database/dbConnection')
const router = require('./route')
const app = express()
const port = 4000


app.get('/', (req, res) => {
  res.send('Hello World!')
})

dbConnection()
app.use(router)
app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})

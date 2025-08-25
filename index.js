require('dotenv').config()
console.log("Coffee");
const express = require('express')
const app = express()
const port = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter', (req , res) => {
    res.send("smarth")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

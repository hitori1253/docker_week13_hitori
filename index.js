const express = require('express')
const app = express()
const port = 142

app.get('/', (req, res) => {
  res.send('อยากกลับบ้าน')
})

app.listen(port, () => {
  console.log(`จะได้กลับยัง http://localhost:${port}`)
})
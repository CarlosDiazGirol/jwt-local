const express = require('express')
const app = express()
const PORT = 3000
const bookRoutes = require('./routes/bookRoutes')
const authRoute = require('./routes/authRoute')

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Funciona perfectamente')
})

app.use(bookRoutes)
app.use(authRoute)




app.listen(PORT, () => console.log(`El servidor está escuchando en el puerto http://localhost:${PORT}`))
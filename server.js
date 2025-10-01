const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./src/config/db.js')
const errorHandler = require('./src/middlewares/errorHandler.js')

dotenv.config()

connectDB()

const app = express()

app.use(express.json())

const healthRoute = require('./src/routes/healthRoute.js')
const userRoutes = require('./src/routes/userRoute.js')
const postRoutes = require('./src/routes/postRoute.js')
const commentRoutes = require('./src/routes/commentRoute.js')

app.use('/', healthRoute)
app.use('/users', userRoutes)
app.use('/posts', postRoutes)
app.use('/comments', commentRoutes)


app.use(errorHandler)

const PORT = process.env.PORT

const server = app.listen(PORT, console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`))

process.on('unhandledRejection', (err, promise) => {
  console.error(`Error: ${err.message}`);
  server.close(() => process.exit(1))
})
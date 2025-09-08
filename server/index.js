import express from 'express'
import cors from 'cors'
import todoRouter from './routers/todoRouter.js'
import userRouter from './routers/userRouter.js'
import dotenv from 'dotenv'

dotenv.config()

const port = process.env.PORT
const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

// Routes
app.use('/', todoRouter)
app.use('/user', userRouter)

// Error handling middleware
app.use((err, req, res, next) => {
    const statusCode = err.status || 500
    res.status(statusCode).json({
        error: {
            message: err.message,
            status: statusCode
        }
    })
})

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})
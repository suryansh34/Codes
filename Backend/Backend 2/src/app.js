import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express()

// cors and cookie are used after app is made

app.use(cors({
    // configuring cors with production level 
    origin: process.env.CORS_ORIGIN,
    credentials:true
}))

app.use(express.json({
    // we are not using body-parser because it is not required in newer version
    // we will be seeing middlewares such as multer 
    limit:"10kb"
}))

// configuration for url encoding
app.use(express.urlencoded({
    extended:true,
    limit:"10kb",
}))
// for public folder
app.use(express.static("public"))
// for accessing and setting cookies of user 
app.use(cookieParser())


// routes
// routes import this way 
import userRouter from './routes/user.routes.js'

// routes declaration 
// not app.get()
app.use("/api/v1/users",userRouter)

// http://localhost:8000/api/users

/*
 app.use("/users",userRouter)
http://localhost:8000/users/register
http://localhost:8000/users/login
*/

export {app}
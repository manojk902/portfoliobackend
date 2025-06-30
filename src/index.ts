import express from 'express'
import http from 'http'
import dotenv from 'dotenv'
import cors from 'cors'
import { swaggerSpec, swaggerUi } from './swagger'

// file imports
import DefaultRoute from './route/default.route'
import connectDB from './config/mongoDb'
import userRoute from './route/user.route'
import portfolioRoute from './route/portfolio.route'
import cvRoute from './route/cv.route'
import allDetaildRoute from './route/allDetails.route'
import searchUsersRoute from './route/searchUser.route'
import allUsersDetailsRoute from './route/allUsersDetails.route'
import messageRoute from './route/message.route'
import path from 'path'


dotenv.config(); //load env variables

const app = express();
const server = http.createServer(app);

// ---------------------------------------------------------------------------------------MONGODB CONNECT
connectDB();

//----------------------------------------------------------------------------------------CORS
app.use(cors())

// ---------------------------------------------------------------------------------------MIDDLEWARE BODYPARSER
app.use(express.json())
app.use(express.urlencoded({extended:true}))

const PORT = process.env.PORT;
const BASE_URL_SERVER = process.env.BASE_URL_SERVER;

console.log(PORT, BASE_URL_SERVER)

// -------------------------------------------------------------------------------------SWAGGER DOCS
app.use('/api/v1/portfolio/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// --------------------------------------------------------------------------------------DEFAULT ROUTE
app.use('/',DefaultRoute)

// -------------------------------------------------------------------------------------PROFILE PHOTO PATH
app.use("/uploads", express.static("/uploads"));
app.use("/uploads/projectImages", express.static("/uploads/projectImages"));

// -------------------------------------------------------------------------------------PROJECTS PHOTO PATH
// app.use('/uploads/projectImages',)

// --------------------------------------------------------------------------------------USER ROUTE
app.use('/api/v1/portfolio',userRoute)

// --------------------------------------------------------------------------------------PORTFOLIO ROUTE
app.use('/api/v1/portfolio',portfolioRoute )

// --------------------------------------------------------------------------------------CV ROUTE
app.use('/api/v1/portfolio', cvRoute)

// --------------------------------------------------------------------------------------ALL DETAILS ROUTE
app.use('/api/v1/portfolio', allDetaildRoute)

// --------------------------------------------------------------------------------------SEARCH USER
app.use('/api/v1/portfolio', searchUsersRoute)

// --------------------------------------------------------------------------------------ALL USERS DETAILS
app.use('/api/v1/portfolio', allUsersDetailsRoute)

// --------------------------------------------------------------------------------------MESSAGE ROUTE
app.use('/api/vi/portfolio',messageRoute)
// ---------------------------------------------------------------------------------------LISTEN SERVER
server.listen(PORT,()=>{
    console.log("Portfolio Backend Run On : ", BASE_URL_SERVER)
})



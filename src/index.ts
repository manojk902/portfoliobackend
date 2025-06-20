import express from 'express'
import http from 'http'
import dotenv from 'dotenv'
import cors from 'cors'

// file imports
import DefaultRoute from './route/default.route'
import connectDB from './config/mongoDb'
import userRoute from './route/user.route'
import portfolioRoute from './route/portfolio.route'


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

// --------------------------------------------------------------------------------------DEFAULT ROUTE
app.use('/',DefaultRoute)

// --------------------------------------------------------------------------------------USER ROUTE
app.use('/api/v1/portfolio',userRoute)

// --------------------------------------------------------------------------------------PORTFOLIO ROUTE
app.use('/api/v1/portfolio',portfolioRoute )

// ---------------------------------------------------------------------------------------LISTEN SERVER
server.listen(PORT,()=>{
    console.log("Portfolio Backend Run On : ", BASE_URL_SERVER)
})



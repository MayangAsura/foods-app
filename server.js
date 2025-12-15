const express = require("express")
const colors = require('colors')
const cors = require('cors')
const morgan = require('morgan')
const dotenv = require('dotenv')
const { connectDb } = require('./config/db')


// const {testUserController} = 
// const {authController} = 

dotenv.config()

connectDb()

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan("dev"))

// app.use(bodyParser.urlencoded({ extended: false }));
// app.use(router);

app.use('/api/v1/test', require('./routes/testRoutes'))
app.use('/api/v1/auth', require('./routes/authRoutes'))
app.use('/api/v1/users', require('./routes/userRoutes'))
app.use('/api/v1', require('./routes/restauranRoutes'))

app.get("/",(req, res)=>{
    return res.status(200).send("<h1>Welcome to my app - foods app with Docker- watch 1sdsd</h1>")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, ()=>{
    console.log(`Server Running on ${PORT}`.white.bgBlue)
})
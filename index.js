require('dotenv').config() // access .env file variables
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const mongoose = require('mongoose')
const questionsRouter = require('./routes/questions.route')
const resultsRouter = require('./routes/results.route')

const app = express()

// middlewares
app.use(morgan('tiny')) // log requests in terminal
app.use(cors()) // solve CORS access denied
app.use(express.json()) // prevent return undefined instead of json

// connecting mongodb
const url = process.env.MONGOODB_URL; // Connction String
mongoose.connect(url).then(() => {
  console.log("Mongodb connected successfully");
});

// end points
app.use('/api/questions', questionsRouter)
app.use('/api/results', resultsRouter)

// listen
const port = process.env.PORT
app.listen(port, () => {
  console.log(`Server started on localhost: http://localhost:${port}`);
})
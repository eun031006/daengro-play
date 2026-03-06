require('dotenv').config({
  path: require('path').resolve(__dirname, '.env')
})

const express = require('express');
const cors = require('cors');

const app = express();

const testController = require('./src/controllers/testController');
const authController = require('./src/controllers/authController');
const reviewController = require('./src/controllers/reviewController');
const theaterController = require('./src/controllers/theaterController');
const userController = require('./src/controllers/userController');


app.use(cors());
app.use(express.json());

app.use("/", testController);  // /api
app.use("/auth", authController);  // /api/auth
app.use("/review", reviewController);  // /api/review
app.use("/theater", theaterController);  // /api/theater
app.use("/user", userController);

const port = 5001;
app.listen(port, ()=>{console.log(`Listening on port ${port}`)});
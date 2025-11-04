const express = require('express');
const cors = require('cors');

const app = express();

const testRouter = require('./src/routers/testRouter');

app.use(cors());
app.use(express.json());

app.use("/", testRouter);  // /api

const port = 5001;
app.listen(port, ()=>{console.log(`Listening on port ${port}`)});
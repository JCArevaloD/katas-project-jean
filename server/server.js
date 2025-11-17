require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;
const connectDB = require('./src/database/dbConnection');

connectDB();

// Middleware
const bodyParser = require('body-parser');
const routes = require('./src/routes/routes');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/user', routes);

app.listen(PORT, () => {
    console.log(`El servidor está corriendo en el puerto ${PORT}`);
});

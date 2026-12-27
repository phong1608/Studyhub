'use strict';

require('dotenv').config();

const app = require('./app');
const { connectDB } = require('./config/database');
const { connectS3 } = require('./config/s3');

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server Started on PORT ${PORT}`));

connectDB();
connectS3();

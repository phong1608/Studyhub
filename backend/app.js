'use strict';

const express = require('express');
const fileUpload = require('express-fileupload');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(fileUpload({ useTempFiles: true, tempFileDir: '/tmp' }));

app.use('/api/v1/auth', require('./routes/user'));
app.use('/api/v1/profile', require('./routes/profile'));
app.use('/api/v1/payment', require('./routes/payments'));
app.use('/api/v1/course', require('./routes/course'));

app.get('/', (req, res) => {
    res.send('<div>This is Default Route<p>Everything is OK</p></div>');
});

module.exports = app;

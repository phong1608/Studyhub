const loadSecrets = require('./loadSecrets');

(async () => {
    await loadSecrets();

    const express = require('express')
    const app = express();
    const paymentRoutes = require('./routes/payments');

    // packages
    const fileUpload = require('express-fileupload');
    const cookieParser = require('cookie-parser');
    const cors = require('cors');

    // connection to DB and S3
    const { connectDB } = require('./config/database');
    const { connectS3 } = require('./config/s3');

    // routes
    const userRoutes = require('./routes/user');
    const profileRoutes = require('./routes/profile');
    const courseRoutes = require('./routes/course');


    // middleware 
    app.use(express.json()); // to parse json body
    app.use(cookieParser());
    app.use(
        cors({
            origin: process.env.FRONTEND_URL,
            credentials: true
        })
    );
    app.use(
        fileUpload({
            useTempFiles: true,
            tempFileDir: '/tmp'
        })
    )


    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server Started on PORT ${PORT}`);
    });

    // connections
    connectDB();
    connectS3();

    // mount route
    app.use('/api/v1/auth', userRoutes);
    app.use('/api/v1/profile', profileRoutes);
    app.use('/api/v1/payment', paymentRoutes);
    app.use('/api/v1/course', courseRoutes);


// Default Route
app.get('/health', (req, res) => {
    // console.log('Your server is up and running..!');
    res.send(`<div>
    This is Default Route  
    <p>Everything is OK</p>
    </div>`);
})
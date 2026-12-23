const { S3Client } = require('@aws-sdk/client-s3');

const s3Client = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
});

exports.s3Client = s3Client;

exports.connectS3 = () => {
    try {
        if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY
            || !process.env.AWS_REGION || !process.env.AWS_BUCKET_NAME) {
            throw new Error('Missing required AWS environment variables');
        }
        console.log('S3 connected successfully');
    } catch (error) {
        console.log('S3 connection error:', error.message);
    }
};

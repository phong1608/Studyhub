const { PutObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const { s3Client } = require('../config/s3');
const fs = require('fs');
const path = require('path');

const PREFIXES = {
    thumbnail: 'thumbnails',
    video: 'videos',
    profileImage: 'profile-images',
};

exports.PREFIXES = PREFIXES;

// Detect if a string looks like an old Cloudinary URL (not an S3 key)
const isLegacyCloudinaryUrl = (str) => {
    if (!str) return false;
    return str.startsWith('http') && str.includes('cloudinary.com');
};

// Upload a file to S3 and return { url, key }
exports.uploadFileToS3 = async (file, prefix) => {
    try {
        const ext = path.extname(file.name) || '';
        const key = `${prefix}/${Date.now()}-${file.name.replace(/\s+/g, '_')}`;
        const fileBuffer = fs.readFileSync(file.tempFilePath);

        const command = new PutObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: key,
            Body: fileBuffer,
            ContentType: file.mimetype,
        });

        await s3Client.send(command);

        const url = `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

        return { url, key };
    } catch (error) {
        console.log('Error while uploading file to S3:', error);
        throw error;
    }
};

// Delete a file from S3 by its object key.
// Silently skips if the value is falsy or is a legacy Cloudinary URL.
exports.deleteFileFromS3 = async (key) => {
    if (!key || isLegacyCloudinaryUrl(key)) {
        return;
    }

    try {
        const command = new DeleteObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: key,
        });

        const result = await s3Client.send(command);
        console.log(`Deleted S3 object: ${key}`);
        return result;
    } catch (error) {
        console.error(`Error deleting S3 object ${key}:`, error);
        throw error;
    }
};

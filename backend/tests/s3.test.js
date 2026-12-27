'use strict';

jest.mock('@aws-sdk/client-s3', () => ({
    S3Client: jest.fn().mockImplementation(() => ({})),
}));

beforeEach(() => {
    jest.resetModules();
    delete process.env.AWS_REGION;
    delete process.env.AWS_BUCKET_NAME;
});

test('connectS3 logs success when env vars are present', () => {
    process.env.AWS_REGION = 'ap-southeast-1';
    process.env.AWS_BUCKET_NAME = 'my-bucket';

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const { connectS3 } = require('../config/s3');

    connectS3();

    expect(consoleSpy).toHaveBeenCalledWith('S3 connected successfully');
    consoleSpy.mockRestore();
});

test('connectS3 logs an error when AWS_REGION is missing', () => {
    process.env.AWS_BUCKET_NAME = 'my-bucket';

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const { connectS3 } = require('../config/s3');

    connectS3();

    expect(consoleSpy).toHaveBeenCalledWith(
        'S3 connection error:',
        'Missing required AWS environment variables'
    );
    consoleSpy.mockRestore();
});

test('connectS3 logs an error when AWS_BUCKET_NAME is missing', () => {
    process.env.AWS_REGION = 'ap-southeast-1';

    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const { connectS3 } = require('../config/s3');

    connectS3();

    expect(consoleSpy).toHaveBeenCalledWith(
        'S3 connection error:',
        'Missing required AWS environment variables'
    );
    consoleSpy.mockRestore();
});

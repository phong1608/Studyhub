'use strict';

const mongoose = require('mongoose');

jest.mock('mongoose', () => ({
    connect: jest.fn(),
}));

const mockExit = jest.spyOn(process, 'exit').mockImplementation(() => {});

beforeEach(() => jest.clearAllMocks());
afterAll(() => mockExit.mockRestore());

const { connectDB } = require('../config/database');

test('calls mongoose.connect with DATABASE_URL', () => {
    process.env.DATABASE_URL = 'mongodb://localhost:27017/test';
    mongoose.connect.mockResolvedValue();

    connectDB();

    expect(mongoose.connect).toHaveBeenCalledWith(
        'mongodb://localhost:27017/test',
        expect.objectContaining({ useNewUrlParser: true, useUnifiedTopology: true })
    );
});

test('calls process.exit(1) when connection fails', async () => {
    mongoose.connect.mockRejectedValue(new Error('connection refused'));

    connectDB();

    // Let the rejected promise settle.
    await new Promise((r) => setTimeout(r, 0));

    expect(mockExit).toHaveBeenCalledWith(1);
});

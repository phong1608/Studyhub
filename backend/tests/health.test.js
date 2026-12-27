'use strict';

// Mock all route modules so the test has no DB or auth dependencies.
jest.mock('../routes/user', () => require('express').Router());
jest.mock('../routes/profile', () => require('express').Router());
jest.mock('../routes/payments', () => require('express').Router());
jest.mock('../routes/course', () => require('express').Router());

const request = require('supertest');
const app = require('../app');

test('GET / returns 200 and default route message', async () => {
    const res = await request(app).get('/');

    expect(res.status).toBe(200);
    expect(res.text).toContain('Everything is OK');
});

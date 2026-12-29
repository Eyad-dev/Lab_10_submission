const request = require('supertest');
const app = require('./app');

describe('Health endpoint', () => {
  test('GET /api/health returns status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(500);
    expect(res.body.status).toBe('ok');
  });
});

const request = require('supertest');
const app = require('../server');

describe('BookFlow Lab 5 базова перевірка API', () => {
  test('GET /api повертає інформацію про застосунок', async () => {
    const response = await request(app).get('/api');

    expect(response.statusCode).toBe(200);
    expect(response.body.version).toBe('5.0.0');
    expect(response.body.security).toContain('Helmet');
  });

  test('Helmet додає захисні HTTP-заголовки', async () => {
    const response = await request(app).get('/api');

    expect(response.headers['x-dns-prefetch-control']).toBeDefined();
    expect(response.headers['x-content-type-options']).toBe('nosniff');
  });

  test('Swagger UI доступний за /api-docs', async () => {
    const response = await request(app).get('/api-docs/');

    expect([200, 301, 302]).toContain(response.statusCode);
  });

  test('невідомий маршрут повертає 404', async () => {
    const response = await request(app).get('/unknown-route');

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe('Маршрут не знайдено');
  });
});

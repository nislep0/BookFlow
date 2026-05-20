const request = require('supertest');
const app = require('../server');

describe('Swagger/OpenAPI documentation', () => {
  test('GET /api-docs.json returns OpenAPI specification', async () => {
    const response = await request(app).get('/api-docs.json');

    expect(response.statusCode).toBe(200);
    expect(response.body.openapi).toBe('3.0.0');
    expect(response.body.info.title).toContain('BookFlow');
    expect(response.body.paths['/auth/login']).toBeDefined();
    expect(response.body.paths['/posts']).toBeDefined();
    expect(response.body.components.securitySchemes.bearerAuth).toBeDefined();
  });

  test('GET /health returns service status', async () => {
    const response = await request(app).get('/health');

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('ok');
  });
});

const { test, expect } = require('@playwright/test');

test.describe('Hello World App', () => {

  test('homepage should return Hello World', async ({ request }) => {
    const response = await request.get('http://localhost:3000/');
    const text = await response.text();
    expect(text).toBe('Hello World!');
  });

  test('health endpoint should return status ok', async ({ request }) => {
    const response = await request.get('http://localhost:3000/health');
    const body = await response.json();
    expect(body.status).toBe('ok');
  });

});
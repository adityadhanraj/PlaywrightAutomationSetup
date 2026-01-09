import { test, expect } from '../fixtures';
import { ApiHelpers } from '../utils';

/**
 * Example API test file
 * Demonstrates API testing with Playwright
 */

test.describe('API Tests', () => {
  test('should make GET request', async ({ request }) => {
    const apiHelpers = new ApiHelpers(request);
    
    const response = await apiHelpers.get('/api/users');
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body).toBeDefined();
  });

  test('should make POST request', async ({ request }) => {
    const apiHelpers = new ApiHelpers(request);
    
    const testData = {
      name: 'Test User',
      email: 'test@example.com',
    };
    
    const response = await apiHelpers.post('/api/users', testData);
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
    
    const body = await response.json();
    expect(body).toHaveProperty('id');
  });

  test('should handle authentication', async ({ request }) => {
    const apiHelpers = new ApiHelpers(request);
    
    // Get auth token
    const token = await apiHelpers.getAuthToken('testuser', 'testpass');
    expect(token).toBeTruthy();
    
    // Make authenticated request
    const response = await apiHelpers.authenticatedRequest(
      'GET',
      '/api/protected',
      token
    );
    
    expect(response.ok()).toBeTruthy();
  });
});


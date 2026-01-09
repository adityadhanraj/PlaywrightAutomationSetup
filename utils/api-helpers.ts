import { APIRequestContext, APIResponse } from '@playwright/test';
import { config } from '../config/environment.config';

/**
 * API Helper utilities
 * Functions for making API requests and handling responses
 */

export class ApiHelpers {
  constructor(private request: APIRequestContext) {}

  /**
   * Make GET request
   */
  async get(endpoint: string, headers?: Record<string, string>): Promise<APIResponse> {
    return await this.request.get(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    });
  }

  /**
   * Make POST request
   */
  async post(
    endpoint: string,
    data?: any,
    headers?: Record<string, string>
  ): Promise<APIResponse> {
    return await this.request.post(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      data,
    });
  }

  /**
   * Make PUT request
   */
  async put(
    endpoint: string,
    data?: any,
    headers?: Record<string, string>
  ): Promise<APIResponse> {
    return await this.request.put(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      data,
    });
  }

  /**
   * Make DELETE request
   */
  async delete(endpoint: string, headers?: Record<string, string>): Promise<APIResponse> {
    return await this.request.delete(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    });
  }

  /**
   * Make PATCH request
   */
  async patch(
    endpoint: string,
    data?: any,
    headers?: Record<string, string>
  ): Promise<APIResponse> {
    return await this.request.patch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      data,
    });
  }

  /**
   * Get authentication token
   */
  async getAuthToken(username: string, password: string): Promise<string> {
    const response = await this.post('/auth/login', {
      username,
      password,
    });

    if (!response.ok()) {
      throw new Error(`Failed to get auth token: ${response.status()}`);
    }

    const body = await response.json();
    return body.token || body.accessToken || '';
  }

  /**
   * Make authenticated request
   */
  async authenticatedRequest(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
    endpoint: string,
    token: string,
    data?: any
  ): Promise<APIResponse> {
    const headers = {
      Authorization: `Bearer ${token}`,
    };

    switch (method) {
      case 'GET':
        return await this.get(endpoint, headers);
      case 'POST':
        return await this.post(endpoint, data, headers);
      case 'PUT':
        return await this.put(endpoint, data, headers);
      case 'DELETE':
        return await this.delete(endpoint, headers);
      case 'PATCH':
        return await this.patch(endpoint, data, headers);
      default:
        throw new Error(`Unsupported HTTP method: ${method}`);
    }
  }
}


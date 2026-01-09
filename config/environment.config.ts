/**
 * Environment configuration
 * Loads configuration based on NODE_ENV or default to 'dev'
 */

export interface EnvironmentConfig {
  baseUrl: string;
  apiUrl?: string;
  username?: string;
  password?: string;
  timeout: number;
  retries: number;
}

const environments: Record<string, EnvironmentConfig> = {
  dev: {
    baseUrl: process.env.BASE_URL || 'https://example.com',
    apiUrl: process.env.API_URL || 'https://api.example.com',
    username: process.env.USERNAME || 'testuser',
    password: process.env.PASSWORD || 'testpass',
    timeout: 30000,
    retries: 0,
  },
  staging: {
    baseUrl: process.env.BASE_URL || 'https://staging.example.com',
    apiUrl: process.env.API_URL || 'https://api-staging.example.com',
    username: process.env.USERNAME || 'staginguser',
    password: process.env.PASSWORD || 'stagingpass',
    timeout: 30000,
    retries: 1,
  },
  prod: {
    baseUrl: process.env.BASE_URL || 'https://prod.example.com',
    apiUrl: process.env.API_URL || 'https://api.example.com',
    username: process.env.USERNAME,
    password: process.env.PASSWORD,
    timeout: 60000,
    retries: 2,
  },
};

const env = (process.env.NODE_ENV || 'dev').toLowerCase();
export const config: EnvironmentConfig = environments[env] || environments.dev;

// Validate required configuration
if (!config.baseUrl) {
  throw new Error('BASE_URL is required in environment configuration');
}


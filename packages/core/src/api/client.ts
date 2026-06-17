import { z } from 'zod';

export interface ApiClientConfig {
  baseURL: string;
}

export class ApiClient {
  private baseURL: string;

  constructor(config: ApiClientConfig) {
    this.baseURL = config.baseURL;
  }

  async post<T>(
    endpoint: string,
    body: Record<string, any>,
    schema: z.ZodSchema<T>
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    const data = await response.json();
    
    try {
      return schema.parse(data);
    } catch (error) {
      throw new Error(`Response validation failed: ${error}`);
    }
  }

  async get<T>(endpoint: string, schema: z.ZodSchema<T>): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    const data = await response.json();
    
    try {
      return schema.parse(data);
    } catch (error) {
      throw new Error(`Response validation failed: ${error}`);
    }
  }
}

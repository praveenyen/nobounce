import axios from 'axios';
import valkey from '../config/valkey';

const EMAIL_VALIDATION_URL = 'http://email.bytup.in:8080/v1/check_email';
const CACHE_PREFIX = 'email:validation:';
const ONE_WEEK_IN_SECONDS = 7 * 24 * 60 * 60; // 1 week in seconds

export interface EmailValidationResponse {
  is_valid: boolean;
  is_disposable: boolean;
  is_free: boolean;
  is_role: boolean;
  // Add other fields from the API response as needed
}

export const validateEmail = async (email: string): Promise<EmailValidationResponse> => {
  const cacheKey = `${CACHE_PREFIX}${email}`;
  
  try {
    // Try to get from cache first
    const cachedResult = await valkey.get(cacheKey);
    if (cachedResult) {
      console.log(`Cache hit for email: ${email}`);
      return JSON.parse(cachedResult);
    }

    // If not in cache, call the API
    console.log(`Cache miss, validating email: ${email}`);
    const response = await axios.post<EmailValidationResponse>(
      EMAIL_VALIDATION_URL,
      { to_email: email },
      { headers: { 'Content-Type': 'application/json' } }
    );

    const result = response.data;
    
    // Cache the result for 1 week
    await valkey.setex(cacheKey, ONE_WEEK_IN_SECONDS, JSON.stringify(result));
    
    return result;
  } catch (error) {
    console.error('Email validation error:', error);
    throw new Error('Failed to validate email');
  }
};

/**
 * PARAM SDK
 * SDK for PARAM API integration - Send Login OTP and Verify Login OTP
 * Base URL: https://staging.paramwallet.com:8006
 */

import config from '../config.json';

const PARAM_BASE_URL = import.meta.env.VITE_PARAM_BASE_URL || 'https://staging.paramwallet.com:8006';
const PARAM_API_KEY = '19832b9f43cb285b9e5703617338f9e570688cd30f60d3f969402cc937d6d563';

/**
 * SHA256 hash function
 * @param {string} message - Message to hash
 * @returns {Promise<string>} - Hashed string
 */
async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

/**
 * Sanitize header value to only contain ISO-8859-1 characters
 * XMLHttpRequest requires headers to be ISO-8859-1 compatible
 * @param {string} value - Header value to sanitize
 * @returns {string} - Sanitized header value
 */
function sanitizeHeaderValue(value) {
  if (!value || typeof value !== 'string') {
    return value || '';
  }
  // Remove or replace non-ISO-8859-1 characters
  // ISO-8859-1 covers characters 0x00-0xFF
  return value.replace(/[\u0100-\uFFFF]/g, '').trim();
}

/**
 * PARAM SDK Class
 */
class ParamSdk {
  constructor(config = {}) {
    this.baseURL = config.baseURL || PARAM_BASE_URL;
    this.apiKey = config.apiKey || PARAM_API_KEY;
    this.config = config;
  }

  /**
   * Get headers for API requests
   */
  getHeaders(additionalHeaders = {}) {
    const headers = {
      'Content-Type': 'application/json',
      'apikey': this.apiKey,
      'paramid': sanitizeHeaderValue(localStorage.getItem('paramID') || ''),
      'subdomain_name': sanitizeHeaderValue(localStorage.getItem('workspaceName') || config.subdomainName || ''),
      'portal_type': sanitizeHeaderValue(localStorage.getItem('portalType') || config.portalType || ''),
      'project_id': sanitizeHeaderValue(localStorage.getItem('projectId') || config.projectId || ''),
      ...additionalHeaders
    };

    // Add auth token if available
    const authToken = localStorage.getItem('authToken');
    if (authToken) {
      headers['token'] = authToken;
    }

    return headers;
  }

  /**
   * Send OTP to the provided email
   * @param {string} email - User's email address
   * @param {string} loginType - Type of login (optional)
   * @param {string} admin - Admin flag (optional)
   * @returns {Promise<Object>} Response with success status and message
   */
  async sendOtp(email, loginType = '', admin = '') {
    try {
      if (!email) {
        throw new Error('Email is required for sending OTP');
      }

      const response = await fetch(`${this.baseURL}/auth/login/send-otp`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          email,
          loginType,
          admin
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to send OTP');
      }

      return {
        success: true,
        data: data,
        message: 'OTP sent successfully to your email',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to send OTP',
        error: error,
      };
    }
  }

  /**
   * Verify OTP and complete authentication
   * @param {string} email - User's email address
   * @param {string} otp - OTP received by user
   * @param {boolean} isTermsAndConditionVerified - Whether terms are accepted (default: true)
   * @returns {Promise<Object>} Response with success status, token, and user data
   */
  async verifyOtp(email, otp, isTermsAndConditionVerified = true) {
    try {
      if (!email) {
        throw new Error('Email is required for OTP verification');
      }
      if (!otp) {
        throw new Error('OTP is required for verification');
      }

      const response = await fetch(`${this.baseURL}/auth/login/verify-otp`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          email,
          otp,
          isTermsAndConditionVerified
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to verify OTP');
      }

      // Log the full response for debugging
      console.log('Verify OTP Response:', JSON.stringify(data, null, 2));

      // Generate userID from email hash
      const userID = await sha256(email);

      // Extract paramID from various possible locations in the response
      const paramID = data?.paramID || data?.data?.paramID || data?.user?.paramID || data?.paramId || '';

      // Store auth token and user data if available
      if (data.token || data?.data?.token) {
        localStorage.setItem('authToken', data.token || data?.data?.token);
      }
      if (data.user || data?.data?.user) {
        localStorage.setItem('user', JSON.stringify(data.user || data?.data?.user));
      }
      if (paramID) {
        localStorage.setItem('paramID', paramID);
        console.log('Stored paramID:', paramID);
      }

      // Store email, userID, and workspaceName
      localStorage.setItem('email', email);
      localStorage.setItem('userID', userID);
      localStorage.setItem('workspaceName', config.subdomainName);

      return {
        success: true,
        data: {
          token: data.token || data?.data?.token,
          user: data.user || data?.data?.user,
          refreshToken: data.refreshToken || data?.data?.refreshToken,
          paramID: paramID,
          email: email,
          userID: userID,
        },
        message: 'Login successful',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to verify OTP',
        error: error,
      };
    }
  }

  /**
   * Get Profile
   * POST /profile
   * @param {string} userID - User ID (SHA256 hash of email)
   * @param {string} taxID - Optional Tax ID
   * @returns {Promise<Object>} Response with profile data
   */
  async getProfile(userID, taxID = null) {
    try {
      if (!userID) {
        throw new Error('UserID is required for fetching profile');
      }

      const payload = {
        userID: userID,
      };

      if (taxID) {
        payload.taxID = taxID;
      }

      const headers = this.getHeaders();

      // Debug: Log the headers being sent
      console.log('getProfile Headers:', JSON.stringify(headers, null, 2));
      console.log('getProfile Payload:', JSON.stringify(payload, null, 2));

      const response = await fetch(`${this.baseURL}/profile`, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      console.log('getProfile Response:', JSON.stringify(data, null, 2));

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch profile');
      }

      return {
        success: true,
        data: data,
        message: 'Profile fetched successfully',
      };
    } catch (error) {
      console.error('getProfile Error:', error);
      return {
        success: false,
        message: error.message || 'Failed to fetch profile',
        error: error,
      };
    }
  }

  /**
   * Logout user
   * GET /auth/session/logout
   * @returns {Promise<Object>} Response with logout status
   */
  async logout() {
    try {
      const response = await fetch(`${this.baseURL}/auth/session/logout`, {
        method: 'GET',
        headers: this.getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to logout');
      }

      // Clear all stored data
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      localStorage.removeItem('paramID');
      localStorage.removeItem('workspaceName');
      localStorage.removeItem('portalType');
      localStorage.removeItem('projectId');
      localStorage.removeItem('email');
      localStorage.removeItem('userID');

      return {
        success: true,
        data: data,
        message: 'Logout successful',
      };
    } catch (error) {
      // Even if API call fails, clear local storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      localStorage.removeItem('paramID');
      localStorage.removeItem('workspaceName');
      localStorage.removeItem('portalType');
      localStorage.removeItem('projectId');
      localStorage.removeItem('email');
      localStorage.removeItem('userID');

      return {
        success: false,
        message: error.message || 'Failed to logout',
        error: error,
      };
    }
  }

  /**
   * Set API key dynamically
   * @param {string} apiKey - API key to set
   */
  setApiKey(apiKey) {
    this.apiKey = apiKey;
  }

  /**
   * Set base URL dynamically
   * @param {string} baseURL - Base URL to set
   */
  setBaseURL(baseURL) {
    this.baseURL = baseURL;
  }

  /**
   * Check if user is authenticated
   * @returns {boolean} - True if authenticated
   */
  isAuthenticated() {
    return !!localStorage.getItem('authToken');
  }

  /**
   * Get current user data
   * @returns {Object|null} - User data or null
   */
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  /**
   * Get auth token
   * @returns {string|null} - Auth token or null
   */
  getToken() {
    return localStorage.getItem('authToken');
  }

  /**
   * Get stored email
   * @returns {string|null} - Email or null
   */
  getEmail() {
    return localStorage.getItem('email');
  }

  /**
   * Get stored userID
   * @returns {string|null} - UserID or null
   */
  getUserID() {
    return localStorage.getItem('userID');
  }

  /**
   * Get stored paramID
   * @returns {string|null} - ParamID or null
   */
  getParamID() {
    return localStorage.getItem('paramID');
  }
}

// Create and export singleton instance
const paramSdk = new ParamSdk();

export default paramSdk;
export { ParamSdk, sha256, sanitizeHeaderValue };

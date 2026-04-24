/**
 * SAP BTP API Client Base
 * Handles authentication headers, CSRF tokens, and global error management.
 */

const getHeaders = (config) => {
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  // If OAuth or Basic Auth is configured in the future
  if (config.authType === 'OAuth' && config.accessToken) {
    headers['Authorization'] = `Bearer ${config.accessToken}`;
  } else if (config.authType === 'Basic' && config.credentials) {
    headers['Authorization'] = `Basic ${btoa(config.credentials)}`;
  }

  // SAP specific: request CSRF token if needed
  if (config.isSapBackend) {
    headers['x-csrf-token'] = 'Fetch';
  }

  return headers;
};

export const apiClient = async (endpoint, options = {}, systemConfig = {}) => {
  const baseUrl = systemConfig.btpUrl || '';
  
  // If no base URL is defined, we're likely in Mock mode
  if (!baseUrl) return null;

  const url = `${baseUrl}${endpoint}`;
  
  const defaultOptions = {
    headers: getHeaders(systemConfig),
    ...options,
  };

  try {
    const response = await fetch(url, defaultOptions);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP Error: ${response.status}`);
    }

    // Handle CSRF token update if needed
    const csrfToken = response.headers.get('x-csrf-token');
    if (csrfToken && csrfToken !== 'Fetch') {
      // Logic to store/renew CSRF token would go here
    }

    return await response.json();
  } catch (error) {
    console.error(`[API Client Error] ${endpoint}:`, error);
    throw error;
  }
};

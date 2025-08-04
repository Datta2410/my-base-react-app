export const API_CONFIG = {
  development: {
    baseURL: 'http://localhost:3005/api',
  },
  staging: {
    baseURL: import.meta.env.VITE_STAGING_API_URL,
  },
  production: {
    baseURL: import.meta.env.VITE_PROD_API_URL,
  },
};

type Environment = 'development' | 'staging' | 'production';

export const getApiConfig = () => {
  const environment = (import.meta.env.VITE_APP_ENV || 'development') as Environment;
  return API_CONFIG[environment];
}; 
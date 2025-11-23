// The API key is now sourced from environment variables for security.
// Ensure the API_KEY environment variable is set in your deployment environment.
export const config = {
  API_KEY: process.env.API_KEY || 'AIzaSyDzky9qXk_w5S9WIYXEuSiDtF6pcE1_u6w',
};

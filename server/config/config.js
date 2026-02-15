'use strict';

const envName = process.env.NODE_ENV || process.argv[2] || 'development';

const config = {
  development: {
    port: process.env.PORT || 4444
  },
  production: {
    port: process.env.PORT || 8080
  }
};

// Validate environment
if (!config[envName]) {
  console.warn(`Unknown environment: ${envName}, defaulting to development`);
}

module.exports = config[envName] || config.development;

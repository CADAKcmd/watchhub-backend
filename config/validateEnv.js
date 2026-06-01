const required = [
  'MONGO_URI',
  'JWT_SECRET',
  'STRIPE_SECRET_KEY',
  'PORT',
];

const missing = required.filter(k => !process.env[k]);

if (missing.length) {
  console.error('Missing required environment variables:', missing.join(', '));
  console.error('Please add them to your .env or your environment before starting the app.');
  process.exit(1);
}

module.exports = true;

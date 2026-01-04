import Redis from 'ioredis';
import { config } from 'dotenv';

// Load environment variables
config();

// For Amazon Valkey (ElastiCache), use the Cluster endpoint
const valkey = new Redis({
  port: Number.parseInt(process.env.VALKEY_PORT || '6379'),
  host: process.env.VALKEY_HOST || '127.0.0.1',
  // AWS ElastiCache Valkey usually requires TLS in production
  tls: process.env.NODE_ENV === 'production' ? {} : undefined,
  retryStrategy: (times: number) => Math.min(times * 50, 2000),
});

valkey.on('connect', () => console.log('Successfully connected to Valkey'));
valkey.on('error', (err: Error) => console.error('Valkey Connection Error:', JSON.stringify(err)));

export default valkey;

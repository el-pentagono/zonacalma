import { registerAs } from '@nestjs/config';

export const shieldAiConfig = registerAs('shieldai', () => ({
  apiKey: process.env.SHIELDAI_API_KEY,
  apiUrl: process.env.SHIELDAI_API_URL ?? 'https://api.shieldai.elpentagono.com',
}));

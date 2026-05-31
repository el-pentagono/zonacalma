import { registerAs } from '@nestjs/config';

export const tramitExpressConfig = registerAs('tramitexpress', () => ({
  apiKey: process.env.TRAMITEXPRESS_API_KEY,
  apiUrl: process.env.TRAMITEXPRESS_API_URL ?? 'https://api.tramitexpress.elpentagono.com',
}));

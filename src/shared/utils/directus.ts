import { authentication, createDirectus, rest } from '@directus/sdk';
export const directus = createDirectus('https://fc7f02814890.ngrok-free.app').with(rest()).with(authentication());

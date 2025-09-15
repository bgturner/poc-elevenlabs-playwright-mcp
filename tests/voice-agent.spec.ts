import { test } from '@playwright/test';

test('interact with an ElevenLabs voice agent', async ({ page }) => {
  const appUrl = process.env.VOICE_APP_URL;

  if (!appUrl) {
	throw new Error('VOICE_APP_URL environment variable is not set. See example in .env.example');
  }

  await page.goto(appUrl);

  await page.pause();
});

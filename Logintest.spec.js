import { test } from '@playwright/test';
import { Loginimport } from './Loginimport';

test('fill the contact form', async ({ page }) => {
  const loginimport = new Loginimport(page);
  await loginimport.goto();
  await loginimport.fillContactForm(
    'Vignesh',
    'vignesh@example.com',
    '9876543210',
    'Chennai, India',
    'male',
    'India'
    
  );
});

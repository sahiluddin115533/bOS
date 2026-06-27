import { ROLE_LABELS } from './config/roles.js';
for (const [key, value] of Object.entries(ROLE_LABELS)) {
  if (!value.icon) {
    console.log(`Missing icon for ${key}`);
  }
}
console.log('Done checking icons.');

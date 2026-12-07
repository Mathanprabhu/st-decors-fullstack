// Loads environment variables from files, no matter which folder the server is started from.
// Order: server/.env first, then the project-root .env. dotenv never overwrites a variable
// that is already set, so real environment variables (hosting dashboards) always win.
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const serverDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rootDir = path.resolve(serverDir, '..');

for (const dir of [serverDir, rootDir]) {
  dotenv.config({ path: path.join(dir, '.env') });
}

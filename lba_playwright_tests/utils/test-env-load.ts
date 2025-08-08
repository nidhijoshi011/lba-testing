import * as dotenv from 'dotenv';
import * as path from 'path';

export default async function globalSetup() {
dotenv.config({ path: path.resolve(__dirname, '../../.env')});
console.log('[Test] Env in global set up', process.env.WS_ENDPOINT);
}
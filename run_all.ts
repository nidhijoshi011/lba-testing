import { execSync } from 'child_process';
import * as path from 'path';
import * as fs from 'fs';
import * as dotenv from 'dotenv';

function sleepSync(ms: number){
    const end = Date.now() + ms;
    while (Date.now() < end){ }
}

try {
    console.log('🚀 Starting RPT OpenFin Automation...');
    console.log('=====================================\n');
    
    console.log('📱 Step 1: Starting AWS cognito login via Python...');
    try {
        execSync('python ./lba-native-actions/main.py', { stdio: 'inherit' });
        console.log('\n✅ Python automation completed');
    } catch (pythonError) {
        console.log('\n⚠️ Python automation encountered issues (possibly network-related)');
        console.log('Proceeding with manual .env setup for testing...');
    }
    
    // Check if .env file exists (from Python automation or previous session)
    console.log('📋 Step 2: Verifying .env file...');
    const envPath = path.resolve(__dirname, '.env');
    
    if (!fs.existsSync(envPath)) {
        console.log('❌ .env file not found. Creating sample .env file...');
        const sampleEnv = `RPT_WS_ENDPOINT=ws://localhost:9222/json
ACT_WS_ENDPOINT=ws://localhost:9222/json
INV_WS_ENDPOINT=ws://localhost:9222/json`;
        fs.writeFileSync(envPath, sampleEnv);
        console.log('✅ Sample .env file created with multiple app endpoints.');
        console.log('💡 Update the endpoints with correct WebSocket URLs for each app.');
        console.log('💡 Once you have the correct endpoints, run "npm start" again.');
        process.exit(0);
    }
    
    const envContent = fs.readFileSync(envPath, 'utf8');
    console.log(`✅ .env file content:\n${envContent.trim()}`);
    
    // Check if at least one WebSocket endpoint exists
    const hasWebSocketEndpoint = envContent.includes('_WS_ENDPOINT=ws://');
    if (!hasWebSocketEndpoint) {
        throw new Error('❌ Invalid .env file content. No WebSocket URLs found.');
    }
    
    // Wait a moment for RPT to fully stabilize
    console.log('\n⏳ Step 3: Waiting for RPT application to stabilize...');
    sleepSync(5000);
    
    console.log("🎭 Step 4: Starting Playwright tests...");
    const playwrightPath = path.resolve(__dirname, './lba_playwright_tests')
    execSync(`cd "${playwrightPath}" && npx playwright test tests/rpt.spec.ts --headed`, { stdio: 'inherit' });
    
    console.log('\n🎉 All automation steps completed successfully!');

} catch(err){
    console.error('\n❌ Error in run_all:', err);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('- Ensure OpenFin application is running and accessible');
    console.log('- Verify the WebSocket endpoint in .env file is correct');
    console.log('- Check that RPT application is loaded and elements are visible');
    console.log('- Ensure you are on the corporate network for full functionality');
    process.exit(1);
}
#!/usr/bin/env node

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 RPT OpenFin Automation Test Runner');
console.log('=====================================\n');

async function runAutomation() {
  try {
    // Step 1: Run Python automation
    console.log('📱 Step 1: Running Python automation to launch OpenFin and capture WebSocket...');
    console.log('This will:');
    console.log('- Launch OpenFin application');
    console.log('- Perform login with TOTP');
    console.log('- Click RPT from dock');
    console.log('- Capture WebSocket URL to .env\n');
    
    const pythonProcess = spawn('python', ['main.py'], {
      cwd: path.join(__dirname, '..', 'lba-native-actions'),
      stdio: 'inherit'
    });
    
    await new Promise((resolve, reject) => {
      pythonProcess.on('close', (code) => {
        if (code === 0) {
          console.log('✅ Python automation completed successfully\n');
          resolve();
        } else {
          reject(new Error(`Python automation failed with code ${code}`));
        }
      });
    });
    
    // Step 2: Verify .env file
    console.log('📋 Step 2: Verifying .env file...');
    const envPath = path.join(__dirname, '..', '.env');
    
    if (!fs.existsSync(envPath)) {
      throw new Error('.env file not found. Python automation may have failed.');
    }
    
    const envContent = fs.readFileSync(envPath, 'utf8');
    console.log(`✅ .env file content: ${envContent.trim()}\n`);
    
    if (!envContent.includes('WS_ENDPOINT=ws://')) {
      throw new Error('Invalid .env file content. WebSocket URL not found.');
    }
    
    // Step 3: Wait a moment for RPT to fully load
    console.log('⏳ Step 3: Waiting for RPT application to fully load...');
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Step 4: Run debug script (optional)
    console.log('🔍 Step 4: Running CDP connection debug (optional)...');
    try {
      execSync('npx ts-node debug/test-cdp-connection.ts', {
        cwd: path.join(__dirname),
        stdio: 'inherit'
      });
      console.log('✅ Debug completed\n');
    } catch (error) {
      console.log('⚠️ Debug script failed, but continuing with tests\n');
    }
    
    // Step 5: Run Playwright tests
    console.log('🎭 Step 5: Running Playwright tests...');
    execSync('npx playwright test tests/rpt.spec.ts --headed', {
      cwd: path.join(__dirname),
      stdio: 'inherit'
    });
    
    console.log('\n🎉 All steps completed successfully!');
    console.log('\nFiles generated:');
    console.log('- .env (WebSocket endpoint)');
    console.log('- debug-rpt-page.png (screenshot)');
    console.log('- debug-page-content.html (page HTML)');
    console.log('- rpt-page-debug.png (test screenshot)');
    
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Check that OpenFin application launched correctly');
    console.log('2. Verify login credentials in config/config.py');
    console.log('3. Ensure RPT button is clickable in the dock');
    console.log('4. Check the generated screenshot files for visual confirmation');
    console.log('5. Review the TROUBLESHOOTING.md file for detailed help');
    process.exit(1);
  }
}

runAutomation().catch(console.error);

// Simple script to help you get the WebSocket endpoint for OpenFin
// Run this after your OpenFin application is running

const http = require('http');
const fs = require('fs');

console.log('🔍 Looking for OpenFin WebSocket endpoint...\n');

// Common OpenFin debug ports
const ports = [9222, 9223, 9224, 9225];

async function checkPort(port) {
    return new Promise((resolve) => {
        const req = http.get(`http://localhost:${port}/json`, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const endpoints = JSON.parse(data);
                    console.log(`✅ Found OpenFin on port ${port}:`);
                    
                    endpoints.forEach((endpoint, index) => {
                        console.log(`  ${index + 1}. ${endpoint.title || 'Untitled'}`);
                        console.log(`     URL: ${endpoint.url || 'N/A'}`);
                        console.log(`     WebSocket: ${endpoint.webSocketDebuggerUrl || 'N/A'}\n`);
                    });
                    
                    // Create .env file with first available WebSocket URL
                    if (endpoints.length > 0 && endpoints[0].webSocketDebuggerUrl) {
                        const envContent = `WS_ENDPOINT=${endpoints[0].webSocketDebuggerUrl}`;
                        fs.writeFileSync('.env', envContent);
                        console.log(`📝 Created .env file with: ${envContent}`);
                    }
                    
                    resolve(true);
                } catch (e) {
                    resolve(false);
                }
            });
        });
        
        req.on('error', () => resolve(false));
        req.setTimeout(1000, () => {
            req.destroy();
            resolve(false);
        });
    });
}

async function findWebSocketEndpoint() {
    for (const port of ports) {
        const found = await checkPort(port);
        if (found) return;
    }
    
    console.log('❌ No OpenFin instance found on common debug ports.');
    console.log('\n💡 Instructions:');
    console.log('1. Launch your OpenFin application first');
    console.log('2. Check if your OpenFin app has debug port enabled');
    console.log('3. Look for debug port in OpenFin runtime arguments');
    console.log('4. Common ports are: 9222, 9223, 9224, 9225');
}

findWebSocketEndpoint();

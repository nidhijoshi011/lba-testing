# RPT OpenFin Automation Troubleshooting Guide

## Problem Analysis

Based on your setup, you're facing issues connecting to the RPT application through CDP (Chrome DevTools Protocol). Here are the identified issues and solutions:

## Issues Found:

1. **Incorrect App Identifier**: Using placeholder values instead of actual identifiers
2. **Timing Problems**: Race conditions between websocket capture and Playwright connection
3. **Element Detection Issues**: Generic selectors that may not match RPT-specific elements
4. **Limited Error Handling**: Insufficient debugging information when connections fail

## Solutions Implemented:

### 1. Fixed CDP Connection (connectToCDP.ts)

- ✅ Added better error handling and debugging
- ✅ Increased timeout from 10s to 30s
- ✅ Added page listing for debugging
- ✅ Better wait strategies for page loading

### 2. Improved RPT Page Detection (RPTPage.ts)

- ✅ Added comprehensive element detection
- ✅ Multiple fallback selectors for buttons
- ✅ Screenshot capture for debugging
- ✅ Better error messages and logging

### 3. Enhanced Python Automation (main.py, dock_navigator.py)

- ✅ Added retry logic for CDP URL detection
- ✅ Better error handling and logging
- ✅ Fixed .env file path issues
- ✅ Verification of written .env content

## How to Use:

### Step 1: Run Python Automation

```bash
cd c:\Users\abhin\Downloads\lba-testing\lba-native-actions
python main.py
```

### Step 2: Verify .env File

Check that `c:\Users\abhin\Downloads\lba-testing\.env` contains:

```
WS_ENDPOINT=ws://localhost:9222/devtools/page/[PAGE_ID]
```

### Step 3: Run Debug Script (Optional)

```bash
cd c:\Users\abhin\Downloads\lba-testing\lba_playwright_tests
npx ts-node debug/test-cdp-connection.ts
```

### Step 4: Run Playwright Tests

```bash
cd c:\Users\abhin\Downloads\lba-testing\lba_playwright_tests
npx playwright test tests/rpt.spec.ts
```

## Debugging Steps:

### If CDP Connection Fails:

1. **Check OpenFin Debug Port**:

   ```bash
   curl http://localhost:9222/json
   ```

2. **Verify RPT Page is Open**:

   - Look for URLs containing "rpt" in the CDP response
   - Ensure the page is fully loaded

3. **Check .env File**:
   - Verify the file exists and contains correct WebSocket URL
   - Ensure no extra spaces or characters

### If Element Interaction Fails:

1. **Use Debug Screenshots**:

   - Check the generated screenshot files
   - Look for visual confirmation of page load

2. **Inspect Page Content**:

   - Review the saved HTML content
   - Look for actual element selectors

3. **Try Alternative Selectors**:
   - The code now tries multiple selector strategies
   - Check console output for which selectors work

## Common Issues:

### Issue: "WS_ENDPOINT not found in .env"

**Solution**: Ensure Python automation completed successfully and wrote the .env file

### Issue: "rpt window not found"

**Solution**:

- Verify RPT application launched correctly
- Check if URL pattern matching is correct
- Increase wait time in Python script

### Issue: "Cannot interact with RPT elements"

**Solutions**:

- Use the debug script to inspect available elements
- Update selectors based on actual page structure
- Ensure page is fully loaded before interaction

### Issue: "Connection timeout"

**Solutions**:

- Increase timeout values
- Verify OpenFin debug port (9222) is accessible
- Check if multiple browser instances are running

## Configuration Updates Needed:

1. **Update config.py path**:

   ```python
   "manifest_url": r"C:/Users/abhin/Downloads/lba-testing/openfin-local.json"
   ```

2. **Verify OpenFin manifest** has correct debug port:
   ```json
   "runtime": {
     "arguments": "--inspect --enable-mesh --security-realm=marketaxess-workspace-provider-stg --remote-debugging-port=9222"
   }
   ```

## Next Steps:

1. Run the Python automation script
2. Use the debug script to identify correct selectors
3. Update RPTPage.ts with the correct element selectors
4. Run the Playwright tests

The automation should now be much more reliable with better error handling and debugging capabilities.

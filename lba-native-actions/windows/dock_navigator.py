import subprocess
import json
import time
import requests

def get_chrome_debug_urls():
    try:
        result = subprocess.run(
            ['curl', 'http://localhost:9222/json'],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            timeout=5
        )
        if result.returncode == 0:
            return json.loads(result.stdout.decode('utf-8'))
        else:
            return []
    except Exception as e:
        print("❌ Error fetching CDP targets:", str(e))
        return []

def get_cdp_url(keyword: str, max_retries: int = 10, retry_delay: int = 2) -> str:
    """
    Get CDP URL for a specific keyword with retry logic
    """
    for attempt in range(max_retries):
        try:
            print(f"🔍 Attempt {attempt + 1}: Looking for '{keyword}' in CDP targets...")
            
            response = requests.get("http://localhost:9222/json", timeout=5)
            json_list = response.json()
            
            print(f"Found {len(json_list)} CDP targets:")
            for i, entry in enumerate(json_list):
                print(f"  {i + 1}. {entry.get('title', 'No title')} - {entry.get('url', 'No URL')}")
            
            # Look for exact keyword match first
            for entry in json_list:
                if keyword.lower().replace(" ","") in entry["url"].lower():
                    ws_url = entry["webSocketDebuggerUrl"]
                    print(f"✅ Found matching target: {entry['url']}")
                    print(f"✅ WebSocket URL: {ws_url}")
                    return ws_url
            
            # If no exact match, look in title as well
            for entry in json_list:
                title = entry.get('title', '').lower()
                if keyword.lower().replace(" ","") in title:
                    ws_url = entry["webSocketDebuggerUrl"]
                    print(f"✅ Found matching target by title: {entry.get('title', '')}")
                    print(f"✅ WebSocket URL: {ws_url}")
                    return ws_url
            
            print(f"❌ No target found for keyword '{keyword}' in attempt {attempt + 1}")
            if attempt < max_retries - 1:
                print(f"⏳ Retrying in {retry_delay} seconds...")
                time.sleep(retry_delay)
            
        except Exception as e:
            print(f"❌ Error in attempt {attempt + 1}: {e}")
            if attempt < max_retries - 1:
                print(f"⏳ Retrying in {retry_delay} seconds...")
                time.sleep(retry_delay)
    
    print(f"❌ Failed to find CDP URL for '{keyword}' after {max_retries} attempts")
    return None
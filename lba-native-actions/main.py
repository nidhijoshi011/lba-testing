from config.config import CONFIG
from launcher.openfin_launcher import launch_openfin_app
from windows.window_connector import find_login_window
from login.cognito_login import perform_login
import time
from pywinauto.findwindows import ElementNotFoundError
from windows.dock_window_detector import click_app_from_dock
from windows.dock_navigator import get_cdp_url
from pathlib import Path
from windows.webSocket_detector import write_ws_to_env, write_multiple_ws_to_env

def main():
    print("🚀 Starting OpenFin Application Automation...")
    
    # Launch OpenFin app
    print("📱 Launching OpenFin application...")
    launch_openfin_app(CONFIG["manifest_url"])
    
    # Give OpenFin more time to fully initialize
    print("⏳ Waiting for OpenFin to fully initialize (45 seconds)...")
    time.sleep(45)
    
    # Find and handle login
    print("🔍 Looking for login window...")
    login_window = None
    for attempt in range(20):  # Increased attempts
        try:
            login_window = find_login_window(CONFIG["window_title_regex"])
            print("✅ Login window found!")
            break
        except ElementNotFoundError:
            print(f"⏳ Waiting for login window... (attempt {attempt + 1}/20)")
            time.sleep(3)  # Longer wait between attempts

    if not login_window:
        raise Exception("❌ Login window not found after waiting")

    # Perform login
    print("🔐 Performing login...")
    perform_login(login_window, CONFIG["email"], CONFIG["password"], CONFIG["totp_secret"])

    print("⏳ Waiting for application to fully launch...")
    time.sleep(15)

    print("🚀 Starting Dock Automation...")

    success_count = 0
    ws_endpoints = {}  # Store all WebSocket endpoints
    
    for app in CONFIG["apps"]:
        button_name = app["button"]
        url_keyword = app["url_keyword"]
        env_var = app["env_var"]
        
        print(f"\n📱 Processing app: {button_name}")
        
        try:
            # Click the app from dock
            print(f"🖱️ Clicking '{button_name}' from dock...")
            click_app_from_dock(button_name)
            
            print(f"⏳ Waiting for '{button_name}' to launch...")
            time.sleep(8)  # Wait for app to fully initialize
            
            # Get CDP URL with retry logic
            print(f"🔍 Getting CDP URL for '{url_keyword}'...")
            ws = get_cdp_url(url_keyword, max_retries=15, retry_delay=2)
            
            if ws:
                print(f"✅ WebSocket URL obtained for {button_name}: {ws}")
                ws_endpoints[env_var] = ws
                success_count += 1
            else:
                print(f"❌ Failed to get WebSocket URL for '{button_name}'")
                
        except Exception as e:
            print(f"❌ Error processing app '{button_name}': {e}")
    
    # Write all WebSocket endpoints to .env file
    if ws_endpoints:
        print(f"\n📝 Writing {len(ws_endpoints)} WebSocket endpoints to .env file...")
        write_multiple_ws_to_env(ws_endpoints)
        
        # Verify the .env file was written correctly
        env_path = Path(".env")
        if env_path.exists():
            with open(env_path, "r") as f:
                content = f.read()
                print(f"� .env file content:\n{content}")
        else:
            print("❌ .env file not found after writing")
    
    print(f"\n🎉 Automation completed! Successfully processed {success_count}/{len(CONFIG['apps'])} apps")
    
    if success_count == 0:
        print("❌ No apps were successfully processed. Please check the configuration and try again.")
        return False
    
    return True
    
if __name__ == "__main__":
    main()
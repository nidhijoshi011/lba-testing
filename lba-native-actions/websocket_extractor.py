from config.config import CONFIG
from launcher.openfin_launcher import launch_openfin_app
import time
from windows.dock_window_detector import click_app_from_dock
from windows.dock_navigator import get_cdp_url
from pathlib import Path
from windows.webSocket_detector import write_ws_to_env

def main():
    print("🚀 Starting OpenFin WebSocket URL Extractor...")
    
    # Launch OpenFin app
    print("📱 Launching OpenFin application...")
    launch_openfin_app(CONFIG["manifest_url"])
    
    # Give OpenFin time to fully initialize
    print("⏳ Waiting for OpenFin to fully initialize (30 seconds)...")
    time.sleep(30)
    
    print("🚀 Starting WebSocket URL extraction...")
    
    success_count = 0
    for app in CONFIG["apps"]:
        button_name = app["button"]
        url_keyword = app["url_keyword"]
        
        print(f"\n📱 Processing app: {button_name}")
        
        try:
            # Click the app from dock (assumes you're already logged in)
            print(f"🖱️ Clicking '{button_name}' from dock...")
            click_app_from_dock(button_name)
            
            print(f"⏳ Waiting for '{button_name}' to launch...")
            time.sleep(8)
            
            # Get CDP URL with retry logic
            print(f"🔍 Getting CDP URL for '{url_keyword}'...")
            ws = get_cdp_url(url_keyword, max_retries=15, retry_delay=2)
            
            if ws:
                print(f"✅ WebSocket URL obtained: {ws}")
                write_ws_to_env(ws)
                success_count += 1
                
                # Verify the .env file was written correctly
                env_path = Path(".env")
                if env_path.exists():
                    with open(env_path, "r") as f:
                        content = f.read()
                        print(f"📝 .env file content: {content.strip()}")
                else:
                    print("❌ .env file not found after writing")
            else:
                print(f"❌ Failed to get WebSocket URL for '{button_name}'")
                
        except Exception as e:
            print(f"❌ Error processing app '{button_name}': {e}")
    
    print(f"\n🎉 WebSocket extraction completed! Successfully processed {success_count}/{len(CONFIG['apps'])} apps")
    
    if success_count == 0:
        print("❌ No apps were successfully processed. Please check the configuration and try again.")
        print("💡 Make sure you're already logged into the OpenFin application manually.")
        return False
    
    return True
    
if __name__ == "__main__":
    main()

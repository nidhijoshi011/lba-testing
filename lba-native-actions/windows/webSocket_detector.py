from pathlib import Path
import os

def write_ws_to_env(ws_url: str):
    # Get the parent directory of lba-native-actions (which should be lba-testing)
    current_dir = Path(__file__).parent.parent  # Go up from windows/webSocket_detector.py
    env_path = current_dir.parent / ".env"  # Go up one more level to lba-testing/.env
    
    try:
        # Ensure the directory exists
        env_path.parent.mkdir(parents=True, exist_ok=True)
        
        with open(env_path, "w") as f:
            f.write(f"WS_ENDPOINT={ws_url}\n")
        
        print(f"✅ WebSocket URL saved to: {env_path.absolute()}")
        
        # Verify the file was written correctly
        if env_path.exists():
            with open(env_path, "r") as f:
                content = f.read()
                print(f"📝 Verified .env content: {content.strip()}")
        else:
            print("❌ .env file verification failed - file does not exist")
    
    except Exception as e:
        print(f"❌ Error writing .env file: {e}")
        print(f"Attempted path: {env_path.absolute()}")

def write_multiple_ws_to_env(ws_endpoints: dict):
    """
    Write multiple WebSocket endpoints to .env file
    ws_endpoints: dict with format {env_var_name: websocket_url}
    """
    current_dir = Path(__file__).parent.parent  # Go up from windows/webSocket_detector.py
    env_path = current_dir.parent / ".env"  # Go up one more level to lba-testing/.env
    
    try:
        # Ensure the directory exists
        env_path.parent.mkdir(parents=True, exist_ok=True)
        
        with open(env_path, "w") as f:
            for env_var, ws_url in ws_endpoints.items():
                f.write(f"{env_var}={ws_url}\n")
        
        print(f"✅ {len(ws_endpoints)} WebSocket URLs saved to: {env_path.absolute()}")
        
        # Verify the file was written correctly
        if env_path.exists():
            with open(env_path, "r") as f:
                content = f.read()
                print(f"📝 Verified .env content:\n{content}")
        else:
            print("❌ .env file verification failed - file does not exist")
    
    except Exception as e:
        print(f"❌ Error writing .env file: {e}")
        print(f"Attempted path: {env_path.absolute()}")
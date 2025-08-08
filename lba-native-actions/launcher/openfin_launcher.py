import subprocess
import time
import os
import shutil

def find_openfin_cli():
    """Try to find the OpenFin CLI in common locations"""
    possible_paths = [
        os.path.expandvars(r"%APPDATA%\npm\openfin.cmd"),
        os.path.expandvars(r"%LOCALAPPDATA%\npm\openfin.cmd"),
        os.path.expandvars(r"C:\Users\{}\AppData\Roaming\npm\openfin.cmd".format(os.getenv('USERNAME'))),
        "openfin.cmd",  # Try global PATH
    ]
    
    # First, check if openfin is in PATH
    if shutil.which("openfin"):
        return "openfin"
    
    # Then check specific paths
    for path in possible_paths:
        if os.path.exists(path):
            return path
    
    return None
 
def launch_openfin_app(manifest_path):
    print("🔍 Looking for OpenFin CLI...")
    
    openfin_cli = find_openfin_cli()
    if not openfin_cli:
        print("❌ OpenFin CLI not found. Please install it using:")
        print("   npm install -g openfin-cli")
        print("   or download it from: https://developers.openfin.co/docs/openfin-cli")
        raise FileNotFoundError("OpenFin CLI not found in any common locations")
    
    print(f"✅ Found OpenFin CLI at: {openfin_cli}")
    
    command = f'"{openfin_cli}" --launch --config "{manifest_path}"'
    print(f"🚀 Launching OpenFin App with command: {command}")

    try:
        process = subprocess.Popen(command, shell=True)
        print(f"✅ OpenFin process started with PID: {process.pid}")
        return process
    except Exception as e:
        print(f"❌ Failed to launch OpenFin: {e}")
        raise RuntimeError(f"Failed to launch openfin: {e}")
    
    
 
# Optional: delay to keep the script open
time.sleep(5)
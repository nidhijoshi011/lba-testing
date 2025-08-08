from pywinauto import Application, findwindows
import win32gui
import time

def find_login_window(title_regex: str, target_field="Enter your email", max_retries=10, retry_delay=3):
    print(f"Scanning for login windows with pattern: {title_regex}")
    
    for attempt in range(max_retries):
        print(f"Attempt {attempt + 1}/{max_retries}...")
        
        # First, list all windows to debug what's available
        all_windows = findwindows.find_windows()
        print(f"Found {len(all_windows)} total windows")
        
        for hwnd in all_windows:
            try:
                title = win32gui.GetWindowText(hwnd)
                if title:  # Only log windows with titles
                    print(f"Window: {title} (Handle: {hex(hwnd)})")
            except:
                pass
        
        # Now look for matching windows
        hwnds = findwindows.find_windows(title_re=title_regex)
        print(f"Found {len(hwnds)} windows matching pattern '{title_regex}'")
        
        for hwnd in hwnds:
            try:
                title = win32gui.GetWindowText(hwnd)
                print(f"Testing window: {title} (Handle: {hex(hwnd)})")
                
                app = Application(backend="uia").connect(handle=hwnd)
                dlg = app.window(handle=hwnd)
                
                # Try to find the email field
                dlg.child_window(title=target_field, control_type="Edit").wait('exists ready', timeout=3)
                print(f"✅ Found login window: {title}")
                return dlg
            except Exception as e:
                print(f"❌ Window {hex(hwnd)} not suitable: {e}")
        
        if attempt < max_retries - 1:
            print(f"⏳ Waiting {retry_delay} seconds before retry...")
            time.sleep(retry_delay)
    
    raise Exception("Login window not found after all retries.")
    
 
 
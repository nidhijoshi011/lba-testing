from pywinauto.application import Desktop
import sys
import time

def click_dock_menu(app_name):
    print(f"Waiting for Dock to appear {app_name}...")
    dock_window = None
    for _ in range(20):
        try:
            dock_window = Desktop(backemd="uia").window(title_re=".*Dock.*")
            if dock_window.exists():
                break
        except:
            pass
        time.sleep(1)

    if not dock_window:
        raise Exception("Dock not found")
    
    dock_window.set_focus()
    time.sleep(1)

    try:
        button = dock_window.child_window(title=app_name.upper(), control_type="Button")
        button.wait("enabled", timeout=10)
        button.click_input()
        print(f"{appname} button clicked.")
    
    except Exception as e:
        raise Exception(f"Could not find or click button: {app_name}") from e

if __name__ == "__main__":
    app_to_click = sys.argv[1] if len(sys.argv) > else "ACT"
    click_dock_button(app_to_click)
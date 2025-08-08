from pywinauto.application import Application
from pywinauto.findwindows import ElementNotFoundError

BUTTON_ID_MAP = {
    "Activity": "273742d7-7ecb-44b2-82f7-c64061da9a64"
}

def click_app_from_dock(app_name: str):
    try:
        app = Application(backend="uia").connect(title_re=".*Dock.*")
        dock_window = app.window(title_re=".*Dock.*")

        print(f"Searching for button: {app_name}")
        #dock_window.print_control_identifiers()

        if app_name in BUTTON_ID_MAP:
            dock_window.child_window(auto_id=BUTTON_ID_MAP[app_name], control_type="Button").click_input()
        else:
            dock_window.child_window(title=app_name, control_type="Button").click_input()
        
        print(f"✅ Clicked on '{app_name}' in Dock")
    except ElementNotFoundError:
        print(f"❌ Button '{app_name}' not found in Dock")
    except Exception as e:
        print(f"❌ Unexpected error clicking '{app_name}': {e}")
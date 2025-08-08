from pywinauto import Desktop
 
def detect_window_titles():
    windows = Desktop(backend="uia").windows()
    print("Detected window titles:")
    for w in windows:
        title = w.window_text()
        if title.strip():
            print(f"- {title}")
 
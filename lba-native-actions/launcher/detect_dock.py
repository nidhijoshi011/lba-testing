from pywinauto import Desktop
 
# Scan all top-level windows
windows = Desktop(backend="uia").windows()
 
print("Scanning for Dock window...\n")
for win in windows:
    title = win.window_text()
    class_name = win.class_name()
    print(f"Title: {title}, Class: {class_name}")
    

    if "Dock" in title or "OpenFin" in title:  # Adjust this condition
        print("\n✅ Found potential Dock window!")
        children = win.descendants()
        for child in children:
            print(f"{child.element_info.control_type}: {child.window_text()}")
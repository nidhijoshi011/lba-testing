from pywinauto.controls.uia_controls import EditWrapper
from utils.totp_generator import get_current_totp
import time

def perform_login(dlg, email, password, totp_secret):
    dlg.set_focus()
    dlg.wait('ready', timeout=10)
    
    print("Entering email...")
    email_field = dlg.child_window(title="Enter your email", control_type="Edit")
    if email_field.exists(timeout=5):
        email_input = email_field.wrapper_object()
        email_input.set_text(email)
    else:
        raise Exception("Email input field not found")
    

    next_btn = dlg.child_window(title="NEXT", control_type="Button")
    next_btn.wait('enabled ready visible', timeout=5)
    next_btn_wrapper = next_btn.wrapper_object()
    next_btn_wrapper.click()
    print("clicked next")
    time.sleep(2)

    #print("Printing all control identifiers")
    #dlg.print_control_identifiers()


    
    print("Entering password...")
    password_field = dlg.child_window(auto_id=":r1:", control_type="Edit")
    password_field.wait('exists ready visible', timeout=5)
    password_input = password_field.wrapper_object()
    password_input.set_text(password)

    sign_in_btn = dlg.child_window(title="SIGN IN", control_type="Button")
    sign_in_btn.wait('enabled ready visible', timeout=5)
    sign_in_wrapper = sign_in_btn.wrapper_object()
    sign_in_wrapper.click()
    print("Clicked sign in")
    
    time.sleep(2)
    print("Printing all control identifiers")
    dlg.print_control_identifiers()

    print("Entering TOTP token...")
    totp_code = get_current_totp(totp_secret)
    token_field = dlg.child_window(auto_id=":r2:", control_type="Edit")
    token_field.wait('exists ready', timeout=5)
    token_input = token_field.wrapper_object()
    token_input.set_text(totp_code)

    confirm_btn = dlg.child_window(title="CONFIRM", control_type="Button")
    confirm_btn.wait('enabled ready visible', timeout=5)
    confirm_wrapper = confirm_btn.wrapper_object()
    confirm_wrapper.click()
    print("Clicked Confirm. Login complete.")





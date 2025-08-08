import pyotp

def get_current_totp(secret_key: str) -> str:
    return pyotp.TOTP(secret_key).now()
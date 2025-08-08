import pyotp
import time

TOTP_SECRET = "XSCO3X53W4WWE2FN7726JPSUD3HXHN77KHTURV2XNZFCIQQCJTYQ"
def verify_totp(secret):
    totp = pyotp.TOTP(secret)

    print("verifying")
    print(f"secret: {secret}")
    print("-" * 40)

    for i in range(5):
        current_code = totp.now()
        time_left = totp.interval - (int(time.time()) % totp.interval) 

        print(f"totp code: {current_code} (valid for {time_left} sec)")
        time.sleep(5)

if __name__ == "__main__":
    verify_totp(TOTP_SECRET)
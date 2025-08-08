CONFIG = {
"manifest_url": r"C:/Users/abhin/Downloads/lba-testing/openfin-local.json",
"email": "njoshi@marketaxess.com",
"password": "Allglittersarenotgold@21",
"totp_secret": "XSCO3X53W4WWE2FN7726JPSUD3HXHN77KHTURV2XNZFCIQQCJTYQ",
"window_title_regex": ".*(OpenFin|LiquidityBridge|MarketAxess|Login).*",
"apps": [
    { "button": "Reverse PT", "url_keyword": "rpt", "env_var": "RPT_WS_ENDPOINT" },
    { "button": "ACT", "url_keyword": "act", "env_var": "ACT_WS_ENDPOINT" },
    { "button": "INV", "url_keyword": "inv", "env_var": "INV_WS_ENDPOINT" }
  ]
}
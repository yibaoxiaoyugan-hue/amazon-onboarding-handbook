# -*- coding: utf-8 -*-
"""生成站点二维码：先设置环境变量 QR_URL 为要生成二维码的公开地址"""
import os
import segno

URL = os.environ.get("QR_URL", "").strip()
if not URL:
    raise SystemExit("请先设置环境变量 QR_URL，例如：QR_URL=https://example.com python tools/make_qr.py")

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "qr-site.png")

q = segno.make_qr(URL, error="h")
q.save(OUT, scale=12, border=3, dark="#232F3E", light="#FFFFFF")
print("saved", OUT, os.path.getsize(OUT))

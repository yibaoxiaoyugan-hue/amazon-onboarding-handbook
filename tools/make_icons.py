"""纯 Python 生成 PWA 图标（无需第三方库）：navy 底 + 白色 A + 橙色微笑弧。"""
import zlib, struct, os, math

NAVY = (19, 25, 33)
ORANGE = (255, 153, 0)
WHITE = (255, 255, 255)


def dist_seg(px, py, ax, ay, bx, by):
    dx, dy = bx - ax, by - ay
    l2 = dx * dx + dy * dy
    if l2 == 0:
        return math.hypot(px - ax, py - ay)
    t = ((px - ax) * dx + (py - ay) * dy) / l2
    t = max(0.0, min(1.0, t))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


def bezier(p0, p1, p2, n=200):
    pts = []
    for i in range(n + 1):
        t = i / n
        x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0]
        y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1]
        pts.append((x, y))
    return pts


def render(size, maskable=False):
    s = size
    k = 0.80 if maskable else 0.88  # glyph 占比
    ox, oy = (1 - k) / 2, (1 - k) / 2

    def T(x, y):
        return (ox + x * k) * s, (oy + y * k) * s

    apex = T(0.50, 0.10)
    lf = T(0.28, 0.60)
    rf = T(0.72, 0.60)
    cb_a = T(0.365, 0.45)
    cb_b = T(0.635, 0.45)
    segs = [(apex, lf), (apex, rf), (cb_a, cb_b)]
    th_a = 0.085 * k * s

    arc_pts = [T(*p) for p in bezier((0.14, 0.66), (0.50, 1.00), (0.86, 0.66))]
    th_c = 0.075 * k * s

    rows = []
    for y in range(s):
        row = bytearray()
        row.append(0)  # filter type 0
        py = y + 0.5
        for x in range(s):
            px = x + 0.5
            r, g, b = NAVY
            da = min(dist_seg(px, py, a[0], a[1], b_[0], b_[1]) for a, b_ in segs)
            if da <= th_a / 2:
                r, g, b = WHITE
            dc = min(dist_seg(px, py, arc_pts[i][0], arc_pts[i][1],
                              arc_pts[i + 1][0], arc_pts[i + 1][1]) for i in range(len(arc_pts) - 1))
            if dc <= th_c / 2:
                r, g, b = ORANGE
            row += bytes((r, g, b))
        rows.append(bytes(row))
    return b''.join(rows)


def png(path, size, maskable=False):
    raw = render(size, maskable)
    def chunk(t, d):
        c = struct.pack('>I', len(d)) + t + d
        return c + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    ihdr = struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)
    data = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', ihdr) + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b'')
    with open(path, 'wb') as f:
        f.write(data)
    print('ok', path, size, os.path.getsize(path), 'bytes')


here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
icons = os.path.join(here, 'icons')
os.makedirs(icons, exist_ok=True)
png(os.path.join(icons, 'icon-192.png'), 192)
png(os.path.join(icons, 'icon-512.png'), 512)
png(os.path.join(icons, 'icon-maskable.png'), 512, maskable=True)

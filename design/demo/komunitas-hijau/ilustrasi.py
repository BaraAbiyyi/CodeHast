"""Ilustrasi bergaya poster cetak untuk demo Komunitas Hijau: bakau, bibit, kompos, dan kebun."""

import math
import random
from pathlib import Path

OUT = Path(__file__).parent / "hijau"
OUT.mkdir(exist_ok=True)


def leaf(x: float, y: float, length: float, width: float, angle: float, fill: str, vein: str = "") -> str:
    d = f"M0 0C{length*.3:.1f} {-width:.1f} {length*.75:.1f} {-width*.8:.1f} {length:.1f} 0C{length*.75:.1f} {width*.8:.1f} {length*.3:.1f} {width:.1f} 0 0Z"
    v = f'<path d="M0 0H{length*.92:.1f}" stroke="{vein}" stroke-width="{max(1, width*.09):.1f}"/>' if vein else ""
    return f'<g transform="translate({x:.1f} {y:.1f}) rotate({angle:.1f})"><path d="{d}" fill="{fill}"/>{v}</g>'


def cluster(x: float, y: float, n: int, size: float, colors: list[str], vein: str, rnd: random.Random,
            lo: float = -200, hi: float = 20) -> str:
    out = []
    for i in range(n):
        a = lo + (hi - lo) * (i + rnd.random() * 0.6) / n
        length = size * rnd.uniform(0.75, 1.15)
        out.append((rnd.random(), leaf(x, y, length, length * 0.24, a, rnd.choice(colors), vein)))
    return "".join(s for _, s in sorted(out))


def ridge(w: int, base: float, amp: float, seed: int, fill: str, h: int, step: int = 40) -> str:
    rnd = random.Random(seed)
    p = [rnd.uniform(0, 6.28) for _ in range(3)]
    pts = [(x, base + amp * (math.sin(x / 210 + p[0]) * .6 + math.sin(x / 90 + p[1]) * .28 + math.sin(x / 37 + p[2]) * .12))
           for x in range(0, w + step, step)]
    d = f"M0 {h}L" + " ".join(f"{x} {y:.1f}" for x, y in pts) + f" {w} {h}Z"
    return f'<path d="{d}" fill="{fill}"/>'


def mangrove(x: float, water: float, s: float, colors: list[str], trunk: str, vein: str, rnd: random.Random) -> str:
    out = []
    top = water - 230 * s
    for i in range(9):  # akar tunjang melengkung ke air
        side = -1 if i % 2 else 1
        reach = side * (26 + 20 * i) * s * rnd.uniform(.85, 1.1)
        start = water - (60 + 15 * i) * s
        out.append(f'<path d="M{x:.0f} {start:.0f}C{x+reach*.7:.0f} {start-14*s:.0f} {x+reach:.0f} {start+30*s:.0f} {x+reach*1.08:.0f} {water+18*s:.0f}" stroke="{trunk}" stroke-width="{(11-i*.7)*s:.1f}" fill="none" stroke-linecap="round"/>')
    out.append(f'<path d="M{x:.0f} {water-40*s:.0f}C{x-8*s:.0f} {water-130*s:.0f} {x+14*s:.0f} {water-170*s:.0f} {x:.0f} {top:.0f}" stroke="{trunk}" stroke-width="{20*s:.1f}" fill="none"/>')
    spots = [(-120, 30), (120, 26), (-70, -24), (74, -30), (0, 0), (-160, 70), (160, 66), (0, -62), (-40, 30), (44, 34)]
    for dx, dy in spots:
        bx, by = x + dx * s, top + dy * s
        out.append(f'<path d="M{x:.0f} {top+70*s:.0f}Q{(x+bx)/2:.0f} {by+34*s:.0f} {bx:.0f} {by:.0f}" stroke="{trunk}" stroke-width="{8*s:.1f}" fill="none"/>')
    for dx, dy in spots:
        out.append(cluster(x + dx * s, top + dy * s, 13, 74 * s, colors, vein, rnd, -215, 35))
    return "".join(out)


def page(w: int, h: int, body: str, extra: str = "") -> str:
    grain = ('<filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="4"/>'
             '<feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 .95"/></filter>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" fill="none"><defs>{grain}{extra}</defs>'
            f'{body}<rect width="{w}" height="{h}" filter="url(#g)" opacity=".2"/></svg>')


def grad(i: str, *stops: tuple[float, str]) -> str:
    return f'<linearGradient id="{i}" x1="0" y1="0" x2="0" y2="1">' + "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops) + "</linearGradient>"


def ripples(w: int, top: int, h: int, color: str, seed: int, cx: float | None = None) -> str:
    rnd, out = random.Random(seed), []
    y = float(top) + 10
    while y < h:
        depth = (y - top) / (h - top)
        for _ in range(int(7 - 3 * depth)):
            length = rnd.uniform(30, 130) * (0.5 + depth)
            x = rnd.gauss(cx, 60 + 170 * depth) if cx else rnd.uniform(0, w)
            out.append(f'<path d="M{x-length/2:.0f} {y:.0f}h{length:.0f}" stroke="{color}" stroke-width="{2+4*depth:.1f}" stroke-linecap="round" opacity="{rnd.uniform(.35,.9):.2f}"/>')
        y += 11 + 20 * depth
    return "".join(out)


def bakau() -> str:
    w, h, r = 1600, 1000, random.Random(3)
    b = f'<rect width="{w}" height="{h}" fill="url(#s)"/><circle cx="1010" cy="430" r="150" fill="#fff0c9"/>'
    b += ridge(w, 520, 34, 5, "#c98f78", h) + ridge(w, 560, 22, 9, "#8a6f74", h)
    b += f'<rect y="600" width="{w}" height="400" fill="url(#a)"/>' + ripples(w, 604, h, "#ffe2ab", 2, 1010) + ripples(w, 640, h, "#1c5660", 8)
    b += mangrove(620, 690, .62, ["#2f6b5c", "#3b7a62", "#27594f"], "#2a3d3f", "#4f8d70", r)
    b += mangrove(1360, 760, 1.05, ["#1c4c43", "#25604f", "#2f7058", "#163d39"], "#15282b", "#4a8a67", r)
    b += mangrove(210, 850, 1.55, ["#0f3431", "#17463d", "#205545", "#0c2a2a"], "#0b1c1f", "#3a7a5b", r)
    return page(w, h, b, grad("s", (0, "#f0a27a"), (.45, "#f7cf9c"), (.62, "#fbe3b5")) + grad("a", (0, "#e2a97f"), (.3, "#5f8f8c"), (1, "#123f49")))


def bibit() -> str:
    w, h, r = 1000, 1300, random.Random(12)
    b = f'<rect width="{w}" height="{h}" fill="url(#s)"/><circle cx="700" cy="330" r="170" fill="#ffe08a"/>' + ridge(w, 610, 30, 3, "#7fb08c", h) + ridge(w, 680, 18, 7, "#4f8f74", h)
    b += '<path d="M0 760H1000V1300H0Z" fill="#6b4a36"/>'
    for row, (y, s, n) in enumerate([(850, .62, 7), (1010, .86, 5), (1240, 1.25, 4)]):
        shade = ["#2b2f3a", "#222630", "#171a22"][row]
        for i in range(n):
            x = (i + (.5 if row % 2 else .15)) * w / (n - .35)
            pw, ph = 60 * s, 130 * s
            b += f'<path d="M{x:.0f} {y-ph:.0f}V{y-ph-190*s:.0f}" stroke="#355f3c" stroke-width="{7*s:.1f}"/>'
            for k in range(3):
                yy, size = y - ph - (55 + 62 * k) * s, (118 - 14 * k) * s
                b += leaf(x, yy, size, size * .25, -28 + r.uniform(-8, 8), ["#3f8a55", "#5aa562", "#7fc06c"][k], "#cfe7a4")
                b += leaf(x, yy, size, size * .25, -152 + r.uniform(-8, 8), ["#2f7449", "#4a9558", "#6cb163"][k], "#cfe7a4")
            b += f'<path d="M{x-pw:.0f} {y-ph:.0f}H{x+pw:.0f}L{x+pw*.86:.0f} {y:.0f}H{x-pw*.86:.0f}Z" fill="{shade}"/><ellipse cx="{x:.0f}" cy="{y-ph:.0f}" rx="{pw:.0f}" ry="{pw*.24:.0f}" fill="#4a3123"/>'
            b += f'<path d="M{x-pw*.55:.0f} {y-ph*.72:.0f}L{x-pw*.48:.0f} {y-ph*.12:.0f}" stroke="#5d6474" stroke-width="{4*s:.1f}" stroke-linecap="round"/>'
    return page(w, h, b, grad("s", (0, "#9ed8d6"), (.5, "#e5efc9")))


def pilah() -> str:
    w, h, r = 1600, 1000, random.Random(8)
    b = f'<rect width="{w}" height="{h}" fill="#e9b44c"/><path d="M0 700H1600V1000H0Z" fill="#c9822f"/><path d="M0 0H1600V90H0Z" fill="#d79a35"/>'
    bins = [(300, "#2f6f5e", "#24584b", "daun"), (800, "#c4472f", "#a13722", "botol"), (1300, "#2d4f7c", "#223e63", "kertas")]
    for x, c, d, kind in bins:
        if kind == "daun":
            b += cluster(x, 440, 17, 210, ["#4f9a5b", "#78b65a", "#2f7449", "#b8c95a"], "#dcebb0", r, -165, -15)
        elif kind == "botol":
            for dx, a, col in [(-95, -14, "#d6efe9"), (5, 4, "#a8dcd8"), (100, 15, "#e9f5ef")]:
                b += f'<g transform="translate({x+dx} 450) rotate({a})"><path d="M-42 60V-120C-42 -160 -18 -165 -18 -200H18C18 -165 42 -160 42 -120V60Z" fill="{col}"/><rect x="-22" y="-228" width="44" height="30" rx="5" fill="#2d4f7c"/><path d="M-42 -80H42V-20H-42Z" fill="#f4f1e4"/><path d="M-26 40V-110" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>'
        else:
            for dx, a, col in [(-90, -20, "#f7f0dd"), (90, 17, "#e8dcc0"), (0, -3, "#fffaf0")]:
                lines = "".join(f'<path d="M-62 {-190+i*34}H{62 if i%3 else 20}" stroke="#a89b80" stroke-width="7"/>' for i in range(6))
                b += f'<g transform="translate({x+dx} 460) rotate({a})"><rect x="-88" y="-230" width="176" height="290" fill="{col}"/>{lines}</g>'
        b += f'<ellipse cx="{x}" cy="865" rx="230" ry="26" fill="#8d571d" opacity=".55"/><path d="M{x-200} 440H{x+200}L{x+165} 860H{x-165}Z" fill="{c}"/><path d="M{x+70} 440H{x+200}L{x+165} 860H{x+58}Z" fill="{d}"/><rect x="{x-222}" y="408" width="444" height="56" rx="12" fill="{d}"/>'
        b += "".join(f'<path d="M{x+k} 510L{x+k*.84:.0f} 810" stroke="#fff" stroke-opacity=".16" stroke-width="9" stroke-linecap="round"/>' for k in (-130, -65, 0, 65, 130))
    return page(w, h, b)


def kebun() -> str:
    w, h, r = 1600, 1000, random.Random(21)
    b = f'<rect width="{w}" height="{h}" fill="url(#s)"/>'
    x = -20
    while x < w:  # deretan rumah kampung
        bw = r.randint(170, 260); top = r.randint(330, 420); wall = r.choice(["#f3e3c8", "#e7c9a5", "#d9e2d3", "#f0d3b8"])
        b += f'<rect x="{x}" y="{top}" width="{bw}" height="400" fill="{wall}"/><path d="M{x-22} {top}L{x+bw*.5:.0f} {top-95}L{x+bw+22} {top}Z" fill="{r.choice(["#b8573a", "#a1482f", "#c46a45"])}"/>'
        b += f'<rect x="{x+bw*.2:.0f}" y="{top+55}" width="{bw*.24:.0f}" height="75" fill="#4f7d84"/><rect x="{x+bw*.6:.0f}" y="{top+55}" width="{bw*.2:.0f}" height="170" fill="#6d4a35"/>'
        x += bw + 26
    b += ridge(w, 610, 16, 4, "#5f9a58", h)
    for y, s, soil, cols in [(720, .7, "#7a5236", ["#6fae55", "#8cc063", "#549447"]), (850, 1.0, "#64412b", ["#4f9a4c", "#74b556", "#3b8044"]), (1010, 1.45, "#4c3020", ["#2f7a44", "#58a14e", "#23653b"])]:
        b += f'<path d="M0 {y-28*s:.0f}Q800 {y-62*s:.0f} 1600 {y-28*s:.0f}V{y+90}H0Z" fill="{soil}"/>'
        gap = 150 * s
        for i in range(int(w / gap) + 2):
            px, py = i * gap - 20 + r.uniform(-8, 8), y - 38 * s
            b += cluster(px, py, 12, 88 * s, cols, "#c5e08d", r, -175, -5)
            if i % 3 == 1:
                b += "".join(f'<circle cx="{px+dx*s:.0f}" cy="{py-dy*s:.0f}" r="{15*s:.0f}" fill="#e2492f"/><circle cx="{px+(dx-5)*s:.0f}" cy="{py-(dy+5)*s:.0f}" r="{4*s:.0f}" fill="#ffb59b"/>' for dx, dy in [(-34, 26), (26, 40), (4, 12)])
    return page(w, h, b, grad("s", (0, "#8fcfd6"), (.45, "#eaf0d2")))


for name, fn in {"bakau": bakau, "bibit": bibit, "pilah": pilah, "kebun": kebun}.items():
    (OUT / f"{name}.svg").write_text(fn())

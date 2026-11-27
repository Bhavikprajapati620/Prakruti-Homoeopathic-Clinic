from collections import deque
from pathlib import Path

from PIL import Image

ROOT = Path(r"c:\Users\bhavi\Desktop\Prakruti Homoeopathic Clinic")
# Prefer the original asset if present; otherwise use current logo
CANDIDATES = [
    Path(r"C:\Users\bhavi\.cursor\projects\c-Users-bhavi-Desktop-Prakruti-Homoeopathic-Clinic\assets\prakriti-2e4f82ae-3087-4fdb-bf00-a5acfa08e064.png"),
    ROOT / "prakriti_logo.png",
]


def is_bg(r: int, g: int, b: int, a: int) -> bool:
    """Near-black / dark neutral background only; keep green logo ink."""
    if a < 12:
        return True
    mx = max(r, g, b)
    mn = min(r, g, b)
    # Preserve green-dominant logo strokes/text
    if g >= r + 10 and g >= b + 6 and g > 28:
        return False
    if mx - mn > 22:
        return False
    return mx <= 55


def main() -> None:
    src = next((p for p in CANDIDATES if p.exists()), None)
    if src is None:
        raise SystemExit("logo source not found")

    img = Image.open(src).convert("RGBA")
    pixels = img.load()
    w, h = img.size

    visited = [[False] * h for _ in range(w)]
    q: deque[tuple[int, int]] = deque()

    def try_add(x: int, y: int) -> None:
        if 0 <= x < w and 0 <= y < h and not visited[x][y]:
            r, g, b, a = pixels[x, y]
            if is_bg(r, g, b, a):
                visited[x][y] = True
                q.append((x, y))

    for x in range(w):
        try_add(x, 0)
        try_add(x, h - 1)
    for y in range(h):
        try_add(0, y)
        try_add(w - 1, y)

    while q:
        x, y = q.popleft()
        pixels[x, y] = (0, 0, 0, 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            try_add(nx, ny)

    # Soft-clean leftover near-black fringe around transparent areas
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if a == 0:
                continue
            if is_bg(r, g, b, a):
                # Only clear if touching transparency (edge fringe)
                neighbors = (
                    (x - 1, y),
                    (x + 1, y),
                    (x, y - 1),
                    (x, y + 1),
                )
                if any(
                    0 <= nx < w and 0 <= ny < h and pixels[nx, ny][3] == 0
                    for nx, ny in neighbors
                ):
                    pixels[x, y] = (0, 0, 0, 0)

    out_root = ROOT / "prakriti_logo.png"
    out_public = ROOT / "public" / "prakriti_logo.png"
    img.save(out_root, "PNG")
    img.save(out_public, "PNG")
    print(f"saved transparent logo from {src.name} ({w}x{h})")


if __name__ == "__main__":
    main()

"""Build the cropped card images from embedded images extracted to raw/."""
from pathlib import Path
import json
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "raw"
DEST = ROOT / "public" / "img"
POSITIONS = ROOT / "src" / "data" / "positions.json"
POSITIONS_TS = ROOT / "src" / "data" / "positions.ts"
XRAY_INDEX = {9:1, 10:1, 11:1, 12:2, 13:1, 14:1, 15:2, 16:1, 17:2, 18:1,
              19:2, 20:2, 21:2, 22:2, 23:2, 24:2, 25:1, 26:3, 27:3,
              28:1, 29:2, 30:3, 31:1, 33:2, 34:2}

def source_for(page: int, pose_id: str) -> Path:
    if pose_id == "forearm-ap": return RAW / "p26-img2.jpeg"
    path = RAW / f"p{page:02d}-img0.jpeg"
    if not path.exists(): path = RAW / f"p{page:02d}-img0.png"
    return path

positions = json.loads(POSITIONS.read_text(encoding="utf-8"))
for position in positions:
    page, pose_id = position["page"], position["id"]
    image = Image.open(source_for(page, pose_id)).convert("RGB")
    if page in (5, 6, 7):
        photo_bottom = {5: 398, 6: 340, 7: 350}[page]
        image = image.crop((0, 70, image.width, photo_bottom))
    elif page == 8:
        image = image.crop((0, 0, 480, image.height))
    elif page == 30:
        second = Image.open(RAW / "p30-img2.jpeg").convert("RGB")
        h = 420
        a = image.resize((round(image.width*h/image.height), h), Image.Resampling.LANCZOS)
        b = second.resize((round(second.width*h/second.height), h), Image.Resampling.LANCZOS)
        image = Image.new("RGB", (a.width+b.width+18, h+36), (13, 16, 21))
        image.paste(a, (0, 18)); image.paste(b, (a.width+18, 18))
    elif page == 34:
        # Keep the elbow/forearm demonstration in frame while excluding the face.
        image = image.crop((8, 180, 172, 360))

    photo = DEST / "photo" / f"{pose_id}.webp"
    clean = DEST / "clean" / f"{pose_id}.webp"
    photo.parent.mkdir(parents=True, exist_ok=True); clean.parent.mkdir(parents=True, exist_ok=True)
    image.thumbnail((1280, 1280), Image.Resampling.LANCZOS)
    image.save(photo, "WEBP", quality=88, method=6)

    clean_image = image.copy()
    if page == 28:
        # The source diagram has a blue CR X; cover it for landmark questions.
        # Sample a nearby skin tone so the arm stays legible without the answer mark.
        src = Image.open(source_for(page, pose_id)).convert("RGB")
        clean_image = src.copy()
        color = src.getpixel((344, 319))
        ImageDraw.Draw(clean_image).rounded_rectangle((350, 307, 379, 342), radius=3, fill=color)
        clean_image.thumbnail((1280, 1280), Image.Resampling.LANCZOS)
    clean_image.save(clean, "WEBP", quality=88, method=6)

    xray = None
    if page in (5, 6, 7):
        composite = Image.open(RAW / f"p{page:02d}-img0.jpeg").convert("RGB")
        left = round(composite.width * .255); right = round(composite.width * .50)
        xray_top = {5: 400, 6: 342, 7: 352}[page]
        xray = composite.crop((left, xray_top, right, composite.height))
    elif page == 8:
        composite = Image.open(RAW / "p08-img0.jpeg").convert("RGB")
        xray = composite.crop((500, 0, composite.width, composite.height))
    elif page in XRAY_INDEX:
        idx = XRAY_INDEX[page]
        xray_path = RAW / f"p{page:02d}-img{idx}.jpeg"
        if not xray_path.exists(): xray_path = RAW / f"p{page:02d}-img{idx}.png"
        if xray_path.exists(): xray = Image.open(xray_path).convert("RGB")
    if xray is not None:
        xray.thumbnail((1280, 1280), Image.Resampling.LANCZOS)
        xray_out = DEST / "xray" / f"{pose_id}.webp"
        xray_out.parent.mkdir(parents=True, exist_ok=True)
        xray.save(xray_out, "WEBP", quality=88, method=6)
        position["images"]["xray"] = f"/img/xray/{pose_id}.webp"

print(f"Built {len(positions)} positioning images in {DEST}")
POSITIONS.write_text(json.dumps(positions, ensure_ascii=False, indent=2), encoding="utf-8")
POSITIONS_TS.write_text("import type { Position } from './types';\n\nexport const positions: Position[] = " + json.dumps(positions, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")

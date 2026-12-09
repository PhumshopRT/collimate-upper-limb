"""Build the cropped card images from embedded images extracted to raw/."""
from pathlib import Path
import json
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "raw"
DEST = ROOT / "public" / "img"
POSITIONS = ROOT / "src" / "data" / "positions.json"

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
        image = image.crop((0, 70, image.width, 398))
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

print(f"Built {len(positions)} positioning images in {DEST}")

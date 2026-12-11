from pathlib import Path
import pymupdf

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "source" / "การจัดท่า upper limb(1).pdf"
OUT = ROOT / "raw"
OUT.mkdir(exist_ok=True)

doc = pymupdf.open(PDF)
for pno in range(4, 57):  # PDF pages 5-57, inclusive; pages 58-59 are blank
    page = doc[pno]
    for i, image_ref in enumerate(page.get_images(full=True)):
        extracted = doc.extract_image(image_ref[0])
        target = OUT / f"p{pno+1:02d}-img{i}.{extracted['ext']}"
        target.write_bytes(extracted["image"])
    page.get_pixmap(dpi=200).save(str(OUT / f"p{pno+1:02d}-full.png"))
print(f"Rendered pages 5-34 and extracted images into {OUT}")

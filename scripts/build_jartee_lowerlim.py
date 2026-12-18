"""Build Lowerlim 1.1 & 1.2 (ของจารตี๋) flashcards and cropped WebP assets.

Primary source:
  source/บทที่ 4 Lower extremity.pdf
  (79 pages, อาจารย์ อภิชาติ เตมีพัฒนพงษา)

Note on PDF page 79: page 79 in the source PDF is an exact duplicate of page 78
(2.2.9.3. Femur Lateral cross table). This builder extracts native 1240x1754 page
images into raw/jartee_native/, crops clean spoiler-free pose photos, reference
diagrams, and X-rays, and safely merges chapters "jartee-lower-1.1" and
"jartee-lower-1.2" into src/data/positions.json & src/data/positions.ts without
touching Upperlim 1.1/1.2 or Lowerlim 1.1/1.2 (อ.สมพัน).
"""
from __future__ import annotations

import json
from pathlib import Path

import pymupdf
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "source" / "บทที่ 4 Lower extremity.pdf"
RAW = ROOT / "raw"
NATIVE = RAW / "jartee_native"
DATA = ROOT / "src" / "data"
PUBLIC = ROOT / "public"
IMG_ROOT = PUBLIC / "img"


def ensure_native_pages(doc: pymupdf.Document) -> None:
    NATIVE.mkdir(parents=True, exist_ok=True)
    for pno in range(23, 79):
        existing = list(NATIVE.glob(f"p{pno:02d}.*"))
        if existing:
            continue
        imgs = doc[pno - 1].get_images(full=True)
        if not imgs:
            continue
        info = doc.extract_image(imgs[0][0])
        (NATIVE / f"p{pno:02d}.{info['ext']}").write_bytes(info["image"])


def load_crop(pno: int, box: tuple[int, int, int, int]) -> Image.Image:
    matches = list(NATIVE.glob(f"p{pno:02d}.*"))
    if not matches:
        raise FileNotFoundError(f"Missing extracted native image for page {pno}")
    im = Image.open(matches[0]).convert("RGB")
    return im.crop(box)


def compose_crops(
    specs: list[tuple[int, tuple[int, int, int, int]]],
    direction: str = "horizontal",
    gap: int = 12,
    bg: str = "white",
) -> Image.Image:
    imgs = [load_crop(pno, box) for pno, box in specs]
    if len(imgs) == 1:
        return imgs[0]
    if direction == "vertical":
        target_w = max(im.width for im in imgs)
        resized = [
            im.resize((target_w, round(im.height * target_w / im.width)), Image.Resampling.LANCZOS)
            for im in imgs
        ]
        canvas = Image.new(
            "RGB",
            (target_w, sum(im.height for im in resized) + gap * (len(resized) - 1)),
            bg,
        )
        y = 0
        for im in resized:
            canvas.paste(im, (0, y))
            y += im.height + gap
        return canvas

    target_h = max(im.height for im in imgs)
    resized = [
        im.resize((round(im.width * target_h / im.height), target_h), Image.Resampling.LANCZOS)
        for im in imgs
    ]
    canvas = Image.new(
        "RGB",
        (sum(im.width for im in resized) + gap * (len(resized) - 1), target_h),
        bg,
    )
    x = 0
    for im in resized:
        canvas.paste(im, (x, 0))
        x += im.width + gap
    return canvas


def compose_grid_2col(
    specs: list[tuple[int, tuple[int, int, int, int]]],
    gap: int = 10,
    bg: str = "white",
) -> Image.Image:
    rows = []
    for i in range(0, len(specs), 2):
        chunk = specs[i : i + 2]
        rows.append(chunk)
    row_imgs = []
    for chunk in rows:
        imgs = [load_crop(p, b) for p, b in chunk]
        if len(imgs) == 1:
            row_imgs.append(imgs[0])
        else:
            th = max(im.height for im in imgs)
            res = [
                im.resize((round(im.width * th / im.height), th), Image.Resampling.LANCZOS)
                for im in imgs
            ]
            row_canvas = Image.new("RGB", (sum(im.width for im in res) + gap, th), bg)
            row_canvas.paste(res[0], (0, 0))
            row_canvas.paste(res[1], (res[0].width + gap, 0))
            row_imgs.append(row_canvas)
    max_w = max(r.width for r in row_imgs)
    scaled = [
        r.resize((max_w, round(r.height * max_w / r.width)), Image.Resampling.LANCZOS)
        for r in row_imgs
    ]
    canvas = Image.new(
        "RGB",
        (max_w, sum(r.height for r in scaled) + gap * (len(scaled) - 1)),
        bg,
    )
    y = 0
    for r in scaled:
        canvas.paste(r, (0, y))
        y += r.height + gap
    return canvas


def save_webp(img: Image.Image, out_path: Path, max_dim: int = 1280) -> None:
    im = img.copy()
    if max(im.size) > max_dim:
        im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    im.save(out_path, "WEBP", quality=88, method=6)


def cr(text: str, landmarks: list[str], angle=None, angle_options=None):
    value: dict = {"textTh": text, "landmarks": landmarks, "targets": []}
    if angle:
        value["angle"] = {"deg": angle[0], "toward": angle[1]}
    if angle_options:
        value["angleOptions"] = [{"deg": a, "toward": d} for a, d in angle_options]
    return value


def exposure(
    kvp: int | list[int],
    mas: int | list[int],
    sid: int | list[int] | None,
    grid: bool | None,
    grid_note: str | None = None,
):
    obj: dict = {"kVp": kvp, "mAs": mas, "sidInch": sid, "grid": grid}
    if grid_note:
        obj["gridNoteTh"] = grid_note
    return obj


confusable_groups = [
    ["jartee-toe-ap", "jartee-toe-ap-axial", "jartee-toe-oblique"],
    ["jartee-toe-big-2nd-lateral", "jartee-toe-3rd-5th-lateral"],
    ["jartee-sesamoid-lewis", "jartee-sesamoid-holly", "jartee-sesamoid-lateral"],
    ["jartee-foot-ap", "jartee-foot-ap-axial", "jartee-foot-ap-standing"],
    [
        "jartee-foot-medial-oblique",
        "jartee-foot-lateral-oblique",
        "jartee-foot-lateral",
        "jartee-foot-lateral-standing",
    ],
    [
        "jartee-calcaneus-plantodorsal",
        "jartee-calcaneus-dorsoplantar",
        "jartee-calcaneus-lateral",
    ],
    [
        "jartee-ankle-ap",
        "jartee-ankle-ap-standing",
        "jartee-ankle-mortise",
        "jartee-ankle-medial-oblique",
        "jartee-ankle-lateral-oblique",
    ],
    [
        "jartee-ankle-lateral-mediolateral",
        "jartee-ankle-lateral-lateromedial",
        "jartee-ankle-lateral-cross-table",
    ],
    [
        "jartee-leg-ap",
        "jartee-leg-lateral",
        "jartee-leg-lateral-cross-table",
        "jartee-leg-ap-medial-oblique",
        "jartee-leg-ap-lateral-oblique",
    ],
    [
        "jartee-knee-ap",
        "jartee-knee-ap-standing",
        "jartee-knee-medial-oblique",
        "jartee-knee-lateral-oblique",
    ],
    [
        "jartee-knee-lateral",
        "jartee-knee-lateral-standing",
        "jartee-knee-lateral-cross-table",
    ],
    [
        "jartee-knee-skyline-settegast",
        "jartee-knee-skyline-hughston",
        "jartee-knee-skyline-merchant",
    ],
    [
        "jartee-knee-intercondylar-beclere",
        "jartee-knee-intercondylar-camp-coventry",
        "jartee-knee-intercondylar-holmblad",
    ],
    [
        "jartee-patella-pa",
        "jartee-patella-lateral",
        "jartee-patella-skyline-settegast",
        "jartee-patella-skyline-hughston",
    ],
    [
        "jartee-femur-ap",
        "jartee-femur-lateral",
        "jartee-femur-lateral-cross-table",
    ],
]


rows = [
    # ==================== JARTEE LOWERLIM 1.1 (26 cards: Toe -> Ankle) ====================
    {
        "id": "jartee-toe-ap",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.1.1",
        "page": 23,
        "referencePages": [23, 24],
        "region": "toe",
        "name": "Toe AP (1st–5th & Big Toe)",
        "positioningTh": "ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้น วางนิ้วเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Metatarsophalangeal joint (ข้อต่อระหว่าง Metatarsal bone ต่อกับ Proximal phalange) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["mtp"],
            ("0", "none"),
        ),
        "exposure": exposure(40, 3, 40, False),
        "photo_specs": [(23, (186, 842, 1054, 1542)), (24, (162, 902, 622, 1546))],
        "xray_specs": [(24, (214, 166, 1022, 822)), (24, (646, 890, 1078, 1546))],
        "kind": "composite",
        "tipTh": "PDF หน้า 23–24 (เอกสารหน้า 22–23) แสดงทั้ง 1st–5th Toe AP และ Big Toe AP",
    },
    {
        "id": "jartee-toe-ap-axial",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.1.2",
        "page": 25,
        "region": "toe",
        "name": "Toe AP Axial (15°)",
        "positioningTh": "ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้น วางนิ้วเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์ (ท่านี้จะเห็น Proximal & Distal interphalangeal joint และ MTP joint ได้ชัดเจน)",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Metatarsophalangeal joint (ข้อต่อระหว่าง Metatarsal bone ต่อกับ Proximal phalange) โดยเอียงหลอดเอกซเรย์ทำมุม 15° ไปทางข้อเท้า",
            ["mtp"],
            ("15", "ankle"),
        ),
        "exposure": exposure(40, 3, 40, False),
        "photo_specs": [(25, (150, 526, 1082, 882))],
        "xray_specs": [(25, (154, 954, 1090, 1338))],
        "kind": "composite",
    },
    {
        "id": "jartee-toe-oblique",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.1.3",
        "page": 26,
        "region": "toe",
        "name": "Toe Oblique (Medial 30–45°)",
        "positioningTh": "ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้น วางนิ้วเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ จากนั้นเอียงเท้าและฝ่าเท้าเข้าหาลำตัวจนเท้าเอียงทำมุม 30–45° ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Metatarsophalangeal joint (ข้อต่อระหว่าง Metatarsal bone ต่อกับ Proximal phalange) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["mtp"],
            ("0", "none"),
        ),
        "exposure": exposure(42, 3, 40, False),
        "photo_specs": [(26, (146, 522, 1074, 966))],
        "xray_specs": [(26, (146, 1038, 1090, 1494))],
        "kind": "composite",
    },
    {
        "id": "jartee-toe-big-2nd-lateral",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.1.4",
        "page": 27,
        "region": "toe",
        "name": "Big Toe – Second Toe Lateral",
        "positioningTh": "ถ่ายแบบ Lateromedial projection ให้ผู้ป่วยนั่งหรือนอนตะแคงข้าง จากนั้นตะแคงฝ่าเท้าด้านในชิดแผ่นรับภาพ เหยียดนิ้วที่ต้องการดู ใช้อุปกรณ์โปร่งรังสีแยกนิ้ว (เช่น เทป ผ้าก๊อซ ไม้ไอศกรีม ไม้กดลิ้น ไม้บรรทัดพลาสติก เชือก) เพื่อป้องกันการซ้อนทับ ให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Interphalangeal joint ของ Big toe หรือ Proximal interphalangeal joint ของ Second toe ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["ip-big-pip-2nd"],
            ("0", "none"),
        ),
        "exposure": exposure(42, 3, 40, False),
        "photo_specs": [(27, (150, 530, 676, 938)), (27, (150, 1006, 950, 1314))],
        "photo_layout": "vertical",
        "xray_specs": [(27, (682, 530, 1090, 938)), (27, (956, 1006, 1082, 1314))],
        "kind": "composite",
    },
    {
        "id": "jartee-toe-3rd-5th-lateral",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.1.5",
        "page": 28,
        "region": "toe",
        "name": "3rd–5th Toe Lateral",
        "positioningTh": "ถ่ายแบบ Mediolateral projection ให้ผู้ป่วยนั่งหรือนอนตะแคงข้างที่เจ็บ จากนั้นตะแคงฝ่าเท้าด้านนอกชิดแผ่นรับภาพ เหยียดนิ้วที่ต้องการดู ใช้อุปกรณ์แยกนิ้วเพื่อป้องกันการซ้อนทับ ให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Proximal interphalangeal joint ของนิ้วที่ 3–5 ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["pip-3-5-toe"],
            ("0", "none"),
        ),
        "exposure": exposure(42, 3, 40, False),
        "photo_specs": [
            (28, (170, 482, 618, 806)),
            (28, (174, 822, 626, 1150)),
            (28, (174, 1162, 626, 1490)),
        ],
        "xray_specs": [
            (28, (682, 482, 1066, 810)),
            (28, (682, 822, 1066, 1154)),
            (28, (838, 1162, 1066, 1494)),
        ],
        "kind": "composite",
    },
    {
        "id": "jartee-sesamoid-lewis",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.2.1",
        "page": 29,
        "referencePages": [29, 30],
        "region": "foot",
        "name": "Sesamoid Tangential (Lewis Method)",
        "positioningTh": "ให้ผู้ป่วยนอนคว่ำบนเตียง กระดกข้อเท้าลงเล็กน้อย ส่วนนิ้วหัวแม่เท้ากระดกขึ้นให้แนบชิดแผ่นรับภาพ",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ First metatarsophalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["mtp1"],
            ("0", "none"),
        ),
        "exposure": exposure(42, 3, 40, False),
        "photo_specs": [(29, (274, 1066, 966, 1542))],
        "diagram_specs": [(29, (146, 618, 610, 998))],
        "xray_specs": [(30, (150, 754, 606, 1362)), (30, (634, 750, 1094, 1354))],
        "tipTh": "สไลด์หน้า 29–30 สอน Sesamoid bone tangential projection คู่กันทั้ง Lewis และ Holly method",
    },
    {
        "id": "jartee-sesamoid-holly",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.2.1",
        "page": 30,
        "referencePages": [29, 30],
        "region": "foot",
        "name": "Sesamoid Tangential (Holly Method)",
        "positioningTh": "ให้ผู้ป่วยนั่งหรือนอนหงายบนเตียง เหยียดขาตรง กระดกข้อเท้าลง ส่วนนิ้วหัวแม่เท้ากระดกขึ้น อาจใช้เชือกหรือผ้าคล้องนิ้วเท้าทั้งห้าแล้วดึงเพื่อแยกนิ้วเท้าออกไม่ให้บัง Sesamoid bone ให้ส่วนหลังของกระดูกส้นเท้าแนบชิดแผ่นรับภาพ ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ First metatarsophalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["mtp1"],
            ("0", "none"),
        ),
        "exposure": exposure(42, 3, 40, False),
        "photo_specs": [(30, (234, 166, 1006, 674))],
        "diagram_specs": [(29, (613, 618, 1078, 998))],
        "xray_specs": [(30, (150, 754, 606, 1362)), (30, (634, 750, 1094, 1354))],
    },
    {
        "id": "jartee-sesamoid-lateral",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.2.2",
        "page": 31,
        "region": "foot",
        "name": "Sesamoid Bone Lateral (Causton Method)",
        "positioningTh": "ถ่ายแบบ Lateromedial tangential projection (Causton method) ให้ผู้ป่วยนั่งหรือนอนตะแคงข้าง จากนั้นตะแคงฝ่าเท้าด้านในให้ชิดแผ่นรับภาพ กระดกนิ้วหัวแม่เท้าขึ้นเล็กน้อย ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ First metatarsophalangeal joint หรือบริเวณจุดนูนที่สุดที่คลำได้ใต้ฝ่าเท้า โดยเอียงหลอดเอกซเรย์ทำมุม 40° ไปทางส้นเท้า",
            ["mtp1"],
            ("40", "heel"),
        ),
        "exposure": exposure(42, 3, 40, False),
        "photo_specs": [(31, (146, 478, 695, 854))],
        "diagram_specs": [(31, (700, 478, 1086, 854))],
        "xray_specs": [(31, (242, 938, 994, 1398))],
    },
    {
        "id": "jartee-foot-ap",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.3.1",
        "page": 32,
        "region": "foot",
        "name": "Foot AP",
        "positioningTh": "ถ่ายแบบ Dorsoplantar projection ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้นวางเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["base-mt3"],
            ("0", "none"),
        ),
        "exposure": exposure(42, 3, 40, False),
        "photo_specs": [(32, (146, 486, 654, 878)), (32, (662, 486, 954, 878))],
        "xray_specs": [(32, (198, 946, 526, 1534)), (32, (554, 946, 1038, 1534))],
        "kind": "composite",
    },
    {
        "id": "jartee-foot-ap-axial",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.3.2",
        "page": 33,
        "region": "foot",
        "name": "Foot AP Axial (10°)",
        "positioningTh": "ถ่ายแบบ Dorsoplantar projection ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้นวางเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์ (ท่านี้จะเห็นข้อต่อในเท้าได้ชัดเจนขึ้น)",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone โดยเอียงหลอดเอกซเรย์ทำมุม 10° ไปทางข้อเท้า",
            ["base-mt3"],
            ("10", "ankle"),
        ),
        "exposure": exposure(42, 3, 40, False),
        "photo_specs": [(33, (146, 522, 750, 1086))],
        "xray_specs": [(33, (760, 522, 1090, 1086))],
        "tipTh": "ภาพที่ได้เห็นกระดูกนิ้วเท้า ฝ่าเท้า ข้อเท้า ส่วนปลายของ Tibia และ Fibula รวมถึงข้อต่อบริเวณเท้าและ Soft tissue",
    },
    {
        "id": "jartee-foot-ap-standing",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.3.3",
        "page": 34,
        "region": "foot",
        "name": "Foot AP Standing (Weight Bearing)",
        "positioningTh": "เป็นการยืนลงน้ำหนักที่เท้า มักถ่ายในผู้ป่วย Flat Foot · ถ่ายแบบ Dorsoplantar projection ให้ผู้ป่วยยืนขึ้นวางเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone โดยเอียงหลอดเอกซเรย์ทำมุม 15° ไปทางส้นเท้า",
            ["base-mt3"],
            ("15", "heel"),
        ),
        "exposure": exposure(42, 3, 40, False),
        "photo_specs": [(34, (150, 522, 1090, 890))],
        "xray_specs": [(34, (162, 910, 1090, 1430))],
        "kind": "composite",
    },
    {
        "id": "jartee-foot-medial-oblique",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.3.4",
        "page": 35,
        "referencePages": [35, 36],
        "region": "foot",
        "name": "Foot Medial Oblique (30–45°)",
        "positioningTh": "โดยทั่วไปถ้าแพทย์สั่ง Foot Oblique ให้ถ่ายท่า Medial oblique · ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าข้างที่เจ็บขึ้น วางเท้าในท่าตรงลงบนฟิล์มเอกซเรย์ หมุนเท้าเข้าด้านในจนเท้าทำมุม 30–45° กับฟิล์ม ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรง ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["base-mt3"],
            ("0", "none"),
        ),
        "exposure": exposure(44, 3, 40, False),
        "photo_specs": [(35, (150, 658, 646, 1050)), (35, (802, 658, 1090, 1050))],
        "xray_specs": [(36, (150, 166, 486, 798)), (36, (542, 166, 1046, 806))],
        "kind": "composite",
    },
    {
        "id": "jartee-foot-lateral-oblique",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.3.4",
        "page": 35,
        "referencePages": [35, 36],
        "region": "foot",
        "name": "Foot Lateral Oblique (30–45°)",
        "positioningTh": "ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้นวางเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ หมุนเท้าเข้าด้านนอกจนกระทั่งฝ่าเท้าทำมุม 30–45° กับฟิล์ม ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรง ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["base-mt3"],
            ("0", "none"),
        ),
        "exposure": exposure(44, 3, 40, False),
        "photo_specs": [(35, (154, 1106, 650, 1494)), (35, (798, 1106, 1090, 1494))],
        "xray_specs": [(36, (158, 886, 474, 1538)), (36, (482, 882, 990, 1530))],
        "kind": "composite",
    },
    {
        "id": "jartee-foot-lateral",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.3.5",
        "page": 37,
        "region": "foot",
        "name": "Foot Lateral (Mediolateral & Lateromedial)",
        "positioningTh": "โดยทั่วไปถ้าแพทย์สั่ง Foot Lateral ให้ถ่ายท่า Mediolateral (นอนตะแคง วางด้านนอกของเท้าชิดฟิล์มจนทำมุมตั้งฉาก) ส่วน Lateromedial นอนตะแคงให้ด้านในชิดฟิล์ม เหยียดนิ้วเท้าทุกนิ้วตรง แนวแกนกลางฝ่าเท้าขนานแนวยาวฟิล์ม · เห็นกระดูกข้อเท้า ฝ่าเท้า และนิ้วเท้าซ้อนกัน ใช้ดู fracture, dislocation, soft tissue effusion, osteomyelitis และ foreign bodies",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["base-mt3"],
            ("0", "none"),
        ),
        "exposure": exposure(46, 3, 40, False),
        "photo_specs": [(37, (162, 838, 622, 1146)), (37, (630, 838, 1082, 1146))],
        "xray_specs": [(37, (322, 1218, 918, 1554))],
        "kind": "composite",
    },
    {
        "id": "jartee-foot-lateral-standing",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.3.6",
        "page": 38,
        "referencePages": [38, 39],
        "region": "foot",
        "name": "Foot Lateral Standing (Weight Bearing)",
        "positioningTh": "เป็นการยืนลงน้ำหนักที่เท้า มักถ่ายในผู้ป่วย Flat Foot เพื่อดู Longitudinal arch of foot · ถ่ายแบบ Lateromedial projection ให้ผู้ป่วยขึ้นยืนเอาเท้าข้างที่เจ็บลงบนแท่นที่ยึดฟิล์มแนวตั้ง เท้าด้านในชิดฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["base-mt3"],
            ("0", "none"),
        ),
        "exposure": exposure(46, 3, 40, False),
        "photo_specs": [
            (38, (154, 898, 606, 1202)),
            (38, (638, 898, 1082, 1206)),
            (38, (502, 1214, 734, 1542)),
        ],
        "diagram_specs": [(38, (150, 514, 1068, 886))],
        "xray_specs": [(39, (174, 166, 1066, 474)), (39, (174, 510, 1066, 838))],
        "xray_layout": "vertical",
        "kind": "composite",
        "tipTh": "ภาพที่ได้เห็นกระดูกนิ้วเท้า ฝ่าเท้า และข้อเท้าซ้อนทับกัน รวมถึงส่วนปลายของกระดูก Tibia และ Fibula ด้วย",
    },
    {
        "id": "jartee-calcaneus-plantodorsal",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.4.1",
        "page": 40,
        "referencePages": [40, 41, 42],
        "region": "calcaneus",
        "name": "Calcaneus Axial (Plantodorsal)",
        "positioningTh": "โดยทั่วไปถ้าแพทย์สั่ง Calcaneus Axial ให้ถ่ายท่า Plantodorsal · ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางเท้าบนฟิล์มเอกซเรย์ กระดกข้อเท้าขึ้น อาจใช้เชือกหรือผ้าคล้องฝ่าเท้าแล้วดึง เพื่อไม่ให้กระดูกฝ่าเท้าบังกระดูกส้นเท้า ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone โดยเอียงหลอดเอกซเรย์ทำมุม 40° ไปทางศีรษะ",
            ["base-mt3"],
            ("40", "head"),
        ),
        "exposure": exposure(50, 5, 40, False),
        "photo_specs": [(40, (146, 882, 1098, 1490))],
        "xray_specs": [(41, (598, 166, 1090, 738)), (42, (146, 166, 1094, 1050))],
    },
    {
        "id": "jartee-calcaneus-dorsoplantar",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.4.1",
        "page": 41,
        "referencePages": [40, 41, 42],
        "region": "calcaneus",
        "name": "Calcaneus Axial (Dorsoplantar)",
        "positioningTh": "ให้ผู้ป่วยนอนคว่ำบนเตียง เหยียดขาข้างที่เจ็บตรง วางเท้าบนถุงทรายหนุนข้อเท้าด้านหน้า นำแผ่นรับภาพวางตั้งฉากจากเตียงและสัมผัสผิวฝ่าเท้า",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ผิวด้านหลังของข้อเท้า (dorsal surface of the ankle joint) โดยเอียงหลอดเอกซเรย์ทำมุม 40° ไปทางส้นเท้า",
            ["posterior-ankle"],
            ("40", "heel"),
        ),
        "exposure": exposure(50, 5, 40, False),
        "photo_specs": [(41, (146, 166, 592, 738))],
        "diagram_specs": [(41, (146, 822, 764, 1274))],
        "xray_specs": [(41, (790, 822, 1094, 1274)), (42, (146, 166, 1094, 1050))],
        "tipTh": "หมายเหตุ: ข้อความในสไลด์หน้า 40 ระบุเอียงหลอด 40° ไปทางส้นเท้า ส่วนภาพวาดประกอบหน้า 41 พิมพ์ตัวเลข 45°",
    },
    {
        "id": "jartee-calcaneus-lateral",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.4.2",
        "page": 43,
        "region": "calcaneus",
        "name": "Calcaneus Lateral",
        "positioningTh": "ถ่ายแบบ Mediolateral projection ให้ผู้ป่วยนอนหรือนั่งบนเตียง ตะแคงเท้าข้างที่เจ็บลง ให้ด้านนอกชิดฟิล์มเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ ต่ำจากตาตุ่มด้านใน 1 นิ้ว (1 inch inferior to medial malleolus) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["one-inch-inferior-medial-malleolus"],
            ("0", "none"),
        ),
        "exposure": exposure(50, 3, 40, False),
        "photo_specs": [(43, (234, 434, 1010, 886))],
        "xray_specs": [(43, (230, 898, 1010, 1534))],
    },
    {
        "id": "jartee-ankle-ap",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.5.1",
        "page": 44,
        "region": "ankle",
        "name": "Ankle AP",
        "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางส้นเท้าด้านหลังบนฟิล์มเอกซเรย์ วางข้อเท้าให้ตรงและอยู่กึ่งกลางฟิล์ม งอข้อเท้าลงเล็กน้อย ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางระหว่าง medial malleolus และ lateral malleolus ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["midway-malleoli"],
            ("0", "none"),
        ),
        "exposure": exposure(50, 3, 40, False),
        "photo_specs": [(44, (190, 522, 710, 978))],
        "xray_specs": [(44, (742, 522, 1046, 982)), (44, (390, 990, 850, 1526))],
    },
    {
        "id": "jartee-ankle-ap-standing",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.5.2",
        "page": 45,
        "region": "ankle",
        "name": "Ankle AP Standing",
        "positioningTh": "ให้ผู้ป่วยยืนบนแท่นที่ยึดฟิล์มแนวตั้ง หันหน้าเข้าหาหลอดเอกซเรย์ จัดด้านหลังของข้อเท้าข้างที่เจ็บให้ตรง แนบชิดและอยู่กึ่งกลางฟิล์ม ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ถ่ายข้างเดียว ลงที่จุดกึ่งกลางระหว่าง medial malleolus และ lateral malleolus (กึ่งกลางข้อเท้า) ตั้งฉาก · ถ่าย 2 ข้าง ลงที่จุดกึ่งกลางระหว่าง medial malleolus ทั้ง 2 ข้าง ตั้งฉาก",
            ["midway-malleoli"],
            ("0", "none"),
        ),
        "exposure": exposure(50, 3, 40, False),
        "photo_specs": [(45, (146, 618, 586, 1074))],
        "xray_specs": [(45, (592, 618, 1086, 1074))],
        "tipTh": "หมายเหตุ CR ตามสไลด์หน้า 45: ถ้าถ่าย 1 ข้างเล็งกึ่งกลางข้อเท้า แต่ถ้าถ่าย 2 ข้างพร้อมกันเล็งกึ่งกลางระหว่าง medial malleolus ทั้งสองข้าง",
    },
    {
        "id": "jartee-ankle-lateral-mediolateral",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.5.3",
        "page": 46,
        "referencePages": [46, 47],
        "region": "ankle",
        "name": "Ankle Lateral (Mediolateral)",
        "positioningTh": "โดยทั่วไปถ้าแพทย์สั่ง Ankle Lateral ให้ถ่ายท่า Mediolateral · ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียง เหยียดขา ตะแคงเท้าข้างที่เจ็บลง โดยให้ตาตุ่มด้านนอกชิดแผ่นรับภาพ ให้แนวแกนกลางของเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ ตาตุ่มด้านใน (medial malleolus) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["medial-malleolus"],
            ("0", "none"),
        ),
        "exposure": exposure(50, 3, 40, False),
        "photo_specs": [(46, (178, 746, 1062, 1462))],
        "xray_specs": [(47, (150, 978, 622, 1582)), (47, (630, 978, 1090, 1578))],
    },
    {
        "id": "jartee-ankle-lateral-lateromedial",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.5.3",
        "page": 47,
        "referencePages": [46, 47],
        "region": "ankle",
        "name": "Ankle Lateral (Lateromedial)",
        "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขา ตะแคงเท้าข้างที่เจ็บลง โดยให้ตาตุ่มด้านในชิดแผ่นรับภาพ ให้แนวแกนกลางของเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ เหนือตาตุ่มด้านนอก 0.5 นิ้ว (0.5-inch superior to the lateral malleolus) ตั้งฉากกับแผ่นรับแสง",
            ["half-inch-above-lateral-malleolus"],
            ("0", "none"),
        ),
        "exposure": exposure(50, 3, 40, False),
        "photo_specs": [(47, (146, 190, 1018, 906))],
        "xray_specs": [(47, (150, 978, 622, 1582)), (47, (630, 978, 1090, 1578))],
    },
    {
        "id": "jartee-ankle-lateral-cross-table",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.5.4",
        "page": 48,
        "region": "ankle",
        "name": "Ankle Lateral Cross-Table",
        "positioningTh": "ใช้ในกรณีผู้ป่วย trauma ไม่สามารถช่วยตัวเองได้ หรือถูกดามขาด้วยไม้ · ถ่ายแบบ Lateromedial projection ผู้ป่วยนอนหงายบนเตียงเอาเท้าข้างที่เจ็บลงบนโฟมหรือวัสดุโปร่งรังสี แผ่นรับภาพวางตั้งฉากเตียงชิดข้อเท้าด้านใน ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ เหนือ lateral malleolus 0.5 นิ้ว ทะลุผ่าน medial malleolus ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["half-inch-above-lateral-malleolus"],
            ("0", "none"),
        ),
        "exposure": exposure(50, 3, 40, False),
        "photo_specs": [(48, (322, 586, 918, 1026))],
        "xray_specs": [(48, (318, 1038, 922, 1530))],
        "kind": "diagram",
    },
    {
        "id": "jartee-ankle-mortise",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.5.5",
        "page": 49,
        "referencePages": [49, 50],
        "region": "ankle",
        "name": "Ankle Mortise (15–20° Medial Rotation)",
        "positioningTh": "ใช้สำหรับเปิดดู Ankle joint ทั้งหมดโดยไม่มีกระดูกอื่นบัง · ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางส้นเท้าด้านหลังบนฟิล์มเอกซเรย์ วางข้อเท้าให้ตรงและอยู่กึ่งกลางฟิล์ม งอข้อเท้าลงเล็กน้อย หมุนขาเข้าด้านในลำตัว 15–20° จนกระทั่งเส้นที่ลากระหว่าง medial และ lateral malleolus (intermalleolar plane) ขนานกับฟิล์ม",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางระหว่าง medial malleolus และ lateral malleolus ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["midway-malleoli"],
            ("0", "none"),
        ),
        "exposure": exposure(50, 3, 40, False),
        "photo_specs": [(49, (234, 574, 1010, 1058))],
        "diagram_specs": [(49, (146, 1130, 1090, 1534))],
        "xray_specs": [(50, (214, 166, 1026, 642)), (50, (266, 650, 978, 1498))],
        "xray_layout": "vertical",
    },
    {
        "id": "jartee-ankle-medial-oblique",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.5.6",
        "page": 51,
        "referencePages": [51, 52],
        "region": "ankle",
        "name": "Ankle Medial Oblique (45°)",
        "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางส้นเท้าด้านหลังบนฟิล์มเอกซเรย์ วางข้อเท้าให้ตรงและอยู่กึ่งกลางฟิล์ม งอข้อเท้าลงเล็กน้อย ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม แล้วหมุนข้อเท้าและปลายขาเข้าด้านในลำตัว 45°",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางระหว่าง medial malleolus และ lateral malleolus (midway between the malleoli) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["midway-malleoli"],
            ("0", "none"),
        ),
        "exposure": exposure(50, 3, 40, False),
        "photo_specs": [(51, (178, 1046, 598, 1530))],
        "diagram_specs": [(51, (178, 654, 518, 954))],
        "xray_specs": [(52, (342, 166, 878, 678))],
    },
    {
        "id": "jartee-ankle-lateral-oblique",
        "chapter": "jartee-lower-1.1",
        "section": "2.2.5.6",
        "page": 51,
        "referencePages": [51, 52],
        "region": "ankle",
        "name": "Ankle Lateral Oblique (45°)",
        "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางส้นเท้าด้านหลังบนฟิล์มเอกซเรย์ วางข้อเท้าให้ตรงและอยู่กึ่งกลางฟิล์ม งอข้อเท้าลงเล็กน้อย ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม แล้วหมุนข้อเท้าและปลายขาเข้าด้านนอกลำตัว 45°",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางระหว่าง medial malleolus และ lateral malleolus (midway between the malleoli) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["midway-malleoli"],
            ("0", "none"),
        ),
        "exposure": exposure(50, 3, 40, False),
        "photo_specs": [(51, (654, 1046, 1062, 1530))],
        "diagram_specs": [(51, (678, 598, 1034, 958))],
        "xray_specs": [(52, (174, 754, 658, 1170)), (52, (726, 754, 1090, 1174))],
    },
    # ==================== JARTEE LOWERLIM 1.2 (25 cards: Lower Leg -> Femur) ====================
    {
        "id": "jartee-leg-ap",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.6.1",
        "page": 53,
        "region": "lower-leg",
        "name": "Leg AP",
        "positioningTh": "ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางลงบนฟิล์มเอกซเรย์และอยู่กึ่งกลางฟิล์ม ให้คลุมโดยที่ส่วนบนของขอบฟิล์มคลุมข้อเข่าและส่วนล่างคลุมข้อเท้าของขาข้างที่ต้องการตรวจ จัดให้แนวแกนกลางของขาและ Femoral condyle ขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the center of the leg)",
            ["mid-lower-leg"],
            ("0", "none"),
        ),
        "exposure": exposure(55, 3, 40, False),
        "photo_specs": [(53, (258, 570, 982, 992))],
        "xray_specs": [(53, (258, 1002, 982, 1534))],
    },
    {
        "id": "jartee-leg-lateral",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.6.2",
        "page": 54,
        "region": "lower-leg",
        "name": "Leg Lateral",
        "positioningTh": "ถ่ายแบบ Mediolateral projection ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียง เหยียดขา ตะแคงส่วนนอกของขาข้างที่เจ็บลงบนฟิล์มเอกซเรย์และอยู่กึ่งกลางฟิล์ม ให้ส่วนบนของขอบฟิล์มคลุมข้อเข่าและส่วนล่างคลุมข้อเท้า จัดให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midpoint of the leg)",
            ["mid-lower-leg"],
            ("0", "none"),
        ),
        "exposure": exposure(55, 3, 40, False),
        "photo_specs": [(54, (146, 562, 535, 1334))],
        "xray_specs": [(54, (542, 562, 1090, 1334))],
    },
    {
        "id": "jartee-leg-lateral-cross-table",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.6.3",
        "page": 55,
        "region": "lower-leg",
        "name": "Leg Lateral Cross-Table",
        "positioningTh": "ถ่ายแบบ Lateromedial projection ผู้ป่วยนอนหงายบนเตียงเอาขาข้างที่เจ็บลงบนโฟมหรือวัสดุโปร่งรังสี แผ่นรับภาพวางตั้งฉากเตียงชิดขาด้านใน ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (CR perpendicular to IR, directed to midpoint of lower leg)",
            ["mid-lower-leg"],
            ("0", "none"),
        ),
        "exposure": exposure(55, 3, 40, False),
        "photo_specs": [(55, (178, 494, 1066, 1026))],
        "xray_specs": [(55, (166, 1074, 1070, 1526))],
        "kind": "diagram",
    },
    {
        "id": "jartee-leg-ap-medial-oblique",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.6.4",
        "page": 56,
        "region": "lower-leg",
        "name": "Leg AP Medial Oblique (45°)",
        "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางลงบนฟิล์มเอกซเรย์และอยู่กึ่งกลางฟิล์ม ให้คลุมทั้งข้อเข่าและข้อเท้า จัดแนวแกนกลางขาขนานแนวยาวฟิล์ม แล้วหมุนปลายขาเข้าด้านในลำตัว 45°",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midpoint of the IR)",
            ["mid-lower-leg"],
            ("0", "none"),
        ),
        "exposure": exposure(55, 3, 40, False),
        "photo_specs": [(56, (146, 658, 608, 970))],
        "xray_specs": [(56, (302, 1034, 610, 1538))],
    },
    {
        "id": "jartee-leg-ap-lateral-oblique",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.6.4",
        "page": 56,
        "region": "lower-leg",
        "name": "Leg AP Lateral Oblique (45°)",
        "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางลงบนฟิล์มเอกซเรย์และอยู่กึ่งกลางฟิล์ม ให้คลุมทั้งข้อเข่าและข้อเท้า จัดแนวแกนกลางขาขนานแนวยาวฟิล์ม แล้วหมุนปลายขาเข้าด้านนอกลำตัว 45°",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midpoint of the IR)",
            ["mid-lower-leg"],
            ("0", "none"),
        ),
        "exposure": exposure(55, 3, 40, False),
        "photo_specs": [(56, (618, 658, 1078, 970))],
        "xray_specs": [(56, (622, 1034, 938, 1538))],
    },
    {
        "id": "jartee-knee-ap",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.1",
        "page": 57,
        "referencePages": [57, 58],
        "region": "knee",
        "name": "Knee AP",
        "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียง ข้อเข่าข้างที่เจ็บวางลงบนกึ่งกลางฟิล์ม เหยียดข้อเข่าตรง หมุนขาเข้าข้างในเล็กน้อย ให้ Lateral epicondyle และ Medial epicondyle ของ Femur ขนานกับฟิล์ม จัดแนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ ใต้ Apex of patella 0.5 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (ปรับมุมตามความหนาสะโพก/ระยะ ASIS ถึงเตียงของ Kathy Martensen ได้: <19 cm เอียง 3–5° caudad, 19–24 cm ตั้งฉาก 0°, >24 cm เอียง 3–5° cephalad)",
            ["half-inch-below-patella-apex"],
            ("0", "none"),
            [("3–5", "feet"), ("3–5", "head")],
        ),
        "exposure": exposure(60, 3, 40, False),
        "photo_specs": [(57, (322, 482, 918, 906))],
        "diagram_specs": [(58, (154, 486, 1042, 1314))],
        "xray_specs": [(57, (326, 918, 914, 1542))],
        "tipTh": "หน้า 58 อ้างอิงหลัก Kathy Martensen ปรับมุมลำรังสีตามระยะจาก ASIS ถึงเตียงเอกซเรย์: <19 cm = 3–5° caudad (ผอม) · 19–24 cm = 0° (ปานกลาง) · >24 cm = 3–5° cephalad (อ้วน)",
    },
    {
        "id": "jartee-knee-ap-standing",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.2",
        "page": 59,
        "region": "knee",
        "name": "Knee AP Standing",
        "positioningTh": "ให้ผู้ป่วยยืนหันหน้าเข้าหาหลอดเอกซเรย์ ด้านหลังของข้อเข่าข้างที่เจ็บวางชิดกึ่งกลางฟิล์ม เหยียดข้อเข่าตรง หมุนขาเข้าข้างในเล็กน้อย ให้ Lateral epicondyle และ Medial epicondyle ของ Femur ขนานกับฟิล์ม จัดแนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ ใต้ Apex of patella 0.5 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["half-inch-below-patella-apex"],
            ("0", "none"),
        ),
        "exposure": exposure(60, 3, 40, None, "ใช้ / ไม่ใช้ Grid"),
        "photo_specs": [(59, (158, 478, 1086, 1026)), (59, (154, 1034, 566, 1534))],
        "xray_specs": [(59, (576, 1034, 1082, 1534))],
        "kind": "composite",
    },
    {
        "id": "jartee-knee-lateral",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.3",
        "page": 60,
        "region": "knee",
        "name": "Knee Lateral",
        "positioningTh": "ถ่ายแบบ Mediolateral projection ให้ผู้ป่วยนอนตะแคง หมุนข้อเข่าข้างที่ต้องการตรวจไปด้านข้างให้ข้อเข่าอยู่ในท่า True lateral งอข้อเข่าประมาณ 20–30° วางขาข้างที่ไม่ต้องการไว้ด้านหลังหรือหน้าของเข่าข้างที่ต้องการตรวจ ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ ใต้ medial epicondyle 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (ข้อความสไลด์ระบุตั้งฉาก 0° ขณะที่ภาพประกอบแสดงมุม 5°)",
            ["one-inch-below-medial-epicondyle"],
            ("0", "none"),
            [("5", "head")],
        ),
        "exposure": exposure(60, 3, 40, False),
        "photo_specs": [(60, (146, 438, 1074, 750))],
        "xray_specs": [(60, (274, 758, 966, 1534))],
        "kind": "composite",
        "tipTh": "หมายเหตุ: ข้อความสไลด์หน้า 60 ระบุตั้งฉาก (0°) ส่วนมุมบนขวาของภาพประกอบแสดง 5°",
    },
    {
        "id": "jartee-knee-lateral-standing",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.4",
        "page": 61,
        "referencePages": [61, 62],
        "region": "knee",
        "name": "Knee Lateral Standing",
        "positioningTh": "ถ่ายแบบ Mediolateral projection ให้ผู้ป่วยยืนตะแคง หมุนข้อเข่าข้างที่ต้องการตรวจไปด้านข้างให้ข้อเข่าอยู่ในท่า True lateral เหยียดเข่าตรง ยกขาข้างที่ไม่ต้องการไว้ด้านหน้าของเข่าข้างที่ต้องการตรวจ แล้ววางบนอุปกรณ์รับรอง (เช่น เก้าอี้ บันไดขึ้นเตียง) ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ ใต้ medial epicondyle 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["one-inch-below-medial-epicondyle"],
            ("0", "none"),
        ),
        "exposure": exposure(60, 3, 40, False),
        "photo_specs": [(61, (146, 482, 1142, 1486))],
        "xray_specs": [(62, (398, 166, 794, 794)), (62, (146, 870, 1078, 1510))],
        "xray_layout": "vertical",
    },
    {
        "id": "jartee-knee-lateral-cross-table",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.5",
        "page": 63,
        "region": "knee",
        "name": "Knee Lateral Cross-Table",
        "positioningTh": "ถ่ายแบบ Lateromedial projection ผู้ป่วยนอนหงายบนเตียงเอาเข่าข้างที่เจ็บลงบนโฟมหรือวัสดุโปร่งรังสี แผ่นรับภาพวางตั้งฉากเตียงชิดขาด้านใน ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ ใต้ Lateral epicondyle 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["one-inch-below-lateral-epicondyle"],
            ("0", "none"),
        ),
        "exposure": exposure(60, 5, 40, False),
        "photo_specs": [(63, (258, 434, 982, 970))],
        "xray_specs": [(63, (422, 978, 818, 1530))],
    },
    {
        "id": "jartee-knee-medial-oblique",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.6",
        "page": 64,
        "region": "knee",
        "name": "Knee AP Medial Oblique (45°)",
        "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียง เหยียดขาข้างที่เจ็บตรง วางเข่าลงบนฟิล์มเอกซเรย์ หมุนข้อเข่าเข้าด้านในลำตัว 45° และยกสะโพกข้างที่ถ่ายขึ้นเล็กน้อย (ท่านี้เห็น Proximal tibiofibular joint ได้ชัดเจน) แนวแกนกลางขาขนานแนวยาวฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ ใต้ Apex of patella 0.5 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["half-inch-below-patella-apex"],
            ("0", "none"),
        ),
        "exposure": exposure(62, 3, 40, False),
        "photo_specs": [(64, (162, 658, 1078, 1082))],
        "xray_specs": [(64, (158, 1090, 1082, 1542))],
        "tipTh": "หมายเหตุ: ข้อความสไลด์ระบุตั้งฉาก (0°) ขณะที่ภาพประกอบจากตำรามีสัญลักษณ์มุม 5° อยู่ที่ขอบบนภาพ",
    },
    {
        "id": "jartee-knee-lateral-oblique",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.6",
        "page": 65,
        "referencePages": [64, 65],
        "region": "knee",
        "name": "Knee AP Lateral Oblique (45°)",
        "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียง เหยียดขาข้างที่เจ็บตรง วางเข่าลงบนฟิล์มเอกซเรย์ หมุนข้อเข่าออกด้านนอกลำตัว 45° และยกสะโพกด้านตรงข้ามขึ้นเล็กน้อย แนวแกนกลางขาขนานแนวยาวฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ ใต้ Apex of patella 0.5 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["half-inch-below-patella-apex"],
            ("0", "none"),
        ),
        "exposure": exposure(62, 3, 40, False),
        "photo_specs": [(65, (158, 166, 1082, 678))],
        "xray_specs": [(65, (162, 690, 682, 1186)), (65, (712, 690, 1082, 1186))],
    },
    {
        "id": "jartee-knee-skyline-settegast",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.7",
        "page": 66,
        "referencePages": [66, 67],
        "region": "knee",
        "name": "Knee Skyline (Settegast Seated Method)",
        "positioningTh": "ถ่ายแบบ Inferosuperior projection ให้ผู้ป่วยนั่งชันเข่าข้างที่เจ็บขึ้น จากนั้นงอเข่าให้ได้มากที่สุด วางฟิล์มเอกซเรย์ลงบนปลายหน้าของต้นขาโดยให้เข่าอยู่กลางฟิล์ม ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ patellofemoral joint (ข้อต่อระหว่าง Patella กับ Medial & Lateral condyle ของ Femur) โดยเอียงหลอดเอกซเรย์ทำมุม 15–20° ไปทางศีรษะ",
            ["patellofemoral-joint"],
            ("15–20", "head"),
        ),
        "exposure": exposure(62, 3, 40, False),
        "photo_specs": [(66, (146, 702, 1094, 1302))],
        "xray_specs": [(67, (150, 922, 1090, 1402))],
    },
    {
        "id": "jartee-knee-skyline-hughston",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.7",
        "page": 67,
        "referencePages": [66, 67],
        "region": "knee",
        "name": "Knee Skyline (Hughston Method)",
        "positioningTh": "ถ่ายแบบ Inferosuperior projection ให้ผู้ป่วยนอนคว่ำ วางเข่าข้างที่เจ็บให้เข่าอยู่กลางฟิล์ม งอเข่าที่จะตรวจขึ้นทำมุม 50–60° กับฟิล์มเอกซเรย์ ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ patellofemoral joint เอียงหลอดเอกซเรย์ทำมุม 45° ไปทางศีรษะ",
            ["patellofemoral-joint"],
            ("45", "head"),
        ),
        "exposure": exposure(62, 3, 40, False),
        "photo_specs": [(67, (146, 166, 1106, 846))],
        "xray_specs": [(67, (150, 922, 1090, 1402))],
    },
    {
        "id": "jartee-knee-skyline-merchant",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.7",
        "page": 68,
        "region": "knee",
        "name": "Knee Skyline (Sunrise / Merchant's Method)",
        "positioningTh": "ภาพประกอบในสไลด์หน้า 68 แสดงการจัดท่า Sunrise / Merchant's method (ผู้ป่วยนอนหงาย งอเข่า 45° วางฟิล์มเฉียงหน้าแข้ง ลำรังสีทำมุม 30° ลงด้านล่าง · สไลด์หน้า 68 ไม่มีข้อความบรรยายไทย จุด CR หรือ Exposure แยก)",
        "cr": None,
        "exposure": None,
        "photo_specs": [(68, (230, 758, 1014, 1506))],
        "diagram_specs": [(68, (230, 166, 1014, 718))],
        "tipTh": "สไลด์หน้า 68 แสดงเฉพาะภาพวาดและภาพถ่ายการจัดท่า Sunrise / Merchant's method ไม่มีข้อความ CR หรือ Exposure แยก",
    },
    {
        "id": "jartee-knee-intercondylar-beclere",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.8",
        "page": 69,
        "referencePages": [69, 70],
        "region": "knee",
        "name": "Knee Intercondylar Fossa AP Axial (Beclere)",
        "positioningTh": "AP axial projection (Beclere method): ให้ผู้ป่วยนอนหงายหรือนั่ง ชันเข่าข้างที่เจ็บขึ้น งอเข่า 60° วางฟิล์มใต้เข่าโดยให้เข่าอยู่กลางฟิล์ม ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงต่ำกว่า Apex of patella 0.5 นิ้ว โดยเอียงหลอดเอกซเรย์ทำมุม 40–45° ไปทางศีรษะ",
            ["half-inch-below-patella-apex"],
            ("40–45", "head"),
        ),
        "exposure": exposure(62, 3, 40, False),
        "photo_specs": [(69, (146, 794, 594, 1130))],
        "diagram_specs": [(69, (604, 794, 1070, 1130))],
        "xray_specs": [(70, (158, 594, 1082, 1294))],
    },
    {
        "id": "jartee-knee-intercondylar-camp-coventry",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.8",
        "page": 69,
        "referencePages": [69, 70],
        "region": "knee",
        "name": "Knee Intercondylar Fossa PA Axial (Camp Coventry)",
        "positioningTh": "PA axial projection (Camp Coventry method): ให้ผู้ป่วยนอนคว่ำ วางฟิล์มใต้เข่าโดยให้เข่าอยู่กลางฟิล์ม จากนั้นงอเข่าข้างที่เจ็บขึ้นทำมุม 40–50° กับฟิล์มเอกซเรย์ อาจวางอุปกรณ์รองรับรองเท้าไว้ เช่น โฟม หรือหมอนรอง ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงรอยพับข้อเข่า โดยเอียงหลอดเอกซเรย์ทำมุม 40° ไปทางเท้า",
            ["popliteal-crease"],
            ("40", "feet"),
        ),
        "exposure": exposure(62, 3, 40, False),
        "photo_specs": [(69, (166, 1202, 670, 1530))],
        "diagram_specs": [(69, (682, 1202, 1094, 1530))],
        "xray_specs": [(70, (158, 594, 1082, 1294))],
    },
    {
        "id": "jartee-knee-intercondylar-holmblad",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.7.8",
        "page": 70,
        "referencePages": [69, 70],
        "region": "knee",
        "name": "Knee Intercondylar Fossa PA Axial (Holmblad)",
        "positioningTh": "PA axial projection (Holmblad Method): ให้ผู้ป่วยนั่งคุกเข่าวางฟิล์มใต้เข่า โดยให้เข่าอยู่กลางฟิล์ม จากนั้นงอเข่าข้างที่เจ็บขึ้นทำมุม 40–50° กับฟิล์มเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงรอยพับข้อเข่า ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["popliteal-crease"],
            ("0", "none"),
        ),
        "exposure": exposure(62, 3, 40, False),
        "photo_specs": [(70, (146, 166, 1094, 518))],
        "xray_specs": [(70, (158, 594, 1082, 1294))],
        "kind": "composite",
    },
    {
        "id": "jartee-patella-pa",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.8.1",
        "page": 71,
        "region": "patella",
        "name": "Patella PA",
        "positioningTh": "ให้ผู้ป่วยนอนคว่ำ เหยียดขาข้างที่เจ็บ วางฟิล์มใต้เข่าโดยให้เข่าอยู่กลางฟิล์ม หมุนขาออกนอกลำตัว 5–10° ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงรอยพับข้อเข่า ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midpopliteal area exiting the patella)",
            ["popliteal-crease"],
            ("0", "none"),
        ),
        "exposure": exposure(60, 3, 40, False),
        "photo_specs": [(71, (150, 478, 1066, 986))],
        "xray_specs": [(71, (146, 994, 666, 1538)), (71, (670, 994, 1078, 1534))],
    },
    {
        "id": "jartee-patella-lateral",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.8.2",
        "page": 72,
        "region": "patella",
        "name": "Patella Lateral",
        "positioningTh": "เหมือน Knee Lateral คือถ่ายแบบ Mediolateral projection ให้ผู้ป่วยนอนตะแคง หมุนข้อเข่าข้างที่ต้องการตรวจไปด้านข้างให้ข้อเข่าอยู่ในท่า True lateral งอข้อเข่าประมาณ 5–10° วางขาข้างที่ไม่ต้องการไว้ด้านหน้าของเข่าข้างที่ต้องการตรวจ ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ patellofemoral joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["patellofemoral-joint"],
            ("0", "none"),
        ),
        "exposure": exposure(60, 3, 40, False),
        "photo_specs": [(72, (242, 434, 998, 918))],
        "xray_specs": [(72, (358, 926, 882, 1538))],
    },
    {
        "id": "jartee-patella-skyline-settegast",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.8.3",
        "page": 73,
        "referencePages": [73, 74],
        "region": "patella",
        "name": "Patella Skyline / Sunrise (Settegast Seated)",
        "positioningTh": "Patella skyline view หรือ sunrise view ถ่ายแบบ Tangential / Inferosuperior projection · Settegast seated method: ให้ผู้ป่วยนั่งชันเข่าข้างที่เจ็บขึ้น จากนั้นงอเข่าให้ได้มากที่สุด วางฟิล์มเอกซเรย์ลงบนปลายหน้าของต้นขาโดยให้เข่าอยู่กลางฟิล์ม ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ patellofemoral joint (ข้อต่อระหว่าง Patella กับ Medial & Lateral condyle ของ Femur) โดยเอียงหลอดเอกซเรย์ขึ้นทำมุม 15–20° ไปทางศีรษะ",
            ["patellofemoral-joint"],
            ("15–20", "head"),
        ),
        "exposure": exposure(62, 3, 40, False),
        "photo_specs": [(73, (154, 794, 1086, 1386)), (74, (600, 846, 1082, 1218))],
        "xray_specs": [(74, (146, 166, 1110, 402)), (74, (146, 414, 1062, 770))],
        "xray_layout": "vertical",
        "tipTh": "สไลด์หน้า 73–74 แสดงตัวอย่างการจัดท่าและภาพรังสี Both Patella skyline ร่วมด้วย",
    },
    {
        "id": "jartee-patella-skyline-hughston",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.8.3",
        "page": 74,
        "referencePages": [73, 74],
        "region": "patella",
        "name": "Patella Skyline / Sunrise (Hughston Method)",
        "positioningTh": "Hughston method ถ่ายแบบ Tangential / Inferosuperior projection: ให้ผู้ป่วยนอนคว่ำ วางเข่าข้างที่เจ็บให้เข่าอยู่กลางฟิล์ม งอเข่าที่จะตรวจขึ้นทำมุม 50–60° กับฟิล์มเอกซเรย์ ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ patellofemoral joint เอียงหลอดเอกซเรย์ลงทำมุม 45° ไปทางศีรษะ",
            ["patellofemoral-joint"],
            ("45", "head"),
        ),
        "exposure": exposure(62, 3, 40, False),
        "photo_specs": [(74, (150, 846, 594, 1218))],
        "xray_specs": [(74, (370, 1230, 870, 1518))],
    },
    {
        "id": "jartee-femur-ap",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.9.1",
        "page": 75,
        "region": "femur",
        "name": "Femur AP (Thigh AP)",
        "positioningTh": "Femur AP หรือ Thigh AP: ให้ผู้ป่วยนอนหงายบนเตียง เหยียดต้นขาข้างที่เจ็บหมุนขาเข้าด้านใน 15° วางลงบนฟิล์มเอกซเรย์และอยู่กึ่งกลางฟิล์ม ให้ Lateral epicondyle และ Medial epicondyle ของ Femur ขนานกับฟิล์ม ส่วนบนของขอบฟิล์มคลุมข้อสะโพกและส่วนล่างคลุมข้อเข่า แนวแกนกลางต้นขาขนานแนวยาวฟิล์ม ไม่ขยับต้นขาขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["mid-femur"],
            ("0", "none"),
        ),
        "exposure": exposure(70, 5, 40, False),
        "photo_specs": [(75, (322, 554, 922, 958))],
        "xray_specs": [(75, (146, 970, 1054, 1530))],
    },
    {
        "id": "jartee-femur-lateral",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.9.2",
        "page": 76,
        "referencePages": [76, 77],
        "region": "femur",
        "name": "Femur Lateral (Thigh Lateral)",
        "positioningTh": "Femur Lateral หรือ Thigh Lateral ถ่ายแบบ Mediolateral projection: ให้ผู้ป่วยนอนหงายบนเตียง เหยียดขา ตะแคงส่วนนอกของต้นขาข้างที่เจ็บลงบนฟิล์มเอกซเรย์ จากนั้นงอเข่า 45° จัดฟิล์มส่วนบนให้คลุมข้อสะโพกและส่วนล่างคลุมข้อเข่า (ดู proximal femur จัดขาอีกข้างไว้ด้านหลัง; ดู distal femur จัดขาอีกข้างไว้ด้านหน้า)",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midfemur and the center of the IR)",
            ["mid-femur"],
            ("0", "none"),
        ),
        "exposure": exposure(70, 5, 40, False),
        "photo_specs": [(76, (150, 618, 1070, 1042)), (76, (150, 1066, 1070, 1542))],
        "photo_layout": "vertical",
        "xray_specs": [(77, (146, 166, 1090, 786)), (77, (146, 858, 1090, 1522))],
        "xray_layout": "vertical",
        "kind": "composite",
    },
    {
        "id": "jartee-femur-lateral-cross-table",
        "chapter": "jartee-lower-1.2",
        "section": "2.2.9.3",
        "page": 78,
        "referencePages": [78, 79],
        "region": "femur",
        "name": "Femur Lateral Cross-Table",
        "positioningTh": "ถ่ายแบบ Lateromedial projection ผู้ป่วยนอนหงายบนเตียงเอาต้นขาข้างที่เจ็บลงบนโฟมหรือวัสดุโปร่งรังสี แผ่นรับภาพวางตั้งฉากเตียงชิดขาด้านใน ให้แนวแกนกลางของต้นขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางต้นขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
            ["mid-femur"],
            ("0", "none"),
        ),
        "exposure": exposure(70, 5, 40, False),
        "photo_specs": [(78, (146, 438, 1102, 978))],
        "xray_specs": [(78, (146, 986, 1106, 1538))],
        "tipTh": "หมายเหตุ: หน้า 79 ในไฟล์ PDF ต้นฉบับเป็นหน้าซ้ำของหน้า 78 (2.2.9.3 Femur Lateral cross table)",
    },
]


def make_contact_sheet(
    entries: list[tuple[str, str, Image.Image]], out_path: Path, cols: int = 4
) -> None:
    if not entries:
        return
    tile_w, tile_h = 360, 290
    header_h = 40
    rows_count = (len(entries) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tile_w, rows_count * tile_h), "#11161d")
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.load_default()

    for idx, (label_top, label_sub, img) in enumerate(entries):
        col = idx % cols
        row = idx // cols
        x0 = col * tile_w
        y0 = row * tile_h
        draw.rectangle([x0 + 2, y0 + 2, x0 + tile_w - 3, y0 + tile_h - 3], outline="#30363d", width=1)
        draw.rectangle([x0 + 2, y0 + 2, x0 + tile_w - 3, y0 + header_h], fill="#0d1117")
        draw.text((x0 + 8, y0 + 5), label_top, fill="#ffb547", font=font)
        draw.text((x0 + 8, y0 + 20), label_sub[:44], fill="#c9d1d9", font=font)
        thumb = img.copy()
        thumb.thumbnail((tile_w - 16, tile_h - header_h - 12), Image.Resampling.LANCZOS)
        tx = x0 + (tile_w - thumb.width) // 2
        ty = y0 + header_h + ((tile_h - header_h - thumb.height) // 2)
        sheet.paste(thumb, (tx, ty))

    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, "PNG")


def main() -> None:
    doc = pymupdf.open(PDF)
    ensure_native_pages(doc)

    photo_entries: list[tuple[str, str, Image.Image]] = []
    xray_entries: list[tuple[str, str, Image.Image]] = []
    diagram_entries: list[tuple[str, str, Image.Image]] = []
    built_cards: list[dict] = []

    for spec in rows:
        item = dict(spec)
        chapter = item["chapter"]
        prefix = chapter.replace(".", "-")
        group = next((g for g in confusable_groups if item["id"] in g), [])
        item["confusableWith"] = [other for other in group if other != item["id"]]
        kind = item.pop("kind", "photo")

        photo_specs = item.pop("photo_specs")
        photo_layout = item.pop("photo_layout", "horizontal")
        if photo_layout == "2col":
            photo_img = compose_grid_2col(photo_specs)
        else:
            photo_img = compose_crops(photo_specs, direction=photo_layout)

        photo_rel = f"/img/photo/{prefix}-{item['id']}.webp"
        save_webp(photo_img, PUBLIC / photo_rel.lstrip("/"))
        photo_entries.append((f"{item['id']} (p.{item['page']})", item["name"], photo_img))
        images_obj: dict = {"photo": photo_rel, "kind": kind}

        diag_specs = item.pop("diagram_specs", None)
        if diag_specs:
            diag_img = compose_crops(diag_specs, direction="horizontal")
            diag_rel = f"/img/diagram/{prefix}-{item['id']}.webp"
            save_webp(diag_img, PUBLIC / diag_rel.lstrip("/"))
            images_obj["referenceDiagram"] = diag_rel
            diagram_entries.append((f"{item['id']} (p.{item['page']})", item["name"], diag_img))

        xray_specs = item.pop("xray_specs", None)
        xray_layout = item.pop("xray_layout", "horizontal")
        if xray_specs:
            xray_img = compose_crops(xray_specs, direction=xray_layout)
            xray_rel = f"/img/xray/{prefix}-{item['id']}.webp"
            save_webp(xray_img, PUBLIC / xray_rel.lstrip("/"))
            images_obj["xray"] = xray_rel
            xray_entries.append((f"{item['id']} (p.{item['page']})", item["name"], xray_img))

        item["images"] = images_obj
        built_cards.append(item)

    make_contact_sheet(photo_entries, RAW / "jartee-audit-photos.png")
    make_contact_sheet(xray_entries, RAW / "jartee-audit-xrays.png")
    make_contact_sheet(diagram_entries, RAW / "jartee-audit-diagrams.png")

    json_path = DATA / "positions.json"
    existing = json.loads(json_path.read_text(encoding="utf-8"))
    preserved = [
        p for p in existing if p.get("chapter") not in ("jartee-lower-1.1", "jartee-lower-1.2")
    ]

    seen_ids: set[str] = set()
    for p in preserved:
        if p["id"] in seen_ids:
            raise ValueError(f"Duplicate existing card ID: {p['id']}")
        seen_ids.add(p["id"])

    for card in built_cards:
        if card["id"] in seen_ids:
            raise ValueError(f"Duplicate card ID: {card['id']}")
        seen_ids.add(card["id"])

    merged = preserved + built_cards

    for card in merged:
        imgs = card["images"]
        for key in ("photo", "photoClean", "crDiagram", "referenceDiagram", "xray"):
            rel = imgs.get(key)
            if rel:
                full = PUBLIC / rel.lstrip("/")
                if not full.exists():
                    raise FileNotFoundError(f"Missing image asset on disk for {card['id']}: {full}")

    json_text = json.dumps(merged, ensure_ascii=False, indent=2)
    json_path.write_text(json_text, encoding="utf-8")
    (DATA / "positions.ts").write_text(
        "import type { Position } from './types';\n\nexport const positions: Position[] = "
        + json_text
        + ";\n",
        encoding="utf-8",
    )

    counts = {}
    for card in merged:
        ch = card.get("chapter", "1.1")
        counts[ch] = counts.get(ch, 0) + 1
    print("Built Jartee Lower Limb cards successfully!")
    print("Total cards:", len(merged), "Counts by chapter:", counts)
    print(
        "Audit sheets:",
        RAW / "jartee-audit-photos.png",
        RAW / "jartee-audit-xrays.png",
        RAW / "jartee-audit-diagrams.png",
    )


if __name__ == "__main__":
    main()

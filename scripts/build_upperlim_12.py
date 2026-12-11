"""Build the Upperlim 1.2 flashcards and their source-slide image crops.

Pose facts below were transcribed from PDF pages 35–57 of
source/การจัดท่า upper limb(1).pdf. Pages 58–59 are blank; page 60 is a routine
summary, not a new projection. West Point and Clements are image-only cards
because page 49 contains no positioning text, CR, or exposure values.
"""
from __future__ import annotations

import json
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "source" / "การจัดท่า upper limb(1).pdf"
RAW = ROOT / "raw"
DATA = ROOT / "src" / "data"
PUBLIC = ROOT / "public" / "img"

# Each image reference is (PDF page, extracted image index, optional fractional
# crop (left, top, right, bottom)). Composite inputs are laid out side-by-side.
def ref(page: int, index: int, crop=None):
    return (page, index, crop)


def cr(text: str, landmarks: list[str], angle=None, angle_options=None):
    value = {"textTh": text, "landmarks": landmarks, "targets": []}
    if angle:
        value["angle"] = {"deg": angle[0], "toward": angle[1]}
    if angle_options:
        value["angleOptions"] = [{"deg": a, "toward": d} for a, d in angle_options]
    return value


def exposure(kvp: int, mas: int, sid: int | list[int], grid: bool | None):
    return {"kVp": kvp, "mAs": mas, "sidInch": sid, "grid": grid}


rows = [
    {
        "id": "humerus-ap", "section": "3.6.1", "page": 35, "region": "humerus",
        "name": "Humerus AP",
        "positioningTh": "ให้ผู้ป่วยยืนหรือนอนหงายโดยให้ด้านหลังชิดฟิล์ม เคลื่อนลำตัวไปด้านข้างเตียงเพื่อวางต้นแขนบนกลางฟิล์ม เหยียดแขนตรง หงายฝ่ามือให้ Humeral epicondyles ขนานกับแผ่นรับภาพ และไม่ขยับแขนขณะถ่าย",
        "cr": cr("จุดกึ่งกลางแสงลงที่กลางต้นแขน ตั้งฉากกับแผ่นรับแสงเอกซเรย์", ["mid-humerus"]),
        "exposure": exposure(70, 3, 40, None),
        "photo": [ref(35, 0)], "xray": [ref(35, 2)],
    },
    {
        "id": "humerus-lateral", "section": "3.6.2", "page": 36, "region": "humerus",
        "name": "Humerus Lateral",
        "positioningTh": "เลือกจัดได้ 2 แบบ: (1) งอข้อศอกประมาณ 90° ให้ Epicondyles ซ้อนทับกัน วางฝ่ามือแตะสะโพก และอาจใช้โฟมรองใต้ฟิล์มให้ต้นแขนชิดฟิล์ม หรือ (2) เหยียดแขนไว้ข้างลำตัว หมุนแขนเข้าหาลำตัวให้หลังมือแตะสะโพก แล้วไม่ขยับแขนขณะถ่าย",
        "cr": cr("จุดกึ่งกลางแสงลงที่กลาง Humerus ตั้งฉากกับแผ่นรับแสงเอกซเรย์", ["mid-humerus"]),
        "exposure": exposure(70, 3, 40, None),
        "photo": [ref(36, 0), ref(36, 1)], "xray": [ref(36, 3)],
        "tipTh": "สไลด์ระบุว่าบางครั้งแพทย์เรียก Humerus ว่า Arm",
    },
    {
        "id": "humerus-lateral-cross-table", "section": "3.6.2", "page": 37, "region": "humerus",
        "name": "Humerus Lateral Cross-table",
        "positioningTh": "ท่า Lateromedial projection ให้ผู้ป่วยนอนหงายและหงายฝ่ามือ ใช้โฟมหรือวัสดุโปร่งรังสีรองใต้ข้อศอก วางฟิล์มตั้งด้านในต้นแขนระหว่างต้นแขนกับลำตัว และไม่ขยับแขนขณะถ่าย",
        "cr": cr("จุดกึ่งกลางแสงลงที่กลาง Humerus ตั้งฉากกับแผ่นรับแสงเอกซเรย์", ["mid-humerus"]),
        "exposure": exposure(70, 3, 40, None),
        "photo": [ref(37, 0)], "tipTh": "สไลด์ระบุว่าเป็น Lateromedial projection",
    },
    {
        "id": "shoulder-ap-external-rotation", "section": "3.7.1", "page": 38, "region": "shoulder",
        "name": "Shoulder AP External Rotation",
        "positioningTh": "ยืนหรือนอนหงายโดยให้หัวไหล่ชิดฟิล์ม ขอบบนฟิล์มอยู่เหนือหัวไหล่ 2 นิ้ว (5 ซม.) หมุนแขนออกด้านข้างและหงายฝ่ามือให้ Epicondyles ของปลายต้นแขนขนานกับฟิล์มหรือเตียง กลั้นหายใจก่อนถ่าย",
        "cr": cr("จุดกึ่งกลางแสงลงใต้ Coracoid process 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์", ["one-inch-inferior-coracoid"]),
        "exposure": exposure(75, 3, 40, None),
        "photo": [ref(38, 0)], "xray": [ref(38, 2, (0.48, 0, 1, 1))], "referencePages": [38, 40],
        "tipTh": "โดยทั่วไปเมื่อสั่ง Shoulder AP ให้ถ่าย External rotation; Greater tubercle อยู่ด้าน lateral",
    },
    {
        "id": "shoulder-ap-neutral-rotation", "section": "3.7.1", "page": 39, "region": "shoulder",
        "name": "Shoulder AP Neutral Rotation",
        "positioningTh": "ยืนหรือนอนหงายโดยให้หัวไหล่ชิดฟิล์ม ขอบบนฟิล์มอยู่เหนือหัวไหล่ 2 นิ้ว (5 ซม.) วางแขนข้างลำตัวและแนบฝ่ามือกับสะโพก ให้ Epicondyles ของ Humerus ทำมุมประมาณ 45° กับระนาบฟิล์ม แล้วกลั้นหายใจก่อนถ่าย",
        "cr": cr("จุดกึ่งกลางแสงลงใต้ Coracoid process 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์", ["one-inch-inferior-coracoid"]),
        "exposure": exposure(75, 3, 40, None),
        "photo": [ref(39, 0, (0, 0, 0.42, 1))], "xray": [ref(39, 0, (0.42, 0, 1, 1))], "referencePages": [39, 40],
        "tipTh": "Greater tubercle อยู่เยื้องเข้ามาทางกลาง",
    },
    {
        "id": "shoulder-ap-internal-rotation", "section": "3.7.1", "page": 39, "region": "shoulder",
        "name": "Shoulder AP Internal Rotation",
        "positioningTh": "ยืนหรือนอนหงายให้หัวไหล่ชิดฟิล์ม ขอบบนฟิล์มอยู่เหนือหัวไหล่ 2 นิ้ว (5 ซม.) หมุนแขนเข้าด้านในและคว่ำมือจน Epicondyles ของปลายต้นแขนตั้งฉากกับฟิล์ม แล้วกลั้นหายใจก่อนถ่าย",
        "cr": cr("จุดกึ่งกลางแสงลงใต้ Coracoid process 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์", ["one-inch-inferior-coracoid"]),
        "exposure": exposure(75, 3, 40, None),
        "photo": [ref(39, 1, (0, 0, 0.42, 1))], "xray": [ref(39, 1, (0.42, 0, 1, 1))], "referencePages": [39, 40],
        "tipTh": "Greater tubercle อยู่ตรงกลาง และ Lesser tubercle อยู่ด้าน medial ซ้อนกับ Glenoid cavity",
    },
    {
        "id": "shoulder-stryker-notch", "section": "3.7.2", "page": 41, "region": "shoulder",
        "name": "Shoulder Stryker Notch View",
        "positioningTh": "ให้ผู้ป่วยนอนหงาย ยกแขนข้างที่ตรวจขึ้น งอข้อศอกและวางมือบนศีรษะ ขอบบนฟิล์มอยู่เหนือหัวไหล่ 2 นิ้ว (5 ซม.) และกลั้นหายใจก่อนถ่าย",
        "cr": cr("จุดกึ่งกลางแสงลงที่ Coracoid process และเอียงหลอด 10° ไปทางศีรษะ", ["coracoid-process"], ("10", "head")),
        "exposure": exposure(80, 3, 40, None),
        "photo": [ref(41, 0)], "xray": [ref(41, 1)], "kind": "diagram",
    },
    {
        "id": "shoulder-ap-axial", "section": "3.7.3", "page": 42, "region": "shoulder",
        "name": "Shoulder AP Axial Projection",
        "positioningTh": "จัดท่าเหมือน Shoulder AP External rotation ให้หัวไหล่ชิดฟิล์ม ขอบบนฟิล์มอยู่เหนือหัวไหล่ 3–4 นิ้ว (7.5–10 ซม.) หมุนแขนออกและหงายฝ่ามือให้ Epicondyle ขนานกับฟิล์มหรือเตียง",
        "cr": cr("จุดกึ่งกลางแสงลงที่กลาง Coracoid process และเอียงหลอด 30° ไปทางศีรษะ", ["coracoid-process"], ("30", "head")),
        "exposure": exposure(80, 3, 40, None),
        "photo": [ref(42, 0)], "photoClean": [ref(42, 1)], "xray": [ref(42, 2)],
    },
    {
        "id": "shoulder-lateral-transcapular", "section": "3.7.4", "page": 43, "region": "shoulder",
        "name": "Shoulder Lateral Transcapular (Y View)",
        "positioningTh": "ยืนหันหน้าเข้าหาฟิล์มในท่า Anterior oblique ให้ไหล่ข้างเจ็บชิดฟิล์ม วางแขนข้างตรวจพาดด้านหน้าและวางมือบนไหล่ตรงข้าม หรือวางมือด้านหลังสะโพก หมุนลำตัว 45–60° คลำ Medial border ของ Scapula ให้ตั้งฉากกับฟิล์ม และให้ขอบบนฟิล์มอยู่เหนือหัวไหล่ประมาณ 2 นิ้ว",
        "cr": cr("จุดกึ่งกลางแสงลงกลาง Medial border of scapula ผ่าน Glenohumeral joint ระดับ T4–5 ตั้งฉากกับแผ่นรับแสง", ["medial-border-scapula", "shoulder-joint"]),
        "exposure": exposure(80, 10, 72, True),
        "photo": [ref(43, 0)], "xray": [ref(43, 1)],
        "tipTh": "ชื่ออื่นในสไลด์: Shoulder Oblique, PA Oblique, Transcapular, RAO/LAO, Scapular Y view",
    },
    {
        "id": "shoulder-lateral-outlet", "section": "3.7.5", "page": 44, "region": "shoulder",
        "name": "Shoulder Lateral Outlet (Neer Method)",
        "positioningTh": "จัดท่าเหมือน Shoulder Lateral: ยืน Anterior oblique ให้ไหล่ข้างเจ็บชิดฟิล์ม วางแขนพาดด้านหน้าหรือวางมือด้านหลังสะโพก หมุนลำตัว 45–60° ให้ Medial border ของ Scapula อยู่ใน true lateral ตั้งฉากกับฟิล์ม และให้ขอบบนฟิล์มอยู่เหนือหัวไหล่ประมาณ 2 นิ้ว",
        "cr": cr("จุดกึ่งกลางแสงลงกลาง Medial border of scapula ผ่านส่วนบนของ Humeral head เอียงหลอด 10–15° ไปทางเท้า", ["medial-border-scapula", "humeral-head"], ("10–15", "feet")),
        "exposure": exposure(80, 10, 72, True),
        "photo": [ref(44, 0)], "xray": [ref(44, 1)],
        "tipTh": "ชื่ออื่นในสไลด์: Supraspinatus outlet / Tangential projection / Neer method",
    },
    {
        "id": "shoulder-reverse-lateral-transcapular", "section": "3.7.6", "page": 45, "region": "shoulder",
        "name": "Shoulder Reverse Lateral Transcapular",
        "positioningTh": "ใช้ในผู้ป่วยอุบัติเหตุที่เคลื่อนไหวได้น้อย ให้นอนหงายและเอียงลำตัวด้านที่จะถ่ายขึ้น 30° กับฟิล์ม งอข้อศอกของไหล่ข้างตรวจมาด้านหน้า อาจใช้หมอนหรือโฟมหนุนหลัง และให้ขอบบนฟิล์มอยู่เหนือหัวไหล่ 2 นิ้ว (5 ซม.) กลั้นหายใจก่อนถ่าย",
        "cr": cr("จุดกึ่งกลางแสงลงที่กลาง Humeral head ตั้งฉากกับแผ่นรับแสง", ["humeral-head"]),
        "exposure": exposure(75, 3, [40, 72], None),
        "photo": [ref(45, 0)], "xray": [ref(45, 1)],
        "tipTh": "ชื่อในสไลด์: Reverse transcapular / ถ่าย Transcapular แบบ AP · SID 40 นิ้ว (นอน) หรือ 72 นิ้ว (ยืน)",
    },
    {
        "id": "shoulder-lateral-transthoracic", "section": "3.7.7", "page": 46, "region": "shoulder",
        "name": "Shoulder Lateral Transthoracic (Lawrence Method)",
        "positioningTh": "ให้ผู้ป่วยนอนหงายหรือยืนตะแคงลำตัวตรง แขนข้างที่จะถ่ายชิด Bucky stand ยกแขนข้างที่ไกลฟิล์มขึ้นและกดไหล่ข้างชิดฟิล์มลง ฝ่ามือแนบสะโพก จัด Midsagittal plane ขนานกับแผ่นรับภาพและ Midcoronal plane อยู่กลางฟิล์ม",
        "cr": cr("จุดกึ่งกลางแสงลงกลาง Surgical neck of humerus ตั้งฉากกับแผ่นรับแสง", ["surgical-neck-humerus"]),
        "exposure": exposure(80, 3, 40, None),
        "photo": [ref(46, 0), ref(46, 1)], "xray": [ref(46, 2)], "kind": "composite",
    },
    {
        "id": "shoulder-axillary-superoinferior", "section": "3.7.8", "page": 47, "region": "shoulder",
        "name": "Shoulder Axillary · Superoinferior Axial",
        "positioningTh": "ให้ผู้ป่วยนั่งหรือยืนย่อตัว กางแขนข้างเจ็บออกและงอข้อศอกประมาณ 90° หันศีรษะให้พ้นจากไหล่ข้างเจ็บ วาง Cassette แนวตั้งใต้หัวไหล่และดันเข้าด้านในให้มากที่สุด ให้ผู้ป่วยเอียงตัวเข้าด้านที่เจ็บถ้าทำได้",
        "cr": cr("จุดกึ่งกลางแสงลงที่หัวไหล่ เอียงหลอด 5–15° ผ่านข้อไหล่ไปทางข้อศอก หรือวางหลอดตั้งฉากกับแผ่นรับภาพ", ["shoulder-joint"], ("5–15", "elbow"), [("0", "perpendicular")]),
        "exposure": exposure(80, 3, 40, False),
        "photo": [ref(47, 0)], "xray": [ref(47, 1)],
    },
    {
        "id": "shoulder-axillary-inferosuperior", "section": "3.7.9", "page": 48, "region": "shoulder",
        "name": "Shoulder Axillary · Inferosuperior Axial (Lawrence Method)",
        "positioningTh": "ให้ผู้ป่วยนอนหงาย กางแขนข้างเจ็บออกเต็มที่ หนุนใต้ไหล่ให้สูง 5–10 ซม. หันศีรษะให้พ้นจากไหล่ข้างเจ็บ วาง Cassette ตั้งชิดด้านบนหัวไหล่ และวางถุงทรายหรือถังน้ำด้านหลังแผ่นเพื่อกันล้ม",
        "cr": cr("จุดกึ่งกลางแสงลงกลางรักแร้ เอียงหลอด 15–30° เข้าทางไหล่ (medial angulation); มุมขึ้นกับระดับการกางแขน", ["axilla"], ("15–30", "shoulder")),
        "exposure": exposure(80, 3, 40, False),
        "photo": [ref(48, 0)], "photoClean": [ref(48, 1)], "xray": [ref(48, 2)],
    },
    {
        "id": "shoulder-west-point", "section": "3.7.9 · ภาพประกอบ", "page": 49, "region": "shoulder",
        "name": "Shoulder West Point Method",
        "positioningTh": "หน้า PDF นี้แสดงภาพประกอบ West Point method เท่านั้น ไม่ได้ระบุคำอธิบายการจัดท่า, จุด CR หรือ Exposure จึงไม่เติมข้อมูลที่ไม่มีในสไลด์",
        "cr": None, "exposure": None, "photo": [ref(49, 1)], "kind": "photo",
    },
    {
        "id": "shoulder-clements-modification", "section": "3.7.9 · ภาพประกอบ", "page": 49, "region": "shoulder",
        "name": "Shoulder Clements Modification",
        "positioningTh": "หน้า PDF นี้แสดงภาพประกอบ Clements modification เท่านั้น ไม่ได้ระบุคำอธิบายการจัดท่า, จุด CR หรือ Exposure จึงไม่เติมข้อมูลที่ไม่มีในสไลด์",
        "cr": None, "exposure": None, "photo": [ref(49, 2), ref(49, 3)], "kind": "composite",
    },
    {
        "id": "scapula-ap", "section": "3.8.1", "page": 50, "region": "scapula",
        "name": "Scapula AP",
        "positioningTh": "ยืนหรือนอนหงายให้ด้านหลังหัวไหล่ชิดฟิล์มหรือเตียง เอียงตัวด้านที่ไม่เจ็บเล็กน้อยประมาณ 20° กับเตียง กางและงอแขนข้างตรวจ 90° และหงายฝ่ามือ",
        "cr": cr("จุดกึ่งกลางแสงลงกึ่งกลางกระดูกสะบัก หรือประมาณ 2 นิ้วใต้ Coracoid process ตั้งฉากกับฟิล์ม", ["mid-scapula", "two-inches-inferior-coracoid"]),
        "exposure": exposure(80, 3, 40, None),
        "photo": [ref(50, 0)], "xray": [ref(50, 1)],
    },
    {
        "id": "scapula-lateral", "section": "3.8.2", "page": 51, "region": "scapula",
        "name": "Scapula Lateral",
        "positioningTh": "จัดเหมือน Shoulder Lateral: ยืนด้านหน้าชิดฟิล์มในท่า Anterior oblique ให้ไหล่ข้างเจ็บชิดฟิล์ม วางแขนข้างตรวจไว้ด้านหลังสะโพกหรือพาดมาด้านหน้า หมุนลำตัว 45–60° คลำ Medial border ของ Scapula ให้ true lateral ตั้งฉากกับฟิล์ม และให้ขอบบนฟิล์มอยู่เหนือหัวไหล่ประมาณ 2 นิ้ว",
        "cr": cr("จุดกึ่งกลางแสงลงกลาง Medial border ระดับ T4–5 ตั้งฉากกับแผ่นรับแสง", ["medial-border-scapula"]),
        "exposure": exposure(80, 10, 72, True),
        "photo": [ref(51, 0, (0, 0, 0.36, 1))], "xray": [ref(51, 0, (0.36, 0, 1, 1))],
    },
    {
        "id": "scapula-tangential", "section": "3.8.3", "page": 52, "region": "scapula",
        "name": "Scapula Tangential (Laquerrière–Pierquín Method)",
        "positioningTh": "ยืนหรือนอนหงายให้หัวไหล่ชิดฟิล์ม ขอบบนฟิล์มอยู่พอดีกับหัวไหล่ หมุนแขนออกด้านข้างและหงายฝ่ามือให้ Epicondyle ของปลายต้นแขนขนานกับฟิล์มหรือเตียง",
        "cr": cr("จุดกึ่งกลางแสงลงที่ Superior angle (บริเวณ posterosuperior ของหัวไหล่) เอียงหลอด 45° ไปทางเท้า", ["superior-angle-scapula"], ("45", "feet")),
        "exposure": exposure(80, 3, 40, None),
        "photo": [ref(52, 0)], "xray": [ref(52, 1)],
    },
    {
        "id": "clavicle-ap", "section": "3.9.1", "page": 53, "region": "clavicle",
        "name": "Clavicle AP",
        "positioningTh": "ยืนหรือนอนหงายให้หัวไหล่ข้างเจ็บชิดฟิล์ม วางแขนข้างลำตัว และวางขอบฟิล์มเหนือหัวไหล่ประมาณ 2 นิ้ว",
        "cr": cr("ถ่ายข้างเดียว: ลงกลาง Clavicle ตั้งฉากกับแผ่นรับแสง · ถ่ายทั้งสองข้าง: ลงกึ่งกลางลำตัวระหว่าง Clavicle ทั้งสอง", ["mid-clavicle", "midline-clavicles"]),
        "exposure": exposure(80, 3, 40, None),
        "photo": [ref(53, 0)], "xray": [ref(53, 1)],
    },
    {
        "id": "clavicle-pa", "section": "3.9.2", "page": 54, "region": "clavicle",
        "name": "Clavicle PA",
        "positioningTh": "ยืนท่า PA ให้หัวไหล่ข้างเจ็บชิดฟิล์ม วางแขนข้างลำตัว และวางขอบฟิล์มเหนือหัวไหล่ประมาณ 2 นิ้ว",
        "cr": cr("ถ่ายข้างเดียว: ลงกลาง Clavicle ตั้งฉากกับแผ่นรับแสง · ถ่ายทั้งสองข้าง: ลง Midline ระหว่าง Clavicle ทั้งสอง", ["mid-clavicle", "midline-clavicles"]),
        "exposure": exposure(80, 3, 40, None),
        "photo": [ref(54, 0)], "xray": [ref(54, 1)],
    },
    {
        "id": "clavicle-ap-axial", "section": "3.9.3", "page": 55, "region": "clavicle",
        "name": "Clavicle AP Axial (Lordotic View)",
        "positioningTh": "นอนหงายหรือยืนเอนตัวห่าง Wall stand ประมาณ 1 ฟุต ให้หัวไหล่ข้างเจ็บชิดฟิล์ม วางแขนข้างลำตัว และให้ขอบฟิล์มอยู่เหนือหัวไหล่ประมาณ 4 นิ้ว",
        "cr": cr("จุดกึ่งกลางแสงลงขอบล่าง Clavicle เอียงหลอด 15° ไปทางศีรษะ; ถ่ายสองข้างให้ CR อยู่กึ่งกลางระหว่างขอบล่าง Clavicle ทั้งสอง", ["inferior-clavicle", "midline-inferior-clavicles"], ("15", "head")),
        "exposure": exposure(80, 3, 40, None),
        "photo": [ref(55, 0)], "photoClean": [ref(55, 0)], "xray": [ref(55, 1)], "kind": "diagram",
        "tipTh": "Inferosuperior axial projection / Lordotic view",
    },
    {
        "id": "ac-joint-ap", "section": "3.10.1", "page": 56, "region": "ac-joint",
        "name": "Acromioclavicular Joint AP (Pearson Method)",
        "positioningTh": "นอนหงายหรือยืนหันหลังชิด Bucky stand ให้แขนทั้งสองข้างวางข้างลำตัว ควรถ่ายให้เห็นทั้งสองข้างในฟิล์มเดียว ขอบฟิล์มอยู่เหนือหัวไหล่ประมาณ 2 นิ้ว; บางกรณีแพทย์อาจให้ถือถุงทรายหรือถังน้ำเพื่อถ่วงน้ำหนัก",
        "cr": cr("จุดกึ่งกลางแสงลง Midline ระหว่าง AC joint ทั้งสอง ตั้งฉากกับแผ่นรับภาพ", ["midline-ac-joints"]),
        "exposure": exposure(80, 3, 40, None),
        "photo": [ref(56, 0)], "kind": "xray",
    },
    {
        "id": "ac-joint-ap-axial", "section": "3.10.2", "page": 57, "region": "ac-joint",
        "name": "Acromioclavicular Joint AP Axial (Alexander Method)",
        "positioningTh": "นอนหงายหรือยืนหันหลังชิด Bucky stand ให้แขนทั้งสองข้างวางข้างลำตัว ขอบฟิล์มอยู่เหนือหัวไหล่ 3–4 นิ้ว; บางกรณีแพทย์อาจให้ถือถุงทรายหรือถังน้ำเพื่อถ่วงน้ำหนัก",
        "cr": cr("จุดกึ่งกลางแสงลงที่ Acromioclavicular joint ข้างที่ถ่าย เอียงหลอด 15° ไปทางศีรษะ", ["ac-joint"], ("15", "head")),
        "exposure": exposure(80, 3, 40, None),
        "photo": [ref(57, 0)], "photoClean": [ref(57, 1)], "xray": [ref(57, 2)],
    },
]

confusable_groups = [
    ["humerus-ap", "humerus-lateral", "humerus-lateral-cross-table"],
    ["shoulder-ap-external-rotation", "shoulder-ap-neutral-rotation", "shoulder-ap-internal-rotation"],
    ["shoulder-stryker-notch", "shoulder-ap-axial"],
    ["shoulder-lateral-transcapular", "shoulder-lateral-outlet", "shoulder-reverse-lateral-transcapular", "shoulder-lateral-transthoracic", "scapula-lateral"],
    ["shoulder-axillary-superoinferior", "shoulder-axillary-inferosuperior", "shoulder-west-point", "shoulder-clements-modification"],
    ["scapula-ap", "scapula-lateral", "scapula-tangential"],
    ["clavicle-ap", "clavicle-pa", "clavicle-ap-axial"],
    ["ac-joint-ap", "ac-joint-ap-axial"],
]


def load_slide_image(page: int, index: int, crop=None) -> Image.Image:
    matches = sorted(RAW.glob(f"p{page:02d}-img{index}.*"))
    if not matches:
        raise FileNotFoundError(f"Missing extracted slide image p{page}-img{index}")
    image = Image.open(matches[0]).convert("RGB")
    if crop:
        w, h = image.size
        image = image.crop((round(w*crop[0]), round(h*crop[1]), round(w*crop[2]), round(h*crop[3])))
    return image


def compose(refs, gap=12):
    images = [load_slide_image(*item) for item in refs]
    if len(images) == 1:
        return images[0]
    max_h = max(im.height for im in images)
    resized = [im.resize((round(im.width*max_h/im.height), max_h), Image.Resampling.LANCZOS) for im in images]
    canvas = Image.new("RGB", (sum(im.width for im in resized)+gap*(len(resized)-1), max_h), "white")
    x = 0
    for im in resized:
        canvas.paste(im, (x, 0)); x += im.width + gap
    return canvas


def save_webp(image: Image.Image, path: Path):
    path.parent.mkdir(parents=True, exist_ok=True)
    image.thumbnail((1280, 1280), Image.Resampling.LANCZOS)
    image.save(path, "WEBP", quality=88, method=6)


for item in rows:
    item["chapter"] = "1.2"
    group = next((g for g in confusable_groups if item["id"] in g), [])
    item["confusableWith"] = [other for other in group if other != item["id"]]
    kind = item.pop("kind", "photo")
    item["images"] = {"photo": f"/img/photo/upperlim-12-{item['id']}.webp", "kind": kind}
    save_webp(compose(item.pop("photo")), PUBLIC / "photo" / f"upperlim-12-{item['id']}.webp")
    if "photoClean" in item:
        save_webp(compose(item.pop("photoClean")), PUBLIC / "clean" / f"upperlim-12-{item['id']}.webp")
        item["images"]["crDiagram"] = f"/img/clean/upperlim-12-{item['id']}.webp"
    if "xray" in item:
        save_webp(compose(item.pop("xray")), PUBLIC / "xray" / f"upperlim-12-{item['id']}.webp")
        item["images"]["xray"] = f"/img/xray/upperlim-12-{item['id']}.webp"

json_path = DATA / "positions.json"
positions = json.loads(json_path.read_text(encoding="utf-8"))
positions = [p for p in positions if p.get("chapter", "1.1") == "1.1"]
for position in positions:
    position.setdefault("chapter", "1.1")
known = {p["id"] for p in positions}
for item in rows:
    if item["id"] in known:
        raise ValueError(f"Duplicate card ID: {item['id']}")
    positions.append(item)
json_text = json.dumps(positions, ensure_ascii=False, indent=2)
json_path.write_text(json_text, encoding="utf-8")
(DATA / "positions.ts").write_text("import type { Position } from './types';\n\nexport const positions: Position[] = " + json_text + ";\n", encoding="utf-8")
print(f"Built {sum(p['chapter']=='1.1' for p in positions)} Upperlim 1.1 cards and {len(rows)} Upperlim 1.2 cards")
print("Image crops are linked to the PDF page listed by each card; only West Point/Clements omit CR and Exposure because p.49 contains illustrations only.")

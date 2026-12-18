"""Build Lowerlim 1.1 & 1.2 flashcards and extract WebP assets from PDF 1.

Primary source:
  source/การจัดท่าถ่ายภาพเอกซเรย์กระดูกและข้อต่อรยางค์ส่วนล่าง.pdf
  (69 pages, อ.สมพัน กลั่นดีมา)

This builder preserves all non-Lowerlim cards (Upperlim 1.1 & 1.2) in
src/data/positions.json and replaces/appends only chapters "lower-1.1" and
"lower-1.2".
"""
from __future__ import annotations

import io
import json
from pathlib import Path

import pymupdf
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "source" / "การจัดท่าถ่ายภาพเอกซเรย์กระดูกและข้อต่อรยางค์ส่วนล่าง.pdf"
RAW = ROOT / "raw"
DATA = ROOT / "src" / "data"
PUBLIC = ROOT / "public"
IMG_ROOT = PUBLIC / "img"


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


def TOE_EXP():
    return exposure([40, 45], [2, 4], None, False)


def FOOT_EXP():
    return exposure([46, 50], [5, 8], None, False)


def CALC_EXP():
    return exposure([50, 55], [5, 8], None, False)


def ANKLE_EXP():
    return exposure([50, 55], [5, 8], None, False)


def LEG_EXP():
    return exposure([56, 60], [5, 8], None, False)


def KNEE_EXP():
    return exposure([61, 65], [5, 8], None, False)


def FEMUR_EXP():
    return exposure([66, 70], [16, 20], None, None, "ใช้กริดในกรณีต้นขาใหญ่")


rows = [
    # ==================== LOWERLIM 1.1 (24 cards: Toe -> Ankle) ====================
    {
        "id": "lower-toe-ap-axial",
        "chapter": "lower-1.1",
        "section": "L1.1",
        "page": 8,
        "referencePages": [8, 9, 6],
        "region": "toe",
        "name": "Toe AP / AP Axial",
        "positioningTh": "เทคนิคที่ 1: ให้ผู้ป่วยนั่งบนเตียงเอกซเรย์ ชันเข่าขึ้น วางนิ้วเท้าข้างที่เจ็บบนแผ่นรับภาพ จัดหลอดเอียงทำมุม 15° ไปทางข้อเท้า · เทคนิคที่ 2: คล้ายเทคนิคที่ 1 แต่วางนิ้วเท้าข้างที่เจ็บบนแผ่นโฟมเอียง 15° แล้วจัดหลอดตั้งฉาก (0°) กับแผ่นรับภาพ",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงผ่านข้อต่อกระดูกนิ้วเท้าและกระดูกฝ่าเท้าที่ 3 (3rd MTP joint) · เอียงหลอด 15° ไปทางข้อเท้า หรือตั้งฉาก 0° เมื่อวางบนโฟมเอียง 15°",
            ["mtp3"],
            ("15", "ankle"),
            [("0", "none")],
        ),
        "exposure": TOE_EXP(),
        "photo": [42],
        "xray": [49],
        "kind": "composite",
        "tipTh": "หมายเหตุ: สไลด์หน้า 9 เดิมพิมพ์หัวข้อ PA และขีดแก้เป็น AP · ค่า Exposure จากตารางสรุปหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-toe-ap-oblique",
        "chapter": "lower-1.1",
        "section": "L1.2",
        "page": 10,
        "referencePages": [10, 6],
        "region": "toe",
        "name": "Toe AP Oblique (Medial Rotation)",
        "positioningTh": "ให้ผู้ป่วยนั่งบนเตียงเอกซเรย์ ชันเข่าขึ้น เอียงขาและฝ่าเท้าไปทางด้านในลำตัว จนกระทั่งฝ่าเท้าทำมุมกับแผ่นรับภาพประมาณ 30–45°",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพตรงข้อต่อระหว่างกระดูกฝ่าเท้าและกระดูกนิ้วเท้าที่ 3",
            ["mtp3"],
            ("0", "none"),
        ),
        "exposure": TOE_EXP(),
        "photo": [55],
        "xray": [56],
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-toe-lateral",
        "chapter": "lower-1.1",
        "section": "L1.3",
        "page": 11,
        "referencePages": [11, 6],
        "region": "toe",
        "name": "Toe Lateral",
        "positioningTh": "ให้ผู้ป่วยนอนตะแคงข้าง โดยคำนึงถึงนิ้วเท้าที่เจ็บควรอยู่ชิดแผ่นรับภาพมากที่สุด แล้วใช้อุปกรณ์ในการแยกนิ้วออกจากกัน",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพตรงข้อต่อระหว่างกระดูกฝ่าเท้าและกระดูกนิ้วเท้าที่ 1 (1st MTP) หรือข้อต่อส่วนต้นของกระดูกนิ้วเท้าที่ 1 (1st PIP ตามข้อความในสไลด์)",
            ["mtp1", "pip-toe"],
            ("0", "none"),
        ),
        "exposure": TOE_EXP(),
        "photo": [60],
        "xray": [61],
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-toe-lateral-great",
        "chapter": "lower-1.1",
        "section": "L1.4",
        "page": 12,
        "region": "toe",
        "name": "Lateral Great Toe (1st)",
        "positioningTh": "สไลด์หน้า 12 แสดงภาพตัวอย่าง Lateral great toe (Mediolateral หรือ lateromedial) ไม่มีข้อความคำอธิบายการจัดท่าเพิ่มเติม (ดูหลักการรวมที่ Toe Lateral หน้า 11)",
        "cr": None,
        "exposure": None,
        "photo": [65],
        "xray": [66],
    },
    {
        "id": "lower-toe-lateral-2nd",
        "chapter": "lower-1.1",
        "section": "L1.5",
        "page": 13,
        "region": "toe",
        "name": "Lateral Second Toe (2nd)",
        "positioningTh": "สไลด์หน้า 13 แสดงภาพตัวอย่างและภาพเอกซเรย์ Lateral second toe ไม่มีข้อความคำอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [70],
        "xray": [71],
    },
    {
        "id": "lower-toe-lateral-3rd",
        "chapter": "lower-1.1",
        "section": "L1.6",
        "page": 14,
        "region": "toe",
        "name": "Lateral Third Toe (3rd)",
        "positioningTh": "สไลด์หน้า 14 แสดงภาพตัวอย่างและภาพเอกซเรย์ Lateral third toe ไม่มีข้อความคำอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [75],
        "xray": [76],
    },
    {
        "id": "lower-toe-lateral-4th",
        "chapter": "lower-1.1",
        "section": "L1.7",
        "page": 15,
        "region": "toe",
        "name": "Lateral Fourth Toe (4th)",
        "positioningTh": "สไลด์หน้า 15 แสดงภาพตัวอย่างและภาพเอกซเรย์ Lateral fourth toe ไม่มีข้อความคำอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [80],
        "xray": [81],
    },
    {
        "id": "lower-toe-lateral-5th",
        "chapter": "lower-1.1",
        "section": "L1.8",
        "page": 16,
        "region": "toe",
        "name": "Lateral Fifth Toe (5th)",
        "positioningTh": "สไลด์หน้า 16 แสดงภาพตัวอย่างและภาพเอกซเรย์ Lateral fifth toe ไม่มีข้อความคำอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [85],
        "xray": [86],
    },
    {
        "id": "lower-foot-ap-axial",
        "chapter": "lower-1.1",
        "section": "L2.1",
        "page": 17,
        "referencePages": [17, 19, 6],
        "region": "foot",
        "name": "Foot AP / AP Axial",
        "positioningTh": "ให้ผู้ป่วยนั่งบนเตียงเอกซเรย์ ชันเข่าขึ้น วางเท้าข้างที่เจ็บบนแผ่นรับภาพ",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพ (0°) หรือเอียงทำมุม 10° กับแนวดิ่งไปทางข้อเท้า ที่ฐานกระดูกฝ่าเท้าที่ 3",
            ["base-mt3"],
            ("0", "none"),
            [("10", "ankle")],
        ),
        "exposure": FOOT_EXP(),
        "photo": [91],
        "xray": [100],
        "kind": "composite",
        "tipTh": "หน้า 19 แสดงภาพประกอบและเอกซเรย์ AP axial foot เอียง 10° (posterior angulation) · หมายเหตุ: สไลด์หน้า 18 พิมพ์หัวข้อว่า AP oblique foot. แต่ภาพเป็นแนว AP/DP · ค่า Exposure จากตารางหน้า 6 (10×12 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-foot-ap-oblique",
        "chapter": "lower-1.1",
        "section": "L2.2",
        "page": 20,
        "referencePages": [20, 21, 6],
        "region": "foot",
        "name": "Foot AP Oblique (Medial Rotation)",
        "positioningTh": "ให้ผู้ป่วยนั่งบนเตียงเอกซเรย์ ชันเข่าขึ้น วางเท้าข้างที่เจ็บบนแผ่นรับภาพ เลือกหมุนขาเข้าด้านใน (Medial rotation) จนกระทั่งฝ่าเท้าทำมุม 30° กับแผ่นรับภาพ",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่ฐานกระดูกฝ่าเท้าที่ 3",
            ["base-mt3"],
            ("0", "none"),
        ),
        "exposure": FOOT_EXP(),
        "photo": [104],
        "xray": [108],
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (10×12 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-foot-lateral",
        "chapter": "lower-1.1",
        "section": "L2.3",
        "page": 22,
        "referencePages": [22, 27, 6],
        "region": "foot",
        "name": "Foot Lateral",
        "positioningTh": "ให้ผู้ป่วยนอนตะแคงบนเตียงเอกซเรย์ วางด้านข้างของเท้าข้างที่เจ็บชิดแผ่นรับภาพ เลือกวางด้านใน (Lateromedial) หรือด้านนอก (Mediolateral) ก็ได้ขึ้นอยู่กับพยาธิสภาพ หลังจากนั้นหนุนข้อเข่าและงอฝ่าเท้าให้ตั้งฉากกับขา",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่ฐานกระดูกฝ่าเท้าที่ 3",
            ["base-mt3"],
            ("0", "none"),
        ),
        "exposure": FOOT_EXP(),
        "photo": [112, 113],
        "xray": [138],
        "kind": "composite",
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (10×12 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-sesamoid-lewis",
        "chapter": "lower-1.1",
        "section": "L2.4",
        "page": 24,
        "referencePages": [23, 24],
        "region": "foot",
        "name": "Sesamoid Tangential (Lewis Method)",
        "positioningTh": "ให้ผู้ป่วยนอนคว่ำบนเตียงเอกซเรย์ วางฝ่าเท้าข้างที่เจ็บบนแผ่นรับภาพ งอนิ้วเท้าให้ปุ่มกระดูกนิ้วเท้าที่ 1 ตั้งฉากกับแผ่นรับภาพ",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่ปุ่มกระดูกนิ้วเท้าที่ 1",
            ["mtp1"],
            ("0", "none"),
        ),
        "exposure": None,
        "photo": [122],
        "xray": [123],
        "tipTh": "Additional view กระดูกในเอ็นกล้ามเนื้อ (Sesamoid) · 1 ใน 3 เทคนิค Tangential (Lewis, Holly, Causton) · ตารางหน้า 6 ไม่ได้ระบุค่า Exposure แยก",
    },
    {
        "id": "lower-sesamoid-holly",
        "chapter": "lower-1.1",
        "section": "L2.5",
        "page": 25,
        "referencePages": [23, 25],
        "region": "foot",
        "name": "Sesamoid Tangential (Holly Method)",
        "positioningTh": "ให้ผู้ป่วยนั่งบนเตียงเอกซเรย์ วางส้นเท้าข้างที่เจ็บบนแผ่นรับภาพ จัดฝ่าเท้าทำมุม 75° กับแนวระดับ ใช้แถบผ้าดึงนิ้วเท้าเข้าหาตัว",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่ปุ่มกระดูกนิ้วเท้าที่ 1",
            ["mtp1"],
            ("0", "none"),
        ),
        "exposure": None,
        "photo": [128],
        "xray": [129],
        "tipTh": "Additional view Sesamoid (Tangential) · ตารางหน้า 6 ไม่ได้ระบุค่า Exposure แยก",
    },
    {
        "id": "lower-sesamoid-causton",
        "chapter": "lower-1.1",
        "section": "L2.6",
        "page": 26,
        "referencePages": [23, 26],
        "region": "foot",
        "name": "Sesamoid Tangential (Causton Method)",
        "positioningTh": "ให้ผู้ป่วยนอนตะแคงบนเตียงเอกซเรย์ จัดฝ่าเท้าข้างที่เจ็บให้ด้านในฝ่าเท้าอยู่ชิดแผ่นรับภาพ จัดให้กระดูกนิ้วเท้าที่ 1 ตั้งฉากกับแผ่นรับภาพ",
        "cr": cr(
            "เอียงหลอดทำมุม 40° กับแนวตั้งไปทางข้อเท้า ให้จุดกึ่งกลางแสงลงที่ปุ่มกระดูกนิ้วเท้าที่ 1",
            ["mtp1"],
            ("40", "ankle"),
        ),
        "exposure": None,
        "photo": [133],
        "xray": [134],
        "tipTh": "Additional view Sesamoid (Tangential) · ตารางหน้า 6 ไม่ได้ระบุค่า Exposure แยก",
    },
    {
        "id": "lower-foot-wb-lateral",
        "chapter": "lower-1.1",
        "section": "L2.7",
        "page": 28,
        "referencePages": [28, 29],
        "region": "foot",
        "name": "Weight-Bearing Lateral Foot",
        "positioningTh": "Additional view: สไลด์หน้า 28–29 แสดงภาพยืนถ่าย Weight-bearing lateral foot (หน้า 29 แสดง Longitudinal arch และสเกลวัดเซนติเมตรบนแท่นยืน) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [142],
        "xray": [146],
        "kind": "composite",
    },
    {
        "id": "lower-foot-wb-ap",
        "chapter": "lower-1.1",
        "section": "L2.8",
        "page": 30,
        "referencePages": [30, 31],
        "region": "foot",
        "name": "Weight-Bearing AP Both Feet (Standing)",
        "positioningTh": "Additional view: สไลด์หน้า 30–31 แสดงภาพยืนถ่าย Weight-bearing AP ทั้งสองเท้าพร้อมกัน (ในภาพ B แสดงแนวลูกศรเอียง 10°) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [150],
        "xray": [154],
        "kind": "composite",
    },
    {
        "id": "lower-calcaneus-axial-plantodorsal",
        "chapter": "lower-1.1",
        "section": "L3.1",
        "page": 32,
        "referencePages": [32, 34, 6],
        "region": "calcaneus",
        "name": "Calcaneus Axial (Plantodorsal)",
        "positioningTh": "ให้ผู้ป่วยนอนหงาย วางส้นเท้าข้างที่เจ็บบนแผ่นรับภาพ ดึงปลายเท้าเข้าหาตัวโดยใช้ผ้า จนกระทั่งระนาบฝ่าเท้าตั้งฉากกับแผ่นรับภาพ",
        "cr": cr(
            "เอียงหลอดทำมุม 40° กับแนวดิ่งไปทางศีรษะ ให้จุดกึ่งกลางแสงผ่านฐานกระดูกฝ่าเท้าที่ 3",
            ["base-mt3"],
            ("40", "head"),
        ),
        "exposure": CALC_EXP(),
        "photo": [158],
        "xray": [167],
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-calcaneus-axial-dorsoplantar",
        "chapter": "lower-1.1",
        "section": "L3.2",
        "page": 33,
        "referencePages": [33, 6],
        "region": "calcaneus",
        "name": "Calcaneus Axial (Dorsoplantar)",
        "positioningTh": "ให้ผู้ป่วยนอนคว่ำ วางข้อเท้าข้างที่เจ็บบนถุงทราย งอข้อเท้าเข้าหาลำตัว (Dorsiflexion) ฝ่าเท้าวางตามยาวบนแผ่นรับภาพที่ตั้งฉากกับเตียง",
        "cr": cr(
            "เอียงหลอดทำมุม 40° กับแนวดิ่งไปทางเท้า ให้จุดกึ่งกลางแสงลงที่ด้านหลังของข้อเท้า",
            ["posterior-ankle"],
            ("40", "feet"),
        ),
        "exposure": CALC_EXP(),
        "photo": [163],
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-calcaneus-lateral",
        "chapter": "lower-1.1",
        "section": "L3.3",
        "page": 35,
        "referencePages": [35, 36, 6],
        "region": "calcaneus",
        "name": "Calcaneus Lateral",
        "positioningTh": "ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียงเอกซเรย์ วางด้านข้างส้นเท้าด้านนอกข้างที่เจ็บบนแผ่นรับภาพ",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่ 1 นิ้วใต้ตาตุ่มด้านในไปทางฝ่าเท้า",
            ["one-inch-inferior-medial-malleolus"],
            ("0", "none"),
        ),
        "exposure": CALC_EXP(),
        "photo": [171],
        "xray": [175],
        "tipTh": "หมายเหตุ: สไลด์หน้า 36 พิมพ์หัวข้อว่า Lateral ankle, lateromedial. แต่ภาพรังสีและลำดับสไลด์เป็น Calcaneus Lateral · ค่า Exposure จากตารางหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-ankle-ap",
        "chapter": "lower-1.1",
        "section": "L4.1",
        "page": 37,
        "referencePages": [37, 7],
        "region": "ankle",
        "name": "Ankle AP",
        "positioningTh": "ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียงเอกซเรย์ วางข้อเท้าข้างที่เจ็บบนแผ่นรับภาพ โดยจัดให้แนวตาตุ่มทั้งสองขนานกับแผ่นรับภาพ",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพระหว่างตาตุ่มทั้งสอง",
            ["midway-malleoli"],
            ("0", "none"),
        ),
        "exposure": ANKLE_EXP(),
        "photo": [179],
        "xray": [180],
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 7 (8×10 นิ้ว แบ่ง 2 ภาพ หรือ 7×17 นิ้ว แบ่ง 3 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-ankle-lateral",
        "chapter": "lower-1.1",
        "section": "L4.2",
        "page": 38,
        "referencePages": [38, 7],
        "region": "ankle",
        "name": "Ankle Lateral",
        "positioningTh": "ให้ผู้ป่วยนอนตะแคงบนเตียงเอกซเรย์ วางข้อเท้าข้างที่เจ็บบนแผ่นรับภาพ โดยส่วนใหญ่จะเลือกตาตุ่มด้านนอกอยู่ชิดแผ่นรับภาพ เพราะจะทำให้ผู้ป่วยรู้สึกสบายกว่า",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพผ่านตาตุ่มทั้งสอง",
            ["through-malleoli"],
            ("0", "none"),
        ),
        "exposure": ANKLE_EXP(),
        "photo": [184],
        "xray": [185],
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 7 (ไม่ระบุ SID)",
    },
    {
        "id": "lower-ankle-ap-oblique-45",
        "chapter": "lower-1.1",
        "section": "L4.3",
        "page": 39,
        "referencePages": [39, 41, 42, 7],
        "region": "ankle",
        "name": "Ankle AP Oblique (45° Medial Rotation)",
        "positioningTh": "เทคนิคที่ 1 ประเมินพยาธิสภาพบริเวณข้อต่อระหว่างกระดูกแข้งและกระดูกน่อง (Tibiofibular joint) · ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียงเอกซเรย์ วางข้อเท้าข้างที่เจ็บบนแผ่นรับภาพ หมุนขาเข้าด้านในลำตัว 45°",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพระหว่างตาตุ่มทั้งสอง",
            ["midway-malleoli"],
            ("0", "none"),
        ),
        "exposure": ANKLE_EXP(),
        "photo": [189],
        "xray": [200],
        "tipTh": "ใช้ประเมิน Tibiofibular joint (เทียบมุมหมุนกับ Mortise 15–20° ในหน้า 42) · ค่า Exposure จากตารางหน้า 7 (ไม่ระบุ SID)",
    },
    {
        "id": "lower-ankle-mortise",
        "chapter": "lower-1.1",
        "section": "L4.4",
        "page": 40,
        "referencePages": [40, 41, 42, 7],
        "region": "ankle",
        "name": "Ankle AP Oblique · Mortise (15–20°)",
        "positioningTh": "เทคนิคที่ 2 ประเมินพยาธิสภาพของข้อเท้า (Mortise, เสนอโดย Frank ปี 1991) · จัดท่าคล้ายเทคนิคที่ 1 แต่ให้ผู้ป่วยหมุนขาเข้าด้านในเพียง 15–20°",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพระหว่างตาตุ่มทั้งสอง",
            ["midway-malleoli"],
            ("0", "none"),
        ),
        "exposure": ANKLE_EXP(),
        "photo": [195],
        "xray": [201],
        "tipTh": "เสนอโดย Frank (1991) เพื่อเปิด Ankle mortise joint · ค่า Exposure จากตารางหน้า 7 (ไม่ระบุ SID)",
    },
    {
        "id": "lower-ankle-wb-ap",
        "chapter": "lower-1.1",
        "section": "L4.5",
        "page": 43,
        "region": "ankle",
        "name": "AP Weight-Bearing Ankles",
        "positioningTh": "Additional view: สไลด์หน้า 43 แสดงภาพยืนถ่าย AP weight-bearing ankles ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [221],
        "xray": [222],
    },
    # ==================== LOWERLIM 1.2 (13 cards: Lower leg -> Femur) ====================
    {
        "id": "lower-leg-ap",
        "chapter": "lower-1.2",
        "section": "L5.1",
        "page": 44,
        "referencePages": [44, 45, 7],
        "region": "lower-leg",
        "name": "Lower Leg (Tibia & Fibula) AP",
        "positioningTh": "ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียงเอกซเรย์ เหยียดขาข้างที่เจ็บแล้ววางบนแผ่นรับภาพ ควรจัดแผ่นรับภาพให้คลุมตั้งแต่หัวเข่าถึงข้อเท้า (อาจเอียงแผ่นรับภาพแนวทแยงหากขายาว)",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่บริเวณกึ่งกลางปลายขา",
            ["mid-lower-leg"],
            ("0", "none"),
        ),
        "exposure": LEG_EXP(),
        "photo": [229, 230],
        "xray": [234],
        "kind": "composite",
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 7 (14×17 นิ้ว 1 ภาพ/แบ่ง 2 ภาพ หรือ 7×17 นิ้ว 1 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-leg-lateral",
        "chapter": "lower-1.2",
        "section": "L5.2",
        "page": 46,
        "referencePages": [46, 47, 7],
        "region": "lower-leg",
        "name": "Lower Leg (Tibia & Fibula) Lateral",
        "positioningTh": "ให้ผู้ป่วยนอนตะแคงบนเตียงเอกซเรย์ เหยียดขาข้างที่เจ็บวางบนแผ่นรับภาพ ควรจัดแผ่นรับภาพให้คลุมตั้งแต่หัวเข่าถึงข้อเท้า",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่บริเวณกึ่งกลางขา",
            ["mid-lower-leg"],
            ("0", "none"),
        ),
        "exposure": LEG_EXP(),
        "photo": [241, 242],
        "xray": [251],
        "kind": "composite",
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 7 (ไม่ระบุ SID)",
    },
    {
        "id": "lower-knee-ap",
        "chapter": "lower-1.2",
        "section": "L6.1",
        "page": 48,
        "referencePages": [48, 6],
        "region": "knee",
        "name": "Knee AP",
        "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียงเอกซเรย์ วางหัวเข่าข้างที่เจ็บบนแผ่นรับภาพ จัดให้แนวปุ่มขนาดเล็กของกระดูกต้นขา (Femoral epicondyles) ขนานกับแผ่นรับภาพ",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงที่ 0.5 นิ้วใต้ยอดกระดูกสะบ้า (Patella apex) (ในภาพระบุ 0°)",
            ["half-inch-below-patella-apex"],
            ("0", "none"),
        ),
        "exposure": KNEE_EXP(),
        "photo": [255],
        "xray": [256],
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (11×14 นิ้ว หรือ 12×15 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-knee-lateral",
        "chapter": "lower-1.2",
        "section": "L6.2",
        "page": 49,
        "referencePages": [49, 6],
        "region": "knee",
        "name": "Knee Lateral",
        "positioningTh": "ให้ผู้ป่วยนอนตะแคงตามข้างที่เจ็บบนเตียงเอกซเรย์ วางหัวเข่าบนแผ่นรับภาพ งอหัวเข่าให้แนวปลายขาทำมุมกับแนวกระดูกต้นขาประมาณ 20–30°",
        "cr": cr(
            "เอียงหลอดทำมุม 5–7° ไปทางศีรษะ ให้จุดกึ่งกลางแสงลงที่ตำแหน่งใต้ปุ่มกระดูกต้นขาด้านใน (Medial epicondyle) ประมาณ 1 นิ้ว",
            ["one-inch-below-medial-epicondyle"],
            ("5–7", "head"),
        ),
        "exposure": KNEE_EXP(),
        "photo": [265],
        "xray": [266],
        "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (ไม่ระบุ SID)",
    },
    {
        "id": "lower-knee-holmblad",
        "chapter": "lower-1.2",
        "section": "L6.3",
        "page": 50,
        "referencePages": [50, 51],
        "region": "knee",
        "name": "Intercondylar Fossa PA Axial (Holmblad)",
        "positioningTh": "Additional view (เสนอโดย Holmblad): ผู้ป่วยจะต้องงอเข่าให้แนวกระดูกต้นขาทำมุม 70° กับแผ่นรับภาพ (หน้า 50 ท่ายืนงอเข่า, หน้า 51 ท่าคุกเข่าบนเตียง)",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่แอ่งข้อเข่า (Intercondylar fossa)",
            ["intercondylar-fossa"],
            ("0", "none"),
        ),
        "exposure": None,
        "photo": [277, 284],
        "xray": [285],
        "kind": "composite",
        "tipTh": "Additional view แอ่งข้อเข่า (Intercondylar fossa) · ตารางหน้า 6 ไม่ได้ระบุค่า Exposure แยก",
    },
    {
        "id": "lower-knee-beclere",
        "chapter": "lower-1.2",
        "section": "L6.4",
        "page": 52,
        "region": "knee",
        "name": "Intercondylar Fossa AP Axial (Beclere)",
        "positioningTh": "เทคนิคเสนอโดย Beclere: ให้ผู้ป่วยนอนหงายบนเตียงเอกซเรย์ ชันเข่าขึ้นจนกระทั่งแนวกระดูกต้นขากับแนวกระดูกปลายขาทำมุม 60° วางแผ่นรับภาพไว้ใต้หัวเข่า",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแนวกระดูกปลายขาที่ 0.5 นิ้วใต้ยอดกระดูกสะบ้า",
            ["half-inch-below-patella-apex"],
            ("0", "perpendicular-lower-leg"),
        ),
        "exposure": None,
        "photo": [289],
        "xray": [290],
        "tipTh": "Additional view แอ่งข้อเข่า (Intercondylar fossa) · ตารางหน้า 6 ไม่ได้ระบุค่า Exposure แยก",
    },
    {
        "id": "lower-knee-wb-ap",
        "chapter": "lower-1.2",
        "section": "L6.5",
        "page": 53,
        "referencePages": [53, 54],
        "region": "knee",
        "name": "AP Bilateral Weight-Bearing Knees",
        "positioningTh": "Additional view: สไลด์หน้า 53–54 แสดงภาพยืนถ่าย AP bilateral weight-bearing knees (หน้า 54 B แสดงเข่าขวาที่ทำ total knee arthroplasty) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [296],
        "xray": [303],
    },
    {
        "id": "lower-patella-lateral",
        "chapter": "lower-1.2",
        "section": "L7.1",
        "page": 55,
        "region": "patella",
        "name": "Lateral Patella (Mediolateral)",
        "positioningTh": "สไลด์หน้า 55 แสดงภาพ Lateral patella, mediolateral และภาพเอกซเรย์ ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [308],
        "xray": [309],
    },
    {
        "id": "lower-patella-hughston",
        "chapter": "lower-1.2",
        "section": "L7.2",
        "page": 56,
        "region": "patella",
        "name": "Tangential Patella (Hughston Method)",
        "positioningTh": "สไลด์หน้า 56 แสดงภาพ Tangential patella and patellofemoral joint: Hughston method (ภาพระบุมุม 45°) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [314],
        "xray": [315],
    },
    {
        "id": "lower-patella-merchant",
        "chapter": "lower-1.2",
        "section": "L7.3",
        "page": 57,
        "referencePages": [57, 58],
        "region": "patella",
        "name": "Tangential Patella (Merchant Method)",
        "positioningTh": "สไลด์หน้า 57–58 แสดงภาพ Tangential patella and patellofemoral joint: Merchant method (ใช้อุปกรณ์ Axial Viewer, ภาพระบุมุมงอเข่า 40°) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [323, 324],
        "xray": [330],
        "kind": "composite",
    },
    {
        "id": "lower-patella-settegast",
        "chapter": "lower-1.2",
        "section": "L7.4",
        "page": 59,
        "referencePages": [59, 60],
        "region": "patella",
        "name": "Tangential Patella (Settegast Method)",
        "positioningTh": "สไลด์หน้า 59–60 แสดงภาพ Tangential patella and patellofemoral joint: Settegast method (หน้า 60 B แสดง Fracture) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
        "cr": None,
        "exposure": None,
        "photo": [336],
        "xray": [340],
    },
    {
        "id": "lower-femur-ap",
        "chapter": "lower-1.2",
        "section": "L8.1",
        "page": 61,
        "referencePages": [61, 62, 7],
        "region": "femur",
        "name": "Femur AP",
        "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียงเอกซเรย์ วางต้นขาข้างที่เจ็บบนแผ่นรับภาพ ควรจัดให้ครอบคลุมทั้งหัวเข่าและสะโพก หมุนขาเข้าด้านในลำตัวประมาณ 15–20°",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่กึ่งกลางกระดูกต้นขา",
            ["mid-femur"],
            ("0", "none"),
        ),
        "exposure": FEMUR_EXP(),
        "photo": [344],
        "xray": [348, 349],
        "tipTh": "ตารางหน้า 7 ระบุ 'ใช้กริดในกรณีต้นขาใหญ่' (14×17 นิ้ว 1 ภาพ/แบ่ง 2 ภาพ หรือ 7×17 นิ้ว 1 ภาพ, ไม่ระบุ SID)",
    },
    {
        "id": "lower-femur-lateral",
        "chapter": "lower-1.2",
        "section": "L8.2",
        "page": 63,
        "referencePages": [63, 64, 65, 7],
        "region": "femur",
        "name": "Femur Lateral",
        "positioningTh": "ให้ผู้ป่วยนอนตะแคงบนเตียงเอกซเรย์ วางต้นขาข้างที่เจ็บบนแผ่นรับภาพ งอหัวเข่าให้แนวปลายขาทำมุมกับแนวกระดูกต้นขาประมาณ 45° ถ้าเป็นไปได้ควรจัดให้ครอบคลุมทั้งข้อเข่ากับข้อสะโพก",
        "cr": cr(
            "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่กึ่งกลางกระดูกต้นขา",
            ["mid-femur"],
            ("0", "none"),
        ),
        "exposure": FEMUR_EXP(),
        "photo": [354],
        "xray": [363],
        "tipTh": "ตารางหน้า 7 ระบุ 'ใช้กริดในกรณีต้นขาใหญ่' (ไม่ระบุ SID) · หน้า 64 แสดงตัวอย่างการจัดท่าแยก Lateral distal/proximal femur",
    },
]

confusable_groups = [
    ["lower-toe-ap-axial", "lower-toe-ap-oblique", "lower-toe-lateral"],
    [
        "lower-toe-lateral-great",
        "lower-toe-lateral-2nd",
        "lower-toe-lateral-3rd",
        "lower-toe-lateral-4th",
        "lower-toe-lateral-5th",
    ],
    ["lower-foot-ap-axial", "lower-foot-ap-oblique", "lower-foot-lateral"],
    ["lower-sesamoid-lewis", "lower-sesamoid-holly", "lower-sesamoid-causton"],
    ["lower-foot-wb-lateral", "lower-foot-wb-ap", "lower-ankle-wb-ap"],
    [
        "lower-calcaneus-axial-plantodorsal",
        "lower-calcaneus-axial-dorsoplantar",
        "lower-calcaneus-lateral",
    ],
    [
        "lower-ankle-ap",
        "lower-ankle-lateral",
        "lower-ankle-ap-oblique-45",
        "lower-ankle-mortise",
    ],
    ["lower-leg-ap", "lower-leg-lateral", "lower-femur-ap", "lower-femur-lateral"],
    ["lower-knee-ap", "lower-knee-lateral", "lower-knee-wb-ap"],
    ["lower-knee-holmblad", "lower-knee-beclere"],
    [
        "lower-patella-lateral",
        "lower-patella-hughston",
        "lower-patella-merchant",
        "lower-patella-settegast",
    ],
]


def load_xref_image(doc: pymupdf.Document, xref: int) -> Image.Image:
    extracted = doc.extract_image(xref)
    if not extracted:
        raise FileNotFoundError(f"Missing PDF xref {xref}")
    image = Image.open(io.BytesIO(extracted["image"]))
    image = ImageOps.exif_transpose(image).convert("RGB")
    return image


def compose(doc: pymupdf.Document, xrefs: list[int], gap: int = 12) -> Image.Image:
    images = [load_xref_image(doc, x) for x in xrefs]
    if len(images) == 1:
        return images[0]
    max_h = max(im.height for im in images)
    resized = [
        im.resize((round(im.width * max_h / im.height), max_h), Image.Resampling.LANCZOS)
        for im in images
    ]
    canvas = Image.new(
        "RGB",
        (sum(im.width for im in resized) + gap * (len(resized) - 1), max_h),
        "white",
    )
    x = 0
    for im in resized:
        canvas.paste(im, (x, 0))
        x += im.width + gap
    return canvas


def save_webp(image: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    copy = image.copy()
    copy.thumbnail((1280, 1280), Image.Resampling.LANCZOS)
    copy.save(path, "WEBP", quality=88, method=6)


def make_contact_sheet(entries: list[tuple[str, str, Image.Image]], out_path: Path) -> None:
    cols = 6
    tile_w, tile_h = 340, 260
    header_h = 36
    rows_count = (len(entries) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * tile_w, max(1, rows_count) * tile_h), "#161b22")
    draw = ImageDraw.Draw(sheet)
    try:
        font = ImageFont.truetype(r"C:\Windows\Fonts\consola.ttf", 13)
    except OSError:
        font = ImageFont.load_default()

    for idx, (label_top, label_sub, img) in enumerate(entries):
        col = idx % cols
        row = idx // cols
        x0 = col * tile_w
        y0 = row * tile_h
        draw.rectangle([x0 + 2, y0 + 2, x0 + tile_w - 3, y0 + tile_h - 3], outline="#30363d", width=1)
        draw.rectangle([x0 + 2, y0 + 2, x0 + tile_w - 3, y0 + header_h], fill="#0d1117")
        draw.text((x0 + 8, y0 + 5), label_top, fill="#ffb547", font=font)
        draw.text((x0 + 8, y0 + 20), label_sub, fill="#c9d1d9", font=font)
        thumb = img.copy()
        thumb.thumbnail((tile_w - 16, tile_h - header_h - 12), Image.Resampling.LANCZOS)
        tx = x0 + (tile_w - thumb.width) // 2
        ty = y0 + header_h + ((tile_h - header_h - thumb.height) // 2)
        sheet.paste(thumb, (tx, ty))

    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, "PNG")


def main() -> None:
    doc = pymupdf.open(PDF)
    photo_entries: list[tuple[str, str, Image.Image]] = []
    xray_entries: list[tuple[str, str, Image.Image]] = []
    built_cards: list[dict] = []

    for spec in rows:
        item = dict(spec)
        chapter = item["chapter"]
        prefix = chapter.replace(".", "-")  # lower-1-1 / lower-1-2
        group = next((g for g in confusable_groups if item["id"] in g), [])
        item["confusableWith"] = [other for other in group if other != item["id"]]
        kind = item.pop("kind", "photo")

        photo_xrefs = item.pop("photo")
        photo_img = compose(doc, photo_xrefs)
        photo_rel = f"/img/photo/{prefix}-{item['id']}.webp"
        save_webp(photo_img, PUBLIC / photo_rel.lstrip("/"))
        photo_entries.append((f"{item['id']} (p.{item['page']})", item["name"], photo_img))

        images_obj = {"photo": photo_rel, "kind": kind}

        xray_xrefs = item.pop("xray", None)
        if xray_xrefs:
            xray_img = compose(doc, xray_xrefs)
            xray_rel = f"/img/xray/{prefix}-{item['id']}.webp"
            save_webp(xray_img, PUBLIC / xray_rel.lstrip("/"))
            images_obj["xray"] = xray_rel
            xray_entries.append((f"{item['id']} (p.{item['page']})", item["name"], xray_img))

        item["images"] = images_obj
        built_cards.append(item)

    make_contact_sheet(photo_entries, RAW / "lowerlim-audit-photos.png")
    make_contact_sheet(xray_entries, RAW / "lowerlim-audit-xrays.png")

    json_path = DATA / "positions.json"
    existing = json.loads(json_path.read_text(encoding="utf-8"))
    preserved = [p for p in existing if p.get("chapter") not in ("lower-1.1", "lower-1.2")]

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

    # Verify all image paths exist on disk
    for card in merged:
        imgs = card["images"]
        for key in ("photo", "photoClean", "crDiagram", "xray"):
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
    print("Built Lower Limb cards successfully!")
    print("Total cards:", len(merged), "Counts by chapter:", counts)
    print("Audit sheets:", RAW / "lowerlim-audit-photos.png", RAW / "lowerlim-audit-xrays.png")


if __name__ == "__main__":
    main()

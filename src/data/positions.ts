import type { Position } from './types';

export const positions: Position[] = [
  {
    "id": "finger-pa",
    "section": "3.1.1",
    "page": 5,
    "region": "finger",
    "name": "Finger (2–5) PA",
    "positioningTh": "เอกซเรย์ นิ้วชี้ นิ้วกลาง นิ้วนางและนิ้วก้อย ให้ผู้ป่วยวางมือบนเตียงควํ่าฝ่ามือชิด ฟิล์ม ส่วนของนิ้วมือทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของนิ้วที่ถ่ายขนานกับ แนวยาวของฟิล์ม ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Proximal Interphalangeal joint (ข้อต่อระหว่างกระดูก Proximal phalange ต่อกับ Middle phalange) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "pip"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 40,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/finger-pa.webp",
      "photoClean": "/img/clean/finger-pa.webp",
      "xray": "/img/xray/finger-pa.webp"
    },
    "confusableWith": [
      "finger-oblique",
      "finger-lateral"
    ],
    "chapter": "1.1"
  },
  {
    "id": "finger-oblique",
    "section": "3.1.2",
    "page": 6,
    "region": "finger",
    "name": "Finger (2–5) Oblique",
    "positioningTh": "ให้ผู้ป่วยวางมือบนเตียงควํ่าฝ่ามือชิดฟิล์ม เอียงฝ่ามือด้านนิ้วหัวแม่มือขึ้น ทํามุม 45° กับฟิล์ม นิ้วมือที่ถ่ายเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของนิ้วขนานกับแนว ยาวของฟิล์ม ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Proximal Interphalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "pip"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 40,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/finger-oblique.webp",
      "photoClean": "/img/clean/finger-oblique.webp",
      "xray": "/img/xray/finger-oblique.webp"
    },
    "confusableWith": [
      "finger-pa",
      "finger-lateral"
    ],
    "tipTh": "สไลด์ระบุว่านิยมถ่ายเป็น PA Oblique",
    "chapter": "1.1"
  },
  {
    "id": "finger-lateral",
    "section": "3.1.3",
    "page": 7,
    "region": "finger",
    "name": "Finger (2–5) Lateral",
    "positioningTh": "นิ้วชี้ ให้ผู้ป่วยวางมือบนเตียงหมุนฝ่ามือเข้าด้านในหรือตะแคงฝ่ามือด้านกระดูก radius ให้ทํามุม 90° กับฟิล์ม เหยียดนิ้วที่ต้องการถ่ายให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ส่วนนิ้วอื่นกําเอาไว้ ไม่ขยับมือขณะถ่ายเอกซเรย์ เทคนิคการจัดท่านิ้วนางและนิ้วก้อย ให้ผู้ป่วยวางมือบนเตียงตะแคงฝ่ามือด้านกระดูก ulna ให้ทํามุม 90° กับฟิล์ม เหยียดนิ้วที่ต้องการถ่ายให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ส่วนนิ้วอื่นกํา เอาไว้ ไม่ขยับมือขณะถ่ายเอกซเรย์ เทคนิคการจัดท่านิ้วกลางให้ผู้ป่วยวางมือบนเตียงตะแคงฝ่ามือ หมุนให้ทํามุม 90° กับฟิล์ม เหยียด นิ้วที่ต้องการถ่ายให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ส่วนนิ้วอื่นกําเอาไว้ ไม่ขยับมือขณะ ถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Proximal Interphalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "pip"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 40,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/finger-lateral.webp",
      "photoClean": "/img/clean/finger-lateral.webp",
      "xray": "/img/xray/finger-lateral.webp"
    },
    "confusableWith": [
      "finger-pa",
      "finger-oblique"
    ],
    "chapter": "1.1"
  },
  {
    "id": "thumb-ap",
    "section": "3.1.4",
    "page": 8,
    "region": "thumb",
    "name": "Thumb AP",
    "positioningTh": "นิ้วหัวแม่มือ ให้ผู้ป่วยวางมือบนเตียงหมุนฝ่ามือเข้าด้านใน (internal rotation) จนกระทั่งด้านหลังของนิ้วหัวแม่มือชิดกับฟิล์ม เหยียดนิ้วหัวแม่มือให้แนวแกนกลางของนิ้วขนานกับแนว ยาวของฟิล์ม ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ First metacarpophalangeal joint (ข้อต่อระหว่าง Proximal phalange กับ 1stmetacarpal bone) ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Image receptor)",
      "landmarks": [
        "mcp1"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 40,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/thumb-ap.webp",
      "photoClean": "/img/clean/thumb-ap.webp",
      "xray": "/img/xray/thumb-ap.webp"
    },
    "confusableWith": [
      "thumb-pa",
      "thumb-oblique",
      "thumb-lateral"
    ],
    "chapter": "1.1"
  },
  {
    "id": "thumb-pa",
    "section": "3.1.5",
    "page": 9,
    "region": "thumb",
    "name": "Thumb PA",
    "positioningTh": "ให้ผู้ป่วยวางแขนบนเตียงตะแคงฝ่ามือด้านข้างนิ้วก้อยชิดฟิล์ม เอียงฝ่ามือทํามุม 90° กับฟิล์ม เหยียดนิ้วชี้ นิ้วกลาง นิ้วนาง และนิ้วก้อย นิ้วหัวแม่มือกางออกเล็กน้อย ให้แนวแกนกลางของ นิ้วหัวแม่มือขนานกับแนวยาวของฟิล์ม ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ 1st MCP (First metacarpophalangeal joint) ตั้งฉากกับแผ่นรับ แสงเอกซเรย์",
      "landmarks": [
        "mcp1"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 40,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/thumb-pa.webp",
      "photoClean": "/img/clean/thumb-pa.webp",
      "xray": "/img/xray/thumb-pa.webp"
    },
    "confusableWith": [
      "thumb-ap",
      "thumb-oblique",
      "thumb-lateral"
    ],
    "chapter": "1.1"
  },
  {
    "id": "thumb-oblique",
    "section": "3.1.6",
    "page": 10,
    "region": "thumb",
    "name": "Thumb Oblique",
    "positioningTh": "ให้ผู้ป่วยวางแขนบนเตียงควํ่าฝ่ามือชิดฟิล์มส่วนของนิ้วมือทุกนิ้วเหยียดตรงและ แยกออกจากกันเล็กน้อย ให้แนวแกนกลางของนิ้วหัวแม่มือขนานกับแนวยาวของฟิล์ม ไม่ขยับมือขณะถ่าย เอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ 1st MCP ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mcp1"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 40,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/thumb-oblique.webp",
      "photoClean": "/img/clean/thumb-oblique.webp",
      "xray": "/img/xray/thumb-oblique.webp"
    },
    "confusableWith": [
      "thumb-ap",
      "thumb-pa",
      "thumb-lateral"
    ],
    "tipTh": "สไลด์ระบุว่านิยมถ่ายเป็น PA Oblique",
    "chapter": "1.1"
  },
  {
    "id": "thumb-lateral",
    "section": "3.1.7",
    "page": 11,
    "region": "thumb",
    "name": "Thumb Lateral",
    "positioningTh": "ให้ผู้ป่วยวางแขนบนเตียงควํ่าฝ่ามือชิดฟิล์มส่วนของนิ้วมือทุกนิ้วเหยียดตรงและ แยกออกจากกันเล็กน้อย เอียงฝ่ามือด้านนิ้วก้อยขึ้นเล็กน้อยให้ด้านข้างของนิ้วหัวแม่มือทํามุม 90° กับฟิล์ม และ ให้แนวแกนกลางของนิ้วหัวแม่มือขนานกับแนวยาวของฟิล์ม ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ 1st MCP ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mcp1"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 40,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/thumb-lateral.webp",
      "photoClean": "/img/clean/thumb-lateral.webp",
      "xray": "/img/xray/thumb-lateral.webp"
    },
    "confusableWith": [
      "thumb-ap",
      "thumb-pa",
      "thumb-oblique"
    ],
    "chapter": "1.1"
  },
  {
    "id": "hand-pa",
    "section": "3.2.1",
    "page": 12,
    "region": "hand",
    "name": "Hand PA",
    "positioningTh": "ให้ผู้ป่วยวางปลายแขนบนเตียงควํ่าฝ่ามือชิดฟิล์มส่วนของนิ้วมือทุกนิ้วเหยียดตรง และแยกออกจากกันเล็กน้อย ไม่ขยับมือขณะถ่ายเอกซเรย์ ในท่านั่งควรให้ด้านข้างของลําตัว มือข้างที่จะถ่ายเอกซเรย์ ชิดกับเตียงเอกซเรย์ หันหน้าไปด้าน ตรงข้ามหลอดเอกซเรย์ เพื่อลดปริมาณรังสีที่ได้รับ",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ ข้อต่อระหว่างกระดูกฝ่ามือกับกระดูกนิ้วมือของนิ้วกลาง (Third metacarpophalangeal joint) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mcp3"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 42,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/hand-pa.webp",
      "photoClean": "/img/clean/hand-pa.webp",
      "xray": "/img/xray/hand-pa.webp"
    },
    "confusableWith": [],
    "chapter": "1.1"
  },
  {
    "id": "hand-oblique",
    "section": "3.2.2",
    "page": 13,
    "region": "hand",
    "name": "Hand Oblique",
    "positioningTh": "ให้ผู้ป่วยวางปลายแขนบนเตียงควํ่าฝ่ามือชิดฟิล์ม เอียงฝ่ามือ ด้านนิ้วหัวแม่มือขึ้น ทํามุม 45° กับฟิล์ม งอนิ้วเล็กน้อยแยกออกจากกัน ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ 3rd Metacarpophalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mcp3"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 44,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/hand-oblique.webp",
      "photoClean": "/img/clean/hand-oblique.webp",
      "xray": "/img/xray/hand-oblique.webp"
    },
    "confusableWith": [
      "both-hand-ap-oblique",
      "wrist-oblique"
    ],
    "tipTh": "ในข้อความจัดท่า สไลด์เรียกภาพนี้ว่า Hand PA Oblique",
    "chapter": "1.1"
  },
  {
    "id": "hand-lateral",
    "section": "3.2.3",
    "page": 14,
    "region": "hand",
    "name": "Hand Lateral",
    "positioningTh": "ให้ผู้ป่วยวางปลายแขนบนเตียงตะแคงฝ่ามือด้านข้างนิ้วก้อยชิดฟิล์มเอียงฝ่ามือ ทํา มุม 90° กับฟิล์ม นิ้วชี้ นิ้วกลาง นิ้วนาง และนิ้วก้อยซ้อนทับกัน นิ้วหัวแม่มือกางออกเล็กน้อยให้อยู่ระดับ เดียวกับนิ้วชี้และขนานกับแนวระนาบ ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ 2nd Metacarpophalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mcp2"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 46,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/hand-lateral.webp",
      "photoClean": "/img/clean/hand-lateral.webp",
      "xray": "/img/xray/hand-lateral.webp"
    },
    "confusableWith": [
      "hand-fan-lateral",
      "hand-lateral-extension",
      "hand-lateral-flexion"
    ],
    "tipTh": "สไลด์ระบุอีกชื่อว่า Lateromedial projection",
    "chapter": "1.1"
  },
  {
    "id": "hand-fan-lateral",
    "section": "3.2.4",
    "page": 15,
    "region": "hand",
    "name": "Hand Fan Lateral",
    "positioningTh": "ให้ผู้ป่วยวางแขนบนเตียงตะแคงฝ่ามือด้านข้างนิ้วก้อยชิดฟิล์มเอียงฝ่ามือ ทํามุม 90° กับฟิล์ม แยกนิ้วทุกนิ้วออกจากกันและงอเล็กน้อย จีบนิ้วชี้และนิ้วหัวแม่มือไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ 2nd Metacarpophalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mcp2"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 46,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/hand-fan-lateral.webp",
      "photoClean": "/img/clean/hand-fan-lateral.webp",
      "xray": "/img/xray/hand-fan-lateral.webp"
    },
    "confusableWith": [
      "hand-lateral",
      "hand-lateral-extension",
      "hand-lateral-flexion"
    ],
    "chapter": "1.1"
  },
  {
    "id": "hand-lateral-extension",
    "section": "3.2.5",
    "page": 16,
    "region": "hand",
    "name": "Hand Lateral Extension",
    "positioningTh": "ให้ผู้ป่วยวางแขนบนเตียงตะแคงฝ่ามือด้านข้างนิ้วก้อยชิดฟิล์มเอียงฝ่ามือ ทํามุม 90° กับฟิล์ม เหยียดนิ้วทุกนิ้วโดยให้นิ้วชี้ นิ้วกลาง นิ้วนาง และนิ้วก้อยซ้อนทับกัน หุบนิ้วหัวแม่มือ ไม่ขยับ มือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ 2nd Metacarpophalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mcp2"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 46,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/hand-lateral-extension.webp",
      "photoClean": "/img/clean/hand-lateral-extension.webp",
      "xray": "/img/xray/hand-lateral-extension.webp"
    },
    "confusableWith": [
      "hand-lateral",
      "hand-fan-lateral",
      "hand-lateral-flexion"
    ],
    "chapter": "1.1"
  },
  {
    "id": "hand-lateral-flexion",
    "section": "3.2.6",
    "page": 17,
    "region": "hand",
    "name": "Hand Lateral Flexion",
    "positioningTh": "ให้ผู้ป่วยวางแขนบนเตียงตะแคงฝ่ามือด้านข้างนิ้วก้อยชิดฟิล์มเอียงฝ่ามือ ทํามุม 90° กับฟิล์ม งอนิ้วทุกนิ้วโดยให้จีบนิ้วชี้และนิ้วหัวแม่มือ ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ 2nd Metacarpophalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mcp2"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 46,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/hand-lateral-flexion.webp",
      "photoClean": "/img/clean/hand-lateral-flexion.webp",
      "xray": "/img/xray/hand-lateral-flexion.webp"
    },
    "confusableWith": [
      "hand-lateral",
      "hand-fan-lateral",
      "hand-lateral-extension"
    ],
    "chapter": "1.1"
  },
  {
    "id": "both-hand-ap-oblique",
    "section": "3.2.7",
    "page": 18,
    "region": "hand",
    "name": "Both Hand AP Oblique",
    "positioningTh": "ให้ผู้ป่วยวางแขนบนเตียงหงายฝ่ามือชิดฟิล์ม เอียงฝ่ามือด้านนิ้วหัวแม่มือขึ้น ทํา มุม 45° กับฟิล์ม งอนิ้วมือทุกนิ้วเล็กน้อยแยกออกจากกันไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงระหว่างข้อต่อระหว่างกระดูกฝ่ามือกับกระดูกนิ้วมือของนิ้วก้อย ทั้ง 2 ข้าง (Fifth metacarpophalangeal joint / 5th MCP joint) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mcp5-both"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 44,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/both-hand-ap-oblique.webp",
      "photoClean": "/img/clean/both-hand-ap-oblique.webp",
      "xray": "/img/xray/both-hand-ap-oblique.webp"
    },
    "confusableWith": [
      "hand-oblique",
      "wrist-oblique"
    ],
    "tipTh": "เรียกอีกชื่อว่า BALL CATCHING; สไลด์ระบุว่าใช้ดูการอักเสบของกระดูกมือ เช่น rheumatoid arthritis",
    "chapter": "1.1"
  },
  {
    "id": "wrist-pa",
    "section": "3.3.1",
    "page": 19,
    "region": "wrist",
    "name": "Wrist PA",
    "positioningTh": "ให้ผู้ป่วยวางปลายแขนบนเตียงควํ่าข้อมือชิดฟิล์มส่วนของนิ้วมือทุกนิ้วเหยียดตรง และแยกออกจากกันเล็กน้อย หรือกํามือเล็กน้อย เพื่อให้ข้อมือชิดฟิล์ม ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่จุดกึ่งกลางข้อมือ (midcarpal area) ระหว่าง Styloid process ของ ulna และ radius และ ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "midcarpal"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 44,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/wrist-pa.webp",
      "photoClean": "/img/clean/wrist-pa.webp",
      "xray": "/img/xray/wrist-pa.webp"
    },
    "confusableWith": [
      "wrist-ulnar-deviation",
      "wrist-radial-deviation",
      "wrist-stecher"
    ],
    "chapter": "1.1"
  },
  {
    "id": "wrist-lateral",
    "section": "3.3.2",
    "page": 20,
    "region": "wrist",
    "name": "Wrist Lateral",
    "positioningTh": "ให้ผู้ป่วยวางแขนบนเตียงตะแคงข้อมือด้านข้างนิ้วก้อยชิดฟิล์มเอียงฝ่ามือ ทํามุม 90° กับฟิล์ม (Styloid process ของ ulna และ radius ตั้งฉากกับฟิล์ม) เหยียดนิ้วทุกนิ้วโดยให้นิ้วชี้ นิ้วกลาง นิ้วนาง และนิ้วก้อยซ้อนทับกัน ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Styloid process of radius หรือ midcarpal area ตั้งฉากกับแผ่นรับ แสงเอกซเรย์",
      "landmarks": [
        "radial-styloid",
        "midcarpal"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 46,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/wrist-lateral.webp",
      "photoClean": "/img/clean/wrist-lateral.webp",
      "xray": "/img/xray/wrist-lateral.webp"
    },
    "confusableWith": [],
    "chapter": "1.1"
  },
  {
    "id": "wrist-oblique",
    "section": "3.3.3",
    "page": 21,
    "region": "wrist",
    "name": "Wrist Oblique",
    "positioningTh": "ให้ผู้ป่วยวางปลายแขนบนเตียงควํ่าฝ่ามือชิดฟิล์ม เอียงฝ่ามือด้านนิ้วหัวแม่มือขึ้น ทํามุม 45° กับฟิล์ม",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Scaphoid bone หรือ midcarpal area ตั้งฉาก (Perpendicular) กับ แผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "scaphoid",
        "midcarpal"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 46,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/wrist-oblique.webp",
      "photoClean": "/img/clean/wrist-oblique.webp",
      "xray": "/img/xray/wrist-oblique.webp"
    },
    "confusableWith": [
      "hand-oblique",
      "both-hand-ap-oblique"
    ],
    "chapter": "1.1"
  },
  {
    "id": "wrist-ulnar-deviation",
    "section": "3.3.4",
    "page": 22,
    "region": "wrist",
    "name": "Wrist Ulnar Deviation",
    "positioningTh": "ให้ผู้ป่วยวางปลายแขนบนเตียงควํ่าข้อมือชิดฟิล์มส่วนของนิ้วมือทุกนิ้วเหยียดตรง และแยกออกจากกันเล็กน้อย บิดข้อมือไปทางด้านนิ้วก้อยหรือด้านกระดูก ulna ให้ได้มากที่สุดไม่ขยับมือ ขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ scaphoid ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "scaphoid"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 44,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/wrist-ulnar-deviation.webp",
      "photoClean": "/img/clean/wrist-ulnar-deviation.webp",
      "xray": "/img/xray/wrist-ulnar-deviation.webp"
    },
    "confusableWith": [
      "wrist-pa",
      "wrist-radial-deviation",
      "wrist-stecher"
    ],
    "tipTh": "เรียกอีกชื่อว่า ulnar flexion; สไลด์ระบุว่าใช้ดู Scaphoid bone",
    "chapter": "1.1"
  },
  {
    "id": "wrist-radial-deviation",
    "section": "3.3.5",
    "page": 23,
    "region": "wrist",
    "name": "Wrist Radial Deviation",
    "positioningTh": "ให้ผู้ป่วยวางปลายแขนบนเตียงควํ่าข้อมือชิดฟิล์มส่วนของนิ้วมือทุกนิ้วเหยียดตรง และแยกออกจากกันเล็กน้อย บิดข้อมือไปทางด้านนิ้วหัวแม่มือหรือด้านกระดูก radius ให้ได้มากที่สุด ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ midcarpal area ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "midcarpal"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 44,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/wrist-radial-deviation.webp",
      "photoClean": "/img/clean/wrist-radial-deviation.webp",
      "xray": "/img/xray/wrist-radial-deviation.webp"
    },
    "confusableWith": [
      "wrist-pa",
      "wrist-ulnar-deviation",
      "wrist-stecher"
    ],
    "tipTh": "เรียกอีกชื่อว่า radial flexion",
    "chapter": "1.1"
  },
  {
    "id": "wrist-stecher",
    "section": "3.3.6",
    "page": 24,
    "region": "wrist",
    "name": "Wrist Stecher",
    "positioningTh": "ให้ผู้ป่วยวางปลายแขนบนเตียงควํ่าข้อมือชิดฟิล์มส่วนของนิ้วมือทุกนิ้วเหยียดตรง และแยกออกจากกันเล็กน้อย หรือกํามือเล็กน้อย เพื่อให้ข้อมือชิดฟิล์ม ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ scaphoid โดยเอียงหลอดเอกซเรย์ทํามุม 20° ไปทางข้อศอก",
      "landmarks": [
        "scaphoid"
      ],
      "targets": [],
      "angle": {
        "deg": "20",
        "toward": "elbow"
      }
    },
    "exposure": {
      "kVp": 44,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/wrist-stecher.webp",
      "photoClean": "/img/clean/wrist-stecher.webp",
      "xray": "/img/xray/wrist-stecher.webp"
    },
    "confusableWith": [
      "wrist-pa",
      "wrist-ulnar-deviation",
      "wrist-radial-deviation"
    ],
    "tipTh": "เรียกอีกชื่อว่า PA axial projection / Stecher method; สไลด์ระบุว่าใช้ดู Scaphoid bone",
    "chapter": "1.1"
  },
  {
    "id": "wrist-carpal-tunnel",
    "section": "3.3.7",
    "page": 25,
    "region": "wrist",
    "name": "Wrist Carpal Tunnel",
    "positioningTh": "ให้ผู้ป่วยวางปลายแขนควํ่าบนเตียงข้อมือชิดฟิล์ม ตั้งฝ่ามือขึ้น นิ้วมือทุกนิ้วเหยียด ตรง ใช้ผ้าคล้องนิ้วมือแล้วดึงเข้าหาตัวเพื่อให้มืออยู่แนวตั้งมากที่สุด บิดข้อมือไปทางด้านนิ้วหัวแม่มือ เล็กน้อยประมาณ 10° ไม่ขยับมือขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ฝ่ามือบริเวณ Base of 3rd Metacarpal bone โดยเอียงหลอด เอกซเรย์ทํามุม 25-30° ไปทางข้อศอก",
      "landmarks": [
        "base-mc3"
      ],
      "targets": [],
      "angle": {
        "deg": "25–30",
        "toward": "elbow"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/wrist-carpal-tunnel.webp",
      "photoClean": "/img/clean/wrist-carpal-tunnel.webp",
      "xray": "/img/xray/wrist-carpal-tunnel.webp"
    },
    "confusableWith": [],
    "tipTh": "เรียกอีกชื่อว่า Wrist Tangential inferosuperior projection หรือ Gaynor-Hart method",
    "chapter": "1.1"
  },
  {
    "id": "forearm-ap",
    "section": "3.4.1",
    "page": 26,
    "region": "forearm",
    "name": "Forearm AP",
    "positioningTh": "ให้ผู้ป่วยนั่งเก้าอี้ที่ปลายเตียงเอกซเรย์ หงายฝ่ามือ ให้ข้อมือด้านหลังแนบชิดแผ่น รับภาพ ปลายแขนเหยียดตรงบนเตียงเอกซเรย์ ให้แนวแกนกลางของปลายแขนขนานกับแนวยาวของฟิล์ม ไม่ขยับแขนขณะถ่ายเอกซเรย์ ในท่า AP ต้องหงายฝ่ามือ เพราะถ้าควํ่ามือจะทําให้กระดูก Ulna และ Radius ไขว้ซ้อนกัน",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่กลาง Forearm ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midpoint of the forearm)",
      "landmarks": [
        "mid-forearm"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 54,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/forearm-ap.webp",
      "photoClean": "/img/clean/forearm-ap.webp",
      "xray": "/img/xray/forearm-ap.webp"
    },
    "confusableWith": [],
    "chapter": "1.1"
  },
  {
    "id": "forearm-lateral",
    "section": "3.4.2",
    "page": 27,
    "region": "forearm",
    "name": "Forearm Lateral",
    "positioningTh": "ให้ผู้ป่วยนั่งเก้าอี้ที่ปลายเตียงเอกซเรย์และงอข้อศอก 90 องศา ให้ข้อมือและ ข้อศอกอยู่ในท่า lateral โดยนิ้วหัวแม่มือตั้งขึ้นปรับเตียงสูงขึ้นหรือหาอุปกรณ์หนุนฟิล์มให้ แขนวางอยู่ใน ระดับเดียวกับหัวไหล่บนเตียงเอกซเรย์ ไม่ขยับแขนขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่กลางปลายแขน (mid-forearm) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mid-forearm"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 58,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/forearm-lateral.webp",
      "photoClean": "/img/clean/forearm-lateral.webp",
      "xray": "/img/xray/forearm-lateral.webp"
    },
    "confusableWith": [
      "forearm-lateral-cross-table"
    ],
    "chapter": "1.1"
  },
  {
    "id": "forearm-lateral-cross-table",
    "section": "3.4.3",
    "page": 28,
    "region": "forearm",
    "name": "Forearm Lateral Cross-table",
    "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียง ให้หงายฝ่ามือและปลายแขนเหยียดตรง นําโฟมหรือ วัสดุโปร่งรังสีวางรองใต้ปลายแขน นําฟิล์มวางตั้งข้างปลายแขนด้านใน ให้อยู่ระหว่างปลายแขนและลําตัว ไม่ขยับแขนขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่กลาง Forearm ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mid-forearm"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 58,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/forearm-lateral-cross-table.webp",
      "photoClean": "/img/clean/forearm-lateral-cross-table.webp",
      "xray": "/img/xray/forearm-lateral-cross-table.webp"
    },
    "confusableWith": [
      "forearm-lateral"
    ],
    "tipTh": "สไลด์ระบุว่าเป็น Lateromedial projection",
    "chapter": "1.1"
  },
  {
    "id": "elbow-ap",
    "section": "3.5.1",
    "page": 29,
    "region": "elbow",
    "name": "Elbow AP",
    "positioningTh": "ให้ผู้ป่วยนั่งที่ปลายเตียง วางแขนให้อยู่ระดับเดียวกับหัวไหล่และแนบชิดกับฟิล์ม หงายฝ่ามือให้ด้านหน้าของข้อศอกและแนวระนาบของ Epicondyles 2 ข้าง ต้องขนานกับฟิล์ม เหยียดแขน ตรง ไม่ขยับแขนขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่กลางข้อศอก (mid-elbow joint) ระหว่าง Medial & Lateral Epicondyle ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mid-elbow"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 60,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/elbow-ap.webp",
      "photoClean": "/img/clean/elbow-ap.webp",
      "xray": "/img/xray/elbow-ap.webp"
    },
    "confusableWith": [
      "elbow-ap-partial-flexion",
      "elbow-oblique-lateral-rotation",
      "elbow-oblique-medial-rotation"
    ],
    "chapter": "1.1"
  },
  {
    "id": "elbow-ap-partial-flexion",
    "section": "3.5.1",
    "page": 30,
    "region": "elbow",
    "name": "Elbow AP Partial Flexion",
    "positioningTh": "ถ้าผู้ป่วยไม่สามารถเหยียดแขนได้มาก ให้ถ่าย AP 2 รูป - ภาพแรกเอา Humerus แนบชิดกับฟิล์ม - ส่วนภาพที่สอง เอา Forearm แนบชิดกับฟิล์ม",
    "cr": null,
    "exposure": null,
    "images": {
      "photo": "/img/photo/elbow-ap-partial-flexion.webp",
      "photoClean": "/img/clean/elbow-ap-partial-flexion.webp",
      "xray": "/img/xray/elbow-ap-partial-flexion.webp"
    },
    "confusableWith": [
      "elbow-ap",
      "elbow-oblique-lateral-rotation",
      "elbow-oblique-medial-rotation"
    ],
    "chapter": "1.1"
  },
  {
    "id": "elbow-lateral",
    "section": "3.5.2",
    "page": 31,
    "region": "elbow",
    "name": "Elbow Lateral",
    "positioningTh": "ให้ผู้ป่วยนั่งที่ปลายเตียง วางแขนอยู่ในระดับเดียวของหัวไหล่ งอข้อศอกประมาณ 90 องศา ให้ข้อศอกตั้งฉากกับฟิล์ม และอยู่กึ่งกลางฟิล์มให้ Epicondyles ของต้นแขนซ้อนทับกัน และตั้งฉาก กัน ตะแคงฝ่ามือของผู้ป่วยให้ตรงและตั้งฉากกับฟิล์ม ไม่ขยับแขนขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่กลาง Lateral epicondyle ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "lateral-epicondyle"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 64,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/elbow-lateral.webp",
      "photoClean": "/img/clean/elbow-lateral.webp",
      "xray": "/img/xray/elbow-lateral.webp"
    },
    "confusableWith": [
      "elbow-lateral-cross-table"
    ],
    "chapter": "1.1"
  },
  {
    "id": "elbow-lateral-cross-table",
    "section": "3.5.3",
    "page": 32,
    "region": "elbow",
    "name": "Elbow Lateral Cross-table",
    "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียง ให้หงายฝ่ามือและงอข้อศอกประมาณ 90 องศา นําโฟมหรือ วัสดุโปร่งรังสีวางรองใต้ข้อศอก นําฟิล์มวางตั้งด้านในข้อศอก ให้อยู่ระหว่างข้อศอกและลําตัว ไม่ขยับแขนขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่กลาง Lateral epicondyle ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "lateral-epicondyle"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 64,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/elbow-lateral-cross-table.webp",
      "photoClean": "/img/clean/elbow-lateral-cross-table.webp"
    },
    "confusableWith": [
      "elbow-lateral"
    ],
    "tipTh": "สไลด์ระบุว่าเป็น Lateromedial projection",
    "chapter": "1.1"
  },
  {
    "id": "elbow-oblique-lateral-rotation",
    "section": "3.5.4",
    "page": 33,
    "region": "elbow",
    "name": "Elbow AP Oblique — Lateral (External) Rotation",
    "positioningTh": "ให้ผู้ป่วยนั่งที่ปลายเตียง วางแขนให้อยู่ระดับเดียวกับหัวไหล่และแนบชิดกับฟิล์ม หงายฝ่ามือให้ด้านหน้าของข้อศอก หมุนไปด้านนอกทํามุม 45° เหยียดแขนตรง ไม่ขยับแขนขณะถ่าย เอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่กลางข้อศอก (mid-elbow joint) ระหว่าง Medial & Lateral Epicondyle ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mid-elbow"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 60,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/elbow-oblique-lateral-rotation.webp",
      "photoClean": "/img/clean/elbow-oblique-lateral-rotation.webp",
      "xray": "/img/xray/elbow-oblique-lateral-rotation.webp"
    },
    "confusableWith": [
      "elbow-ap",
      "elbow-ap-partial-flexion",
      "elbow-oblique-medial-rotation"
    ],
    "chapter": "1.1"
  },
  {
    "id": "elbow-oblique-medial-rotation",
    "section": "3.5.5",
    "page": 34,
    "region": "elbow",
    "name": "Elbow AP Oblique — Medial (Internal) Rotation",
    "positioningTh": "ให้ผู้ป่วยนั่งที่ปลายเตียง วางแขนไปด้านหน้าให้อยู่ระดับเดียวกับหัวไหล่และแนบ ชิดกับฟิล์มเหยียดแขนตรง ควํ่ามือ ไม่ขยับแขนขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่กลางข้อศอก (mid-elbow joint) ระหว่าง Medial & Lateral Epicondyle ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mid-elbow"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 60,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "images": {
      "photo": "/img/photo/elbow-oblique-medial-rotation.webp",
      "photoClean": "/img/clean/elbow-oblique-medial-rotation.webp",
      "xray": "/img/xray/elbow-oblique-medial-rotation.webp"
    },
    "confusableWith": [
      "elbow-ap",
      "elbow-ap-partial-flexion",
      "elbow-oblique-lateral-rotation"
    ],
    "chapter": "1.1"
  },
  {
    "id": "humerus-ap",
    "section": "3.6.1",
    "page": 35,
    "region": "humerus",
    "name": "Humerus AP",
    "positioningTh": "ให้ผู้ป่วยยืนหรือนอนหงายโดยให้ด้านหลังชิดฟิล์ม เคลื่อนลำตัวไปด้านข้างเตียงเพื่อวางต้นแขนบนกลางฟิล์ม เหยียดแขนตรง หงายฝ่ามือให้ Humeral epicondyles ขนานกับแผ่นรับภาพ และไม่ขยับแขนขณะถ่าย",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงที่กลางต้นแขน ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mid-humerus"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 70,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "chapter": "1.2",
    "confusableWith": [
      "humerus-lateral",
      "humerus-lateral-cross-table"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-humerus-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-humerus-ap.webp"
    }
  },
  {
    "id": "humerus-lateral",
    "section": "3.6.2",
    "page": 36,
    "region": "humerus",
    "name": "Humerus Lateral",
    "positioningTh": "เลือกจัดได้ 2 แบบ: (1) งอข้อศอกประมาณ 90° ให้ Epicondyles ซ้อนทับกัน วางฝ่ามือแตะสะโพก และอาจใช้โฟมรองใต้ฟิล์มให้ต้นแขนชิดฟิล์ม หรือ (2) เหยียดแขนไว้ข้างลำตัว หมุนแขนเข้าหาลำตัวให้หลังมือแตะสะโพก แล้วไม่ขยับแขนขณะถ่าย",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงที่กลาง Humerus ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mid-humerus"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 70,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "tipTh": "สไลด์ระบุว่าบางครั้งแพทย์เรียก Humerus ว่า Arm",
    "chapter": "1.2",
    "confusableWith": [
      "humerus-ap",
      "humerus-lateral-cross-table"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-humerus-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-humerus-lateral.webp"
    }
  },
  {
    "id": "humerus-lateral-cross-table",
    "section": "3.6.2",
    "page": 37,
    "region": "humerus",
    "name": "Humerus Lateral Cross-table",
    "positioningTh": "ท่า Lateromedial projection ให้ผู้ป่วยนอนหงายและหงายฝ่ามือ ใช้โฟมหรือวัสดุโปร่งรังสีรองใต้ข้อศอก วางฟิล์มตั้งด้านในต้นแขนระหว่างต้นแขนกับลำตัว และไม่ขยับแขนขณะถ่าย",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงที่กลาง Humerus ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mid-humerus"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 70,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "tipTh": "สไลด์ระบุว่าเป็น Lateromedial projection",
    "chapter": "1.2",
    "confusableWith": [
      "humerus-ap",
      "humerus-lateral"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-humerus-lateral-cross-table.webp",
      "kind": "photo"
    }
  },
  {
    "id": "shoulder-ap-external-rotation",
    "section": "3.7.1",
    "page": 38,
    "region": "shoulder",
    "name": "Shoulder AP External Rotation",
    "positioningTh": "ยืนหรือนอนหงายโดยให้หัวไหล่ชิดฟิล์ม ขอบบนฟิล์มอยู่เหนือหัวไหล่ 2 นิ้ว (5 ซม.) หมุนแขนออกด้านข้างและหงายฝ่ามือให้ Epicondyles ของปลายต้นแขนขนานกับฟิล์มหรือเตียง กลั้นหายใจก่อนถ่าย",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงใต้ Coracoid process 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "one-inch-inferior-coracoid"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 75,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "referencePages": [
      38,
      40
    ],
    "tipTh": "โดยทั่วไปเมื่อสั่ง Shoulder AP ให้ถ่าย External rotation; Greater tubercle อยู่ด้าน lateral",
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-ap-neutral-rotation",
      "shoulder-ap-internal-rotation"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-ap-external-rotation.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-shoulder-ap-external-rotation.webp"
    }
  },
  {
    "id": "shoulder-ap-neutral-rotation",
    "section": "3.7.1",
    "page": 39,
    "region": "shoulder",
    "name": "Shoulder AP Neutral Rotation",
    "positioningTh": "ยืนหรือนอนหงายโดยให้หัวไหล่ชิดฟิล์ม ขอบบนฟิล์มอยู่เหนือหัวไหล่ 2 นิ้ว (5 ซม.) วางแขนข้างลำตัวและแนบฝ่ามือกับสะโพก ให้ Epicondyles ของ Humerus ทำมุมประมาณ 45° กับระนาบฟิล์ม แล้วกลั้นหายใจก่อนถ่าย",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงใต้ Coracoid process 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "one-inch-inferior-coracoid"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 75,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "referencePages": [
      39,
      40
    ],
    "tipTh": "Greater tubercle อยู่เยื้องเข้ามาทางกลาง",
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-ap-external-rotation",
      "shoulder-ap-internal-rotation"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-ap-neutral-rotation.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-shoulder-ap-neutral-rotation.webp"
    }
  },
  {
    "id": "shoulder-ap-internal-rotation",
    "section": "3.7.1",
    "page": 39,
    "region": "shoulder",
    "name": "Shoulder AP Internal Rotation",
    "positioningTh": "ยืนหรือนอนหงายให้หัวไหล่ชิดฟิล์ม ขอบบนฟิล์มอยู่เหนือหัวไหล่ 2 นิ้ว (5 ซม.) หมุนแขนเข้าด้านในและคว่ำมือจน Epicondyles ของปลายต้นแขนตั้งฉากกับฟิล์ม แล้วกลั้นหายใจก่อนถ่าย",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงใต้ Coracoid process 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "one-inch-inferior-coracoid"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 75,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "referencePages": [
      39,
      40
    ],
    "tipTh": "Greater tubercle อยู่ตรงกลาง และ Lesser tubercle อยู่ด้าน medial ซ้อนกับ Glenoid cavity",
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-ap-external-rotation",
      "shoulder-ap-neutral-rotation"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-ap-internal-rotation.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-shoulder-ap-internal-rotation.webp"
    }
  },
  {
    "id": "shoulder-stryker-notch",
    "section": "3.7.2",
    "page": 41,
    "region": "shoulder",
    "name": "Shoulder Stryker Notch View",
    "positioningTh": "ให้ผู้ป่วยนอนหงาย ยกแขนข้างที่ตรวจขึ้น งอข้อศอกและวางมือบนศีรษะ ขอบบนฟิล์มอยู่เหนือหัวไหล่ 2 นิ้ว (5 ซม.) และกลั้นหายใจก่อนถ่าย",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงที่ Coracoid process และเอียงหลอด 10° ไปทางศีรษะ",
      "landmarks": [
        "coracoid-process"
      ],
      "targets": [],
      "angle": {
        "deg": "10",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-ap-axial"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-stryker-notch.webp",
      "kind": "diagram",
      "xray": "/img/xray/upperlim-12-shoulder-stryker-notch.webp"
    }
  },
  {
    "id": "shoulder-ap-axial",
    "section": "3.7.3",
    "page": 42,
    "region": "shoulder",
    "name": "Shoulder AP Axial Projection",
    "positioningTh": "จัดท่าเหมือน Shoulder AP External rotation ให้หัวไหล่ชิดฟิล์ม ขอบบนฟิล์มอยู่เหนือหัวไหล่ 3–4 นิ้ว (7.5–10 ซม.) หมุนแขนออกและหงายฝ่ามือให้ Epicondyle ขนานกับฟิล์มหรือเตียง",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงที่กลาง Coracoid process และเอียงหลอด 30° ไปทางศีรษะ",
      "landmarks": [
        "coracoid-process"
      ],
      "targets": [],
      "angle": {
        "deg": "30",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-stryker-notch"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-ap-axial.webp",
      "kind": "photo",
      "crDiagram": "/img/clean/upperlim-12-shoulder-ap-axial.webp",
      "xray": "/img/xray/upperlim-12-shoulder-ap-axial.webp"
    }
  },
  {
    "id": "shoulder-lateral-transcapular",
    "section": "3.7.4",
    "page": 43,
    "region": "shoulder",
    "name": "Shoulder Lateral Transcapular (Y View)",
    "positioningTh": "ยืนหันหน้าเข้าหาฟิล์มในท่า Anterior oblique ให้ไหล่ข้างเจ็บชิดฟิล์ม วางแขนข้างตรวจพาดด้านหน้าและวางมือบนไหล่ตรงข้าม หรือวางมือด้านหลังสะโพก หมุนลำตัว 45–60° คลำ Medial border ของ Scapula ให้ตั้งฉากกับฟิล์ม และให้ขอบบนฟิล์มอยู่เหนือหัวไหล่ประมาณ 2 นิ้ว",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงกลาง Medial border of scapula ผ่าน Glenohumeral joint ระดับ T4–5 ตั้งฉากกับแผ่นรับแสง",
      "landmarks": [
        "medial-border-scapula",
        "shoulder-joint"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 80,
      "mAs": 10,
      "sidInch": 72,
      "grid": true
    },
    "tipTh": "ชื่ออื่นในสไลด์: Shoulder Oblique, PA Oblique, Transcapular, RAO/LAO, Scapular Y view",
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-lateral-outlet",
      "shoulder-reverse-lateral-transcapular",
      "shoulder-lateral-transthoracic",
      "scapula-lateral"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-lateral-transcapular.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-shoulder-lateral-transcapular.webp"
    }
  },
  {
    "id": "shoulder-lateral-outlet",
    "section": "3.7.5",
    "page": 44,
    "region": "shoulder",
    "name": "Shoulder Lateral Outlet (Neer Method)",
    "positioningTh": "จัดท่าเหมือน Shoulder Lateral: ยืน Anterior oblique ให้ไหล่ข้างเจ็บชิดฟิล์ม วางแขนพาดด้านหน้าหรือวางมือด้านหลังสะโพก หมุนลำตัว 45–60° ให้ Medial border ของ Scapula อยู่ใน true lateral ตั้งฉากกับฟิล์ม และให้ขอบบนฟิล์มอยู่เหนือหัวไหล่ประมาณ 2 นิ้ว",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงกลาง Medial border of scapula ผ่านส่วนบนของ Humeral head เอียงหลอด 10–15° ไปทางเท้า",
      "landmarks": [
        "medial-border-scapula",
        "humeral-head"
      ],
      "targets": [],
      "angle": {
        "deg": "10–15",
        "toward": "feet"
      }
    },
    "exposure": {
      "kVp": 80,
      "mAs": 10,
      "sidInch": 72,
      "grid": true
    },
    "tipTh": "ชื่ออื่นในสไลด์: Supraspinatus outlet / Tangential projection / Neer method",
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-lateral-transcapular",
      "shoulder-reverse-lateral-transcapular",
      "shoulder-lateral-transthoracic",
      "scapula-lateral"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-lateral-outlet.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-shoulder-lateral-outlet.webp"
    }
  },
  {
    "id": "shoulder-reverse-lateral-transcapular",
    "section": "3.7.6",
    "page": 45,
    "region": "shoulder",
    "name": "Shoulder Reverse Lateral Transcapular",
    "positioningTh": "ใช้ในผู้ป่วยอุบัติเหตุที่เคลื่อนไหวได้น้อย ให้นอนหงายและเอียงลำตัวด้านที่จะถ่ายขึ้น 30° กับฟิล์ม งอข้อศอกของไหล่ข้างตรวจมาด้านหน้า อาจใช้หมอนหรือโฟมหนุนหลัง และให้ขอบบนฟิล์มอยู่เหนือหัวไหล่ 2 นิ้ว (5 ซม.) กลั้นหายใจก่อนถ่าย",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงที่กลาง Humeral head ตั้งฉากกับแผ่นรับแสง",
      "landmarks": [
        "humeral-head"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 75,
      "mAs": 3,
      "sidInch": [
        40,
        72
      ],
      "grid": null
    },
    "tipTh": "ชื่อในสไลด์: Reverse transcapular / ถ่าย Transcapular แบบ AP · SID 40 นิ้ว (นอน) หรือ 72 นิ้ว (ยืน)",
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-lateral-transcapular",
      "shoulder-lateral-outlet",
      "shoulder-lateral-transthoracic",
      "scapula-lateral"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-reverse-lateral-transcapular.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-shoulder-reverse-lateral-transcapular.webp"
    }
  },
  {
    "id": "shoulder-lateral-transthoracic",
    "section": "3.7.7",
    "page": 46,
    "region": "shoulder",
    "name": "Shoulder Lateral Transthoracic (Lawrence Method)",
    "positioningTh": "ให้ผู้ป่วยนอนหงายหรือยืนตะแคงลำตัวตรง แขนข้างที่จะถ่ายชิด Bucky stand ยกแขนข้างที่ไกลฟิล์มขึ้นและกดไหล่ข้างชิดฟิล์มลง ฝ่ามือแนบสะโพก จัด Midsagittal plane ขนานกับแผ่นรับภาพและ Midcoronal plane อยู่กลางฟิล์ม",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงกลาง Surgical neck of humerus ตั้งฉากกับแผ่นรับแสง",
      "landmarks": [
        "surgical-neck-humerus"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-lateral-transcapular",
      "shoulder-lateral-outlet",
      "shoulder-reverse-lateral-transcapular",
      "scapula-lateral"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-lateral-transthoracic.webp",
      "kind": "composite",
      "xray": "/img/xray/upperlim-12-shoulder-lateral-transthoracic.webp"
    }
  },
  {
    "id": "shoulder-axillary-superoinferior",
    "section": "3.7.8",
    "page": 47,
    "region": "shoulder",
    "name": "Shoulder Axillary · Superoinferior Axial",
    "positioningTh": "ให้ผู้ป่วยนั่งหรือยืนย่อตัว กางแขนข้างเจ็บออกและงอข้อศอกประมาณ 90° หันศีรษะให้พ้นจากไหล่ข้างเจ็บ วาง Cassette แนวตั้งใต้หัวไหล่และดันเข้าด้านในให้มากที่สุด ให้ผู้ป่วยเอียงตัวเข้าด้านที่เจ็บถ้าทำได้",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงที่หัวไหล่ เอียงหลอด 5–15° ผ่านข้อไหล่ไปทางข้อศอก หรือวางหลอดตั้งฉากกับแผ่นรับภาพ",
      "landmarks": [
        "shoulder-joint"
      ],
      "targets": [],
      "angle": {
        "deg": "5–15",
        "toward": "elbow"
      },
      "angleOptions": [
        {
          "deg": "0",
          "toward": "perpendicular"
        }
      ]
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-axillary-inferosuperior",
      "shoulder-west-point",
      "shoulder-clements-modification"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-axillary-superoinferior.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-shoulder-axillary-superoinferior.webp"
    }
  },
  {
    "id": "shoulder-axillary-inferosuperior",
    "section": "3.7.9",
    "page": 48,
    "region": "shoulder",
    "name": "Shoulder Axillary · Inferosuperior Axial (Lawrence Method)",
    "positioningTh": "ให้ผู้ป่วยนอนหงาย กางแขนข้างเจ็บออกเต็มที่ หนุนใต้ไหล่ให้สูง 5–10 ซม. หันศีรษะให้พ้นจากไหล่ข้างเจ็บ วาง Cassette ตั้งชิดด้านบนหัวไหล่ และวางถุงทรายหรือถังน้ำด้านหลังแผ่นเพื่อกันล้ม",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงกลางรักแร้ เอียงหลอด 15–30° เข้าทางไหล่ (medial angulation); มุมขึ้นกับระดับการกางแขน",
      "landmarks": [
        "axilla"
      ],
      "targets": [],
      "angle": {
        "deg": "15–30",
        "toward": "shoulder"
      }
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-axillary-superoinferior",
      "shoulder-west-point",
      "shoulder-clements-modification"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-axillary-inferosuperior.webp",
      "kind": "photo",
      "crDiagram": "/img/clean/upperlim-12-shoulder-axillary-inferosuperior.webp",
      "xray": "/img/xray/upperlim-12-shoulder-axillary-inferosuperior.webp"
    }
  },
  {
    "id": "shoulder-west-point",
    "section": "3.7.9 · ภาพประกอบ",
    "page": 49,
    "region": "shoulder",
    "name": "Shoulder West Point Method",
    "positioningTh": "หน้า PDF นี้แสดงภาพประกอบ West Point method เท่านั้น ไม่ได้ระบุคำอธิบายการจัดท่า, จุด CR หรือ Exposure จึงไม่เติมข้อมูลที่ไม่มีในสไลด์",
    "cr": null,
    "exposure": null,
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-axillary-superoinferior",
      "shoulder-axillary-inferosuperior",
      "shoulder-clements-modification"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-west-point.webp",
      "kind": "photo"
    }
  },
  {
    "id": "shoulder-clements-modification",
    "section": "3.7.9 · ภาพประกอบ",
    "page": 49,
    "region": "shoulder",
    "name": "Shoulder Clements Modification",
    "positioningTh": "หน้า PDF นี้แสดงภาพประกอบ Clements modification เท่านั้น ไม่ได้ระบุคำอธิบายการจัดท่า, จุด CR หรือ Exposure จึงไม่เติมข้อมูลที่ไม่มีในสไลด์",
    "cr": null,
    "exposure": null,
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-axillary-superoinferior",
      "shoulder-axillary-inferosuperior",
      "shoulder-west-point"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-shoulder-clements-modification.webp",
      "kind": "composite"
    }
  },
  {
    "id": "scapula-ap",
    "section": "3.8.1",
    "page": 50,
    "region": "scapula",
    "name": "Scapula AP",
    "positioningTh": "ยืนหรือนอนหงายให้ด้านหลังหัวไหล่ชิดฟิล์มหรือเตียง เอียงตัวด้านที่ไม่เจ็บเล็กน้อยประมาณ 20° กับเตียง กางและงอแขนข้างตรวจ 90° และหงายฝ่ามือ",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงกึ่งกลางกระดูกสะบัก หรือประมาณ 2 นิ้วใต้ Coracoid process ตั้งฉากกับฟิล์ม",
      "landmarks": [
        "mid-scapula",
        "two-inches-inferior-coracoid"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "chapter": "1.2",
    "confusableWith": [
      "scapula-lateral",
      "scapula-tangential"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-scapula-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-scapula-ap.webp"
    }
  },
  {
    "id": "scapula-lateral",
    "section": "3.8.2",
    "page": 51,
    "region": "scapula",
    "name": "Scapula Lateral",
    "positioningTh": "จัดเหมือน Shoulder Lateral: ยืนด้านหน้าชิดฟิล์มในท่า Anterior oblique ให้ไหล่ข้างเจ็บชิดฟิล์ม วางแขนข้างตรวจไว้ด้านหลังสะโพกหรือพาดมาด้านหน้า หมุนลำตัว 45–60° คลำ Medial border ของ Scapula ให้ true lateral ตั้งฉากกับฟิล์ม และให้ขอบบนฟิล์มอยู่เหนือหัวไหล่ประมาณ 2 นิ้ว",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงกลาง Medial border ระดับ T4–5 ตั้งฉากกับแผ่นรับแสง",
      "landmarks": [
        "medial-border-scapula"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 80,
      "mAs": 10,
      "sidInch": 72,
      "grid": true
    },
    "chapter": "1.2",
    "confusableWith": [
      "shoulder-lateral-transcapular",
      "shoulder-lateral-outlet",
      "shoulder-reverse-lateral-transcapular",
      "shoulder-lateral-transthoracic"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-scapula-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-scapula-lateral.webp"
    }
  },
  {
    "id": "scapula-tangential",
    "section": "3.8.3",
    "page": 52,
    "region": "scapula",
    "name": "Scapula Tangential (Laquerrière–Pierquín Method)",
    "positioningTh": "ยืนหรือนอนหงายให้หัวไหล่ชิดฟิล์ม ขอบบนฟิล์มอยู่พอดีกับหัวไหล่ หมุนแขนออกด้านข้างและหงายฝ่ามือให้ Epicondyle ของปลายต้นแขนขนานกับฟิล์มหรือเตียง",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงที่ Superior angle (บริเวณ posterosuperior ของหัวไหล่) เอียงหลอด 45° ไปทางเท้า",
      "landmarks": [
        "superior-angle-scapula"
      ],
      "targets": [],
      "angle": {
        "deg": "45",
        "toward": "feet"
      }
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "chapter": "1.2",
    "confusableWith": [
      "scapula-ap",
      "scapula-lateral"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-scapula-tangential.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-scapula-tangential.webp"
    }
  },
  {
    "id": "clavicle-ap",
    "section": "3.9.1",
    "page": 53,
    "region": "clavicle",
    "name": "Clavicle AP",
    "positioningTh": "ยืนหรือนอนหงายให้หัวไหล่ข้างเจ็บชิดฟิล์ม วางแขนข้างลำตัว และวางขอบฟิล์มเหนือหัวไหล่ประมาณ 2 นิ้ว",
    "cr": {
      "textTh": "ถ่ายข้างเดียว: ลงกลาง Clavicle ตั้งฉากกับแผ่นรับแสง · ถ่ายทั้งสองข้าง: ลงกึ่งกลางลำตัวระหว่าง Clavicle ทั้งสอง",
      "landmarks": [
        "mid-clavicle",
        "midline-clavicles"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "chapter": "1.2",
    "confusableWith": [
      "clavicle-pa",
      "clavicle-ap-axial"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-clavicle-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-clavicle-ap.webp"
    }
  },
  {
    "id": "clavicle-pa",
    "section": "3.9.2",
    "page": 54,
    "region": "clavicle",
    "name": "Clavicle PA",
    "positioningTh": "ยืนท่า PA ให้หัวไหล่ข้างเจ็บชิดฟิล์ม วางแขนข้างลำตัว และวางขอบฟิล์มเหนือหัวไหล่ประมาณ 2 นิ้ว",
    "cr": {
      "textTh": "ถ่ายข้างเดียว: ลงกลาง Clavicle ตั้งฉากกับแผ่นรับแสง · ถ่ายทั้งสองข้าง: ลง Midline ระหว่าง Clavicle ทั้งสอง",
      "landmarks": [
        "mid-clavicle",
        "midline-clavicles"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "chapter": "1.2",
    "confusableWith": [
      "clavicle-ap",
      "clavicle-ap-axial"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-clavicle-pa.webp",
      "kind": "photo",
      "xray": "/img/xray/upperlim-12-clavicle-pa.webp"
    }
  },
  {
    "id": "clavicle-ap-axial",
    "section": "3.9.3",
    "page": 55,
    "region": "clavicle",
    "name": "Clavicle AP Axial (Lordotic View)",
    "positioningTh": "นอนหงายหรือยืนเอนตัวห่าง Wall stand ประมาณ 1 ฟุต ให้หัวไหล่ข้างเจ็บชิดฟิล์ม วางแขนข้างลำตัว และให้ขอบฟิล์มอยู่เหนือหัวไหล่ประมาณ 4 นิ้ว",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงขอบล่าง Clavicle เอียงหลอด 15° ไปทางศีรษะ; ถ่ายสองข้างให้ CR อยู่กึ่งกลางระหว่างขอบล่าง Clavicle ทั้งสอง",
      "landmarks": [
        "inferior-clavicle",
        "midline-inferior-clavicles"
      ],
      "targets": [],
      "angle": {
        "deg": "15",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "tipTh": "Inferosuperior axial projection / Lordotic view",
    "chapter": "1.2",
    "confusableWith": [
      "clavicle-ap",
      "clavicle-pa"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-clavicle-ap-axial.webp",
      "kind": "diagram",
      "crDiagram": "/img/clean/upperlim-12-clavicle-ap-axial.webp",
      "xray": "/img/xray/upperlim-12-clavicle-ap-axial.webp"
    }
  },
  {
    "id": "ac-joint-ap",
    "section": "3.10.1",
    "page": 56,
    "region": "ac-joint",
    "name": "Acromioclavicular Joint AP (Pearson Method)",
    "positioningTh": "นอนหงายหรือยืนหันหลังชิด Bucky stand ให้แขนทั้งสองข้างวางข้างลำตัว ควรถ่ายให้เห็นทั้งสองข้างในฟิล์มเดียว ขอบฟิล์มอยู่เหนือหัวไหล่ประมาณ 2 นิ้ว; บางกรณีแพทย์อาจให้ถือถุงทรายหรือถังน้ำเพื่อถ่วงน้ำหนัก",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลง Midline ระหว่าง AC joint ทั้งสอง ตั้งฉากกับแผ่นรับภาพ",
      "landmarks": [
        "midline-ac-joints"
      ],
      "targets": []
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "chapter": "1.2",
    "confusableWith": [
      "ac-joint-ap-axial"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-ac-joint-ap.webp",
      "kind": "xray"
    }
  },
  {
    "id": "ac-joint-ap-axial",
    "section": "3.10.2",
    "page": 57,
    "region": "ac-joint",
    "name": "Acromioclavicular Joint AP Axial (Alexander Method)",
    "positioningTh": "นอนหงายหรือยืนหันหลังชิด Bucky stand ให้แขนทั้งสองข้างวางข้างลำตัว ขอบฟิล์มอยู่เหนือหัวไหล่ 3–4 นิ้ว; บางกรณีแพทย์อาจให้ถือถุงทรายหรือถังน้ำเพื่อถ่วงน้ำหนัก",
    "cr": {
      "textTh": "จุดกึ่งกลางแสงลงที่ Acromioclavicular joint ข้างที่ถ่าย เอียงหลอด 15° ไปทางศีรษะ",
      "landmarks": [
        "ac-joint"
      ],
      "targets": [],
      "angle": {
        "deg": "15",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": 80,
      "mAs": 3,
      "sidInch": 40,
      "grid": null
    },
    "chapter": "1.2",
    "confusableWith": [
      "ac-joint-ap"
    ],
    "images": {
      "photo": "/img/photo/upperlim-12-ac-joint-ap-axial.webp",
      "kind": "photo",
      "crDiagram": "/img/clean/upperlim-12-ac-joint-ap-axial.webp",
      "xray": "/img/xray/upperlim-12-ac-joint-ap-axial.webp"
    }
  }
];

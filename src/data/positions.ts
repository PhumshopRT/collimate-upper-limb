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
  },
  {
    "id": "lower-toe-ap-axial",
    "chapter": "lower-1.1",
    "section": "L1.1",
    "page": 8,
    "referencePages": [
      8,
      9,
      6
    ],
    "region": "toe",
    "name": "Toe AP / AP Axial",
    "positioningTh": "เทคนิคที่ 1: ให้ผู้ป่วยนั่งบนเตียงเอกซเรย์ ชันเข่าขึ้น วางนิ้วเท้าข้างที่เจ็บบนแผ่นรับภาพ จัดหลอดเอียงทำมุม 15° ไปทางข้อเท้า · เทคนิคที่ 2: คล้ายเทคนิคที่ 1 แต่วางนิ้วเท้าข้างที่เจ็บบนแผ่นโฟมเอียง 15° แล้วจัดหลอดตั้งฉาก (0°) กับแผ่นรับภาพ",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงผ่านข้อต่อกระดูกนิ้วเท้าและกระดูกฝ่าเท้าที่ 3 (3rd MTP joint) · เอียงหลอด 15° ไปทางข้อเท้า หรือตั้งฉาก 0° เมื่อวางบนโฟมเอียง 15°",
      "landmarks": [
        "mtp3"
      ],
      "targets": [],
      "angle": {
        "deg": "15",
        "toward": "ankle"
      },
      "angleOptions": [
        {
          "deg": "0",
          "toward": "none"
        }
      ]
    },
    "exposure": {
      "kVp": [
        40,
        45
      ],
      "mAs": [
        2,
        4
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "หมายเหตุ: สไลด์หน้า 9 เดิมพิมพ์หัวข้อ PA และขีดแก้เป็น AP · ค่า Exposure จากตารางสรุปหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-toe-ap-oblique",
      "lower-toe-lateral"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-toe-ap-axial.webp",
      "kind": "composite",
      "xray": "/img/xray/lower-1-1-lower-toe-ap-axial.webp"
    }
  },
  {
    "id": "lower-toe-ap-oblique",
    "chapter": "lower-1.1",
    "section": "L1.2",
    "page": 10,
    "referencePages": [
      10,
      6
    ],
    "region": "toe",
    "name": "Toe AP Oblique (Medial Rotation)",
    "positioningTh": "ให้ผู้ป่วยนั่งบนเตียงเอกซเรย์ ชันเข่าขึ้น เอียงขาและฝ่าเท้าไปทางด้านในลำตัว จนกระทั่งฝ่าเท้าทำมุมกับแผ่นรับภาพประมาณ 30–45°",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพตรงข้อต่อระหว่างกระดูกฝ่าเท้าและกระดูกนิ้วเท้าที่ 3",
      "landmarks": [
        "mtp3"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        40,
        45
      ],
      "mAs": [
        2,
        4
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-toe-ap-axial",
      "lower-toe-lateral"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-toe-ap-oblique.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-toe-ap-oblique.webp"
    }
  },
  {
    "id": "lower-toe-lateral",
    "chapter": "lower-1.1",
    "section": "L1.3",
    "page": 11,
    "referencePages": [
      11,
      6
    ],
    "region": "toe",
    "name": "Toe Lateral",
    "positioningTh": "ให้ผู้ป่วยนอนตะแคงข้าง โดยคำนึงถึงนิ้วเท้าที่เจ็บควรอยู่ชิดแผ่นรับภาพมากที่สุด แล้วใช้อุปกรณ์ในการแยกนิ้วออกจากกัน",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพตรงข้อต่อระหว่างกระดูกฝ่าเท้าและกระดูกนิ้วเท้าที่ 1 (1st MTP) หรือข้อต่อส่วนต้นของกระดูกนิ้วเท้าที่ 1 (1st PIP ตามข้อความในสไลด์)",
      "landmarks": [
        "mtp1",
        "pip-toe"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        40,
        45
      ],
      "mAs": [
        2,
        4
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-toe-ap-axial",
      "lower-toe-ap-oblique"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-toe-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-toe-lateral.webp"
    }
  },
  {
    "id": "lower-toe-lateral-great",
    "chapter": "lower-1.1",
    "section": "L1.4",
    "page": 12,
    "region": "toe",
    "name": "Lateral Great Toe (1st)",
    "positioningTh": "สไลด์หน้า 12 แสดงภาพตัวอย่าง Lateral great toe (Mediolateral หรือ lateromedial) ไม่มีข้อความคำอธิบายการจัดท่าเพิ่มเติม (ดูหลักการรวมที่ Toe Lateral หน้า 11)",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-toe-lateral-2nd",
      "lower-toe-lateral-3rd",
      "lower-toe-lateral-4th",
      "lower-toe-lateral-5th"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-toe-lateral-great.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-toe-lateral-great.webp"
    }
  },
  {
    "id": "lower-toe-lateral-2nd",
    "chapter": "lower-1.1",
    "section": "L1.5",
    "page": 13,
    "region": "toe",
    "name": "Lateral Second Toe (2nd)",
    "positioningTh": "สไลด์หน้า 13 แสดงภาพตัวอย่างและภาพเอกซเรย์ Lateral second toe ไม่มีข้อความคำอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-toe-lateral-great",
      "lower-toe-lateral-3rd",
      "lower-toe-lateral-4th",
      "lower-toe-lateral-5th"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-toe-lateral-2nd.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-toe-lateral-2nd.webp"
    }
  },
  {
    "id": "lower-toe-lateral-3rd",
    "chapter": "lower-1.1",
    "section": "L1.6",
    "page": 14,
    "region": "toe",
    "name": "Lateral Third Toe (3rd)",
    "positioningTh": "สไลด์หน้า 14 แสดงภาพตัวอย่างและภาพเอกซเรย์ Lateral third toe ไม่มีข้อความคำอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-toe-lateral-great",
      "lower-toe-lateral-2nd",
      "lower-toe-lateral-4th",
      "lower-toe-lateral-5th"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-toe-lateral-3rd.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-toe-lateral-3rd.webp"
    }
  },
  {
    "id": "lower-toe-lateral-4th",
    "chapter": "lower-1.1",
    "section": "L1.7",
    "page": 15,
    "region": "toe",
    "name": "Lateral Fourth Toe (4th)",
    "positioningTh": "สไลด์หน้า 15 แสดงภาพตัวอย่างและภาพเอกซเรย์ Lateral fourth toe ไม่มีข้อความคำอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-toe-lateral-great",
      "lower-toe-lateral-2nd",
      "lower-toe-lateral-3rd",
      "lower-toe-lateral-5th"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-toe-lateral-4th.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-toe-lateral-4th.webp"
    }
  },
  {
    "id": "lower-toe-lateral-5th",
    "chapter": "lower-1.1",
    "section": "L1.8",
    "page": 16,
    "region": "toe",
    "name": "Lateral Fifth Toe (5th)",
    "positioningTh": "สไลด์หน้า 16 แสดงภาพตัวอย่างและภาพเอกซเรย์ Lateral fifth toe ไม่มีข้อความคำอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-toe-lateral-great",
      "lower-toe-lateral-2nd",
      "lower-toe-lateral-3rd",
      "lower-toe-lateral-4th"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-toe-lateral-5th.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-toe-lateral-5th.webp"
    }
  },
  {
    "id": "lower-foot-ap-axial",
    "chapter": "lower-1.1",
    "section": "L2.1",
    "page": 17,
    "referencePages": [
      17,
      19,
      6
    ],
    "region": "foot",
    "name": "Foot AP / AP Axial",
    "positioningTh": "ให้ผู้ป่วยนั่งบนเตียงเอกซเรย์ ชันเข่าขึ้น วางเท้าข้างที่เจ็บบนแผ่นรับภาพ",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพ (0°) หรือเอียงทำมุม 10° กับแนวดิ่งไปทางข้อเท้า ที่ฐานกระดูกฝ่าเท้าที่ 3",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      },
      "angleOptions": [
        {
          "deg": "10",
          "toward": "ankle"
        }
      ]
    },
    "exposure": {
      "kVp": [
        46,
        50
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "หน้า 19 แสดงภาพประกอบและเอกซเรย์ AP axial foot เอียง 10° (posterior angulation) · หมายเหตุ: สไลด์หน้า 18 พิมพ์หัวข้อว่า AP oblique foot. แต่ภาพเป็นแนว AP/DP · ค่า Exposure จากตารางหน้า 6 (10×12 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-foot-ap-oblique",
      "lower-foot-lateral"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-foot-ap-axial.webp",
      "kind": "composite",
      "xray": "/img/xray/lower-1-1-lower-foot-ap-axial.webp"
    }
  },
  {
    "id": "lower-foot-ap-oblique",
    "chapter": "lower-1.1",
    "section": "L2.2",
    "page": 20,
    "referencePages": [
      20,
      21,
      6
    ],
    "region": "foot",
    "name": "Foot AP Oblique (Medial Rotation)",
    "positioningTh": "ให้ผู้ป่วยนั่งบนเตียงเอกซเรย์ ชันเข่าขึ้น วางเท้าข้างที่เจ็บบนแผ่นรับภาพ เลือกหมุนขาเข้าด้านใน (Medial rotation) จนกระทั่งฝ่าเท้าทำมุม 30° กับแผ่นรับภาพ",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่ฐานกระดูกฝ่าเท้าที่ 3",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        46,
        50
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (10×12 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-foot-ap-axial",
      "lower-foot-lateral"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-foot-ap-oblique.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-foot-ap-oblique.webp"
    }
  },
  {
    "id": "lower-foot-lateral",
    "chapter": "lower-1.1",
    "section": "L2.3",
    "page": 22,
    "referencePages": [
      22,
      27,
      6
    ],
    "region": "foot",
    "name": "Foot Lateral",
    "positioningTh": "ให้ผู้ป่วยนอนตะแคงบนเตียงเอกซเรย์ วางด้านข้างของเท้าข้างที่เจ็บชิดแผ่นรับภาพ เลือกวางด้านใน (Lateromedial) หรือด้านนอก (Mediolateral) ก็ได้ขึ้นอยู่กับพยาธิสภาพ หลังจากนั้นหนุนข้อเข่าและงอฝ่าเท้าให้ตั้งฉากกับขา",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่ฐานกระดูกฝ่าเท้าที่ 3",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        46,
        50
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (10×12 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-foot-ap-axial",
      "lower-foot-ap-oblique"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-foot-lateral.webp",
      "kind": "composite",
      "xray": "/img/xray/lower-1-1-lower-foot-lateral.webp"
    }
  },
  {
    "id": "lower-sesamoid-lewis",
    "chapter": "lower-1.1",
    "section": "L2.4",
    "page": 24,
    "referencePages": [
      23,
      24
    ],
    "region": "foot",
    "name": "Sesamoid Tangential (Lewis Method)",
    "positioningTh": "ให้ผู้ป่วยนอนคว่ำบนเตียงเอกซเรย์ วางฝ่าเท้าข้างที่เจ็บบนแผ่นรับภาพ งอนิ้วเท้าให้ปุ่มกระดูกนิ้วเท้าที่ 1 ตั้งฉากกับแผ่นรับภาพ",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่ปุ่มกระดูกนิ้วเท้าที่ 1",
      "landmarks": [
        "mtp1"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": null,
    "tipTh": "Additional view กระดูกในเอ็นกล้ามเนื้อ (Sesamoid) · 1 ใน 3 เทคนิค Tangential (Lewis, Holly, Causton) · ตารางหน้า 6 ไม่ได้ระบุค่า Exposure แยก",
    "confusableWith": [
      "lower-sesamoid-holly",
      "lower-sesamoid-causton"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-sesamoid-lewis.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-sesamoid-lewis.webp"
    }
  },
  {
    "id": "lower-sesamoid-holly",
    "chapter": "lower-1.1",
    "section": "L2.5",
    "page": 25,
    "referencePages": [
      23,
      25
    ],
    "region": "foot",
    "name": "Sesamoid Tangential (Holly Method)",
    "positioningTh": "ให้ผู้ป่วยนั่งบนเตียงเอกซเรย์ วางส้นเท้าข้างที่เจ็บบนแผ่นรับภาพ จัดฝ่าเท้าทำมุม 75° กับแนวระดับ ใช้แถบผ้าดึงนิ้วเท้าเข้าหาตัว",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่ปุ่มกระดูกนิ้วเท้าที่ 1",
      "landmarks": [
        "mtp1"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": null,
    "tipTh": "Additional view Sesamoid (Tangential) · ตารางหน้า 6 ไม่ได้ระบุค่า Exposure แยก",
    "confusableWith": [
      "lower-sesamoid-lewis",
      "lower-sesamoid-causton"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-sesamoid-holly.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-sesamoid-holly.webp"
    }
  },
  {
    "id": "lower-sesamoid-causton",
    "chapter": "lower-1.1",
    "section": "L2.6",
    "page": 26,
    "referencePages": [
      23,
      26
    ],
    "region": "foot",
    "name": "Sesamoid Tangential (Causton Method)",
    "positioningTh": "ให้ผู้ป่วยนอนตะแคงบนเตียงเอกซเรย์ จัดฝ่าเท้าข้างที่เจ็บให้ด้านในฝ่าเท้าอยู่ชิดแผ่นรับภาพ จัดให้กระดูกนิ้วเท้าที่ 1 ตั้งฉากกับแผ่นรับภาพ",
    "cr": {
      "textTh": "เอียงหลอดทำมุม 40° กับแนวตั้งไปทางข้อเท้า ให้จุดกึ่งกลางแสงลงที่ปุ่มกระดูกนิ้วเท้าที่ 1",
      "landmarks": [
        "mtp1"
      ],
      "targets": [],
      "angle": {
        "deg": "40",
        "toward": "ankle"
      }
    },
    "exposure": null,
    "tipTh": "Additional view Sesamoid (Tangential) · ตารางหน้า 6 ไม่ได้ระบุค่า Exposure แยก",
    "confusableWith": [
      "lower-sesamoid-lewis",
      "lower-sesamoid-holly"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-sesamoid-causton.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-sesamoid-causton.webp"
    }
  },
  {
    "id": "lower-foot-wb-lateral",
    "chapter": "lower-1.1",
    "section": "L2.7",
    "page": 28,
    "referencePages": [
      28,
      29
    ],
    "region": "foot",
    "name": "Weight-Bearing Lateral Foot",
    "positioningTh": "Additional view: สไลด์หน้า 28–29 แสดงภาพยืนถ่าย Weight-bearing lateral foot (หน้า 29 แสดง Longitudinal arch และสเกลวัดเซนติเมตรบนแท่นยืน) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-foot-wb-ap",
      "lower-ankle-wb-ap"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-foot-wb-lateral.webp",
      "kind": "composite",
      "xray": "/img/xray/lower-1-1-lower-foot-wb-lateral.webp"
    }
  },
  {
    "id": "lower-foot-wb-ap",
    "chapter": "lower-1.1",
    "section": "L2.8",
    "page": 30,
    "referencePages": [
      30,
      31
    ],
    "region": "foot",
    "name": "Weight-Bearing AP Both Feet (Standing)",
    "positioningTh": "Additional view: สไลด์หน้า 30–31 แสดงภาพยืนถ่าย Weight-bearing AP ทั้งสองเท้าพร้อมกัน (ในภาพ B แสดงแนวลูกศรเอียง 10°) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-foot-wb-lateral",
      "lower-ankle-wb-ap"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-foot-wb-ap.webp",
      "kind": "composite",
      "xray": "/img/xray/lower-1-1-lower-foot-wb-ap.webp"
    }
  },
  {
    "id": "lower-calcaneus-axial-plantodorsal",
    "chapter": "lower-1.1",
    "section": "L3.1",
    "page": 32,
    "referencePages": [
      32,
      34,
      6
    ],
    "region": "calcaneus",
    "name": "Calcaneus Axial (Plantodorsal)",
    "positioningTh": "ให้ผู้ป่วยนอนหงาย วางส้นเท้าข้างที่เจ็บบนแผ่นรับภาพ ดึงปลายเท้าเข้าหาตัวโดยใช้ผ้า จนกระทั่งระนาบฝ่าเท้าตั้งฉากกับแผ่นรับภาพ",
    "cr": {
      "textTh": "เอียงหลอดทำมุม 40° กับแนวดิ่งไปทางศีรษะ ให้จุดกึ่งกลางแสงผ่านฐานกระดูกฝ่าเท้าที่ 3",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "40",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": [
        50,
        55
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-calcaneus-axial-dorsoplantar",
      "lower-calcaneus-lateral"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-calcaneus-axial-plantodorsal.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-calcaneus-axial-plantodorsal.webp"
    }
  },
  {
    "id": "lower-calcaneus-axial-dorsoplantar",
    "chapter": "lower-1.1",
    "section": "L3.2",
    "page": 33,
    "referencePages": [
      33,
      6
    ],
    "region": "calcaneus",
    "name": "Calcaneus Axial (Dorsoplantar)",
    "positioningTh": "ให้ผู้ป่วยนอนคว่ำ วางข้อเท้าข้างที่เจ็บบนถุงทราย งอข้อเท้าเข้าหาลำตัว (Dorsiflexion) ฝ่าเท้าวางตามยาวบนแผ่นรับภาพที่ตั้งฉากกับเตียง",
    "cr": {
      "textTh": "เอียงหลอดทำมุม 40° กับแนวดิ่งไปทางเท้า ให้จุดกึ่งกลางแสงลงที่ด้านหลังของข้อเท้า",
      "landmarks": [
        "posterior-ankle"
      ],
      "targets": [],
      "angle": {
        "deg": "40",
        "toward": "feet"
      }
    },
    "exposure": {
      "kVp": [
        50,
        55
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-calcaneus-axial-plantodorsal",
      "lower-calcaneus-lateral"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-calcaneus-axial-dorsoplantar.webp",
      "kind": "photo"
    }
  },
  {
    "id": "lower-calcaneus-lateral",
    "chapter": "lower-1.1",
    "section": "L3.3",
    "page": 35,
    "referencePages": [
      35,
      36,
      6
    ],
    "region": "calcaneus",
    "name": "Calcaneus Lateral",
    "positioningTh": "ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียงเอกซเรย์ วางด้านข้างส้นเท้าด้านนอกข้างที่เจ็บบนแผ่นรับภาพ",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่ 1 นิ้วใต้ตาตุ่มด้านในไปทางฝ่าเท้า",
      "landmarks": [
        "one-inch-inferior-medial-malleolus"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        50,
        55
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "หมายเหตุ: สไลด์หน้า 36 พิมพ์หัวข้อว่า Lateral ankle, lateromedial. แต่ภาพรังสีและลำดับสไลด์เป็น Calcaneus Lateral · ค่า Exposure จากตารางหน้า 6 (8×10 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-calcaneus-axial-plantodorsal",
      "lower-calcaneus-axial-dorsoplantar"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-calcaneus-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-calcaneus-lateral.webp"
    }
  },
  {
    "id": "lower-ankle-ap",
    "chapter": "lower-1.1",
    "section": "L4.1",
    "page": 37,
    "referencePages": [
      37,
      7
    ],
    "region": "ankle",
    "name": "Ankle AP",
    "positioningTh": "ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียงเอกซเรย์ วางข้อเท้าข้างที่เจ็บบนแผ่นรับภาพ โดยจัดให้แนวตาตุ่มทั้งสองขนานกับแผ่นรับภาพ",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพระหว่างตาตุ่มทั้งสอง",
      "landmarks": [
        "midway-malleoli"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        50,
        55
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 7 (8×10 นิ้ว แบ่ง 2 ภาพ หรือ 7×17 นิ้ว แบ่ง 3 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-ankle-lateral",
      "lower-ankle-ap-oblique-45",
      "lower-ankle-mortise"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-ankle-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-ankle-ap.webp"
    }
  },
  {
    "id": "lower-ankle-lateral",
    "chapter": "lower-1.1",
    "section": "L4.2",
    "page": 38,
    "referencePages": [
      38,
      7
    ],
    "region": "ankle",
    "name": "Ankle Lateral",
    "positioningTh": "ให้ผู้ป่วยนอนตะแคงบนเตียงเอกซเรย์ วางข้อเท้าข้างที่เจ็บบนแผ่นรับภาพ โดยส่วนใหญ่จะเลือกตาตุ่มด้านนอกอยู่ชิดแผ่นรับภาพ เพราะจะทำให้ผู้ป่วยรู้สึกสบายกว่า",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพผ่านตาตุ่มทั้งสอง",
      "landmarks": [
        "through-malleoli"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        50,
        55
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 7 (ไม่ระบุ SID)",
    "confusableWith": [
      "lower-ankle-ap",
      "lower-ankle-ap-oblique-45",
      "lower-ankle-mortise"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-ankle-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-ankle-lateral.webp"
    }
  },
  {
    "id": "lower-ankle-ap-oblique-45",
    "chapter": "lower-1.1",
    "section": "L4.3",
    "page": 39,
    "referencePages": [
      39,
      41,
      42,
      7
    ],
    "region": "ankle",
    "name": "Ankle AP Oblique (45° Medial Rotation)",
    "positioningTh": "เทคนิคที่ 1 ประเมินพยาธิสภาพบริเวณข้อต่อระหว่างกระดูกแข้งและกระดูกน่อง (Tibiofibular joint) · ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียงเอกซเรย์ วางข้อเท้าข้างที่เจ็บบนแผ่นรับภาพ หมุนขาเข้าด้านในลำตัว 45°",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพระหว่างตาตุ่มทั้งสอง",
      "landmarks": [
        "midway-malleoli"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        50,
        55
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ใช้ประเมิน Tibiofibular joint (เทียบมุมหมุนกับ Mortise 15–20° ในหน้า 42) · ค่า Exposure จากตารางหน้า 7 (ไม่ระบุ SID)",
    "confusableWith": [
      "lower-ankle-ap",
      "lower-ankle-lateral",
      "lower-ankle-mortise"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-ankle-ap-oblique-45.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-ankle-ap-oblique-45.webp"
    }
  },
  {
    "id": "lower-ankle-mortise",
    "chapter": "lower-1.1",
    "section": "L4.4",
    "page": 40,
    "referencePages": [
      40,
      41,
      42,
      7
    ],
    "region": "ankle",
    "name": "Ankle AP Oblique · Mortise (15–20°)",
    "positioningTh": "เทคนิคที่ 2 ประเมินพยาธิสภาพของข้อเท้า (Mortise, เสนอโดย Frank ปี 1991) · จัดท่าคล้ายเทคนิคที่ 1 แต่ให้ผู้ป่วยหมุนขาเข้าด้านในเพียง 15–20°",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพระหว่างตาตุ่มทั้งสอง",
      "landmarks": [
        "midway-malleoli"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        50,
        55
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "เสนอโดย Frank (1991) เพื่อเปิด Ankle mortise joint · ค่า Exposure จากตารางหน้า 7 (ไม่ระบุ SID)",
    "confusableWith": [
      "lower-ankle-ap",
      "lower-ankle-lateral",
      "lower-ankle-ap-oblique-45"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-ankle-mortise.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-ankle-mortise.webp"
    }
  },
  {
    "id": "lower-ankle-wb-ap",
    "chapter": "lower-1.1",
    "section": "L4.5",
    "page": 43,
    "region": "ankle",
    "name": "AP Weight-Bearing Ankles",
    "positioningTh": "Additional view: สไลด์หน้า 43 แสดงภาพยืนถ่าย AP weight-bearing ankles ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-foot-wb-lateral",
      "lower-foot-wb-ap"
    ],
    "images": {
      "photo": "/img/photo/lower-1-1-lower-ankle-wb-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-1-lower-ankle-wb-ap.webp"
    }
  },
  {
    "id": "lower-leg-ap",
    "chapter": "lower-1.2",
    "section": "L5.1",
    "page": 44,
    "referencePages": [
      44,
      45,
      7
    ],
    "region": "lower-leg",
    "name": "Lower Leg (Tibia & Fibula) AP",
    "positioningTh": "ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียงเอกซเรย์ เหยียดขาข้างที่เจ็บแล้ววางบนแผ่นรับภาพ ควรจัดแผ่นรับภาพให้คลุมตั้งแต่หัวเข่าถึงข้อเท้า (อาจเอียงแผ่นรับภาพแนวทแยงหากขายาว)",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่บริเวณกึ่งกลางปลายขา",
      "landmarks": [
        "mid-lower-leg"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        56,
        60
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 7 (14×17 นิ้ว 1 ภาพ/แบ่ง 2 ภาพ หรือ 7×17 นิ้ว 1 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-leg-lateral",
      "lower-femur-ap",
      "lower-femur-lateral"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-leg-ap.webp",
      "kind": "composite",
      "xray": "/img/xray/lower-1-2-lower-leg-ap.webp"
    }
  },
  {
    "id": "lower-leg-lateral",
    "chapter": "lower-1.2",
    "section": "L5.2",
    "page": 46,
    "referencePages": [
      46,
      47,
      7
    ],
    "region": "lower-leg",
    "name": "Lower Leg (Tibia & Fibula) Lateral",
    "positioningTh": "ให้ผู้ป่วยนอนตะแคงบนเตียงเอกซเรย์ เหยียดขาข้างที่เจ็บวางบนแผ่นรับภาพ ควรจัดแผ่นรับภาพให้คลุมตั้งแต่หัวเข่าถึงข้อเท้า",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่บริเวณกึ่งกลางขา",
      "landmarks": [
        "mid-lower-leg"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        56,
        60
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 7 (ไม่ระบุ SID)",
    "confusableWith": [
      "lower-leg-ap",
      "lower-femur-ap",
      "lower-femur-lateral"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-leg-lateral.webp",
      "kind": "composite",
      "xray": "/img/xray/lower-1-2-lower-leg-lateral.webp"
    }
  },
  {
    "id": "lower-knee-ap",
    "chapter": "lower-1.2",
    "section": "L6.1",
    "page": 48,
    "referencePages": [
      48,
      6
    ],
    "region": "knee",
    "name": "Knee AP",
    "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียงเอกซเรย์ วางหัวเข่าข้างที่เจ็บบนแผ่นรับภาพ จัดให้แนวปุ่มขนาดเล็กของกระดูกต้นขา (Femoral epicondyles) ขนานกับแผ่นรับภาพ",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ 0.5 นิ้วใต้ยอดกระดูกสะบ้า (Patella apex) (ในภาพระบุ 0°)",
      "landmarks": [
        "half-inch-below-patella-apex"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        61,
        65
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (11×14 นิ้ว หรือ 12×15 นิ้ว แบ่ง 2 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-knee-lateral",
      "lower-knee-wb-ap"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-knee-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-2-lower-knee-ap.webp"
    }
  },
  {
    "id": "lower-knee-lateral",
    "chapter": "lower-1.2",
    "section": "L6.2",
    "page": 49,
    "referencePages": [
      49,
      6
    ],
    "region": "knee",
    "name": "Knee Lateral",
    "positioningTh": "ให้ผู้ป่วยนอนตะแคงตามข้างที่เจ็บบนเตียงเอกซเรย์ วางหัวเข่าบนแผ่นรับภาพ งอหัวเข่าให้แนวปลายขาทำมุมกับแนวกระดูกต้นขาประมาณ 20–30°",
    "cr": {
      "textTh": "เอียงหลอดทำมุม 5–7° ไปทางศีรษะ ให้จุดกึ่งกลางแสงลงที่ตำแหน่งใต้ปุ่มกระดูกต้นขาด้านใน (Medial epicondyle) ประมาณ 1 นิ้ว",
      "landmarks": [
        "one-inch-below-medial-epicondyle"
      ],
      "targets": [],
      "angle": {
        "deg": "5–7",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": [
        61,
        65
      ],
      "mAs": [
        5,
        8
      ],
      "sidInch": null,
      "grid": false
    },
    "tipTh": "ค่า Exposure จากตารางสรุปหน้า 6 (ไม่ระบุ SID)",
    "confusableWith": [
      "lower-knee-ap",
      "lower-knee-wb-ap"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-knee-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-2-lower-knee-lateral.webp"
    }
  },
  {
    "id": "lower-knee-holmblad",
    "chapter": "lower-1.2",
    "section": "L6.3",
    "page": 50,
    "referencePages": [
      50,
      51
    ],
    "region": "knee",
    "name": "Intercondylar Fossa PA Axial (Holmblad)",
    "positioningTh": "Additional view (เสนอโดย Holmblad): ผู้ป่วยจะต้องงอเข่าให้แนวกระดูกต้นขาทำมุม 70° กับแผ่นรับภาพ (หน้า 50 ท่ายืนงอเข่า, หน้า 51 ท่าคุกเข่าบนเตียง)",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่แอ่งข้อเข่า (Intercondylar fossa)",
      "landmarks": [
        "intercondylar-fossa"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": null,
    "tipTh": "Additional view แอ่งข้อเข่า (Intercondylar fossa) · ตารางหน้า 6 ไม่ได้ระบุค่า Exposure แยก",
    "confusableWith": [
      "lower-knee-beclere"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-knee-holmblad.webp",
      "kind": "composite",
      "xray": "/img/xray/lower-1-2-lower-knee-holmblad.webp"
    }
  },
  {
    "id": "lower-knee-beclere",
    "chapter": "lower-1.2",
    "section": "L6.4",
    "page": 52,
    "region": "knee",
    "name": "Intercondylar Fossa AP Axial (Beclere)",
    "positioningTh": "เทคนิคเสนอโดย Beclere: ให้ผู้ป่วยนอนหงายบนเตียงเอกซเรย์ ชันเข่าขึ้นจนกระทั่งแนวกระดูกต้นขากับแนวกระดูกปลายขาทำมุม 60° วางแผ่นรับภาพไว้ใต้หัวเข่า",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแนวกระดูกปลายขาที่ 0.5 นิ้วใต้ยอดกระดูกสะบ้า",
      "landmarks": [
        "half-inch-below-patella-apex"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "perpendicular-lower-leg"
      }
    },
    "exposure": null,
    "tipTh": "Additional view แอ่งข้อเข่า (Intercondylar fossa) · ตารางหน้า 6 ไม่ได้ระบุค่า Exposure แยก",
    "confusableWith": [
      "lower-knee-holmblad"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-knee-beclere.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-2-lower-knee-beclere.webp"
    }
  },
  {
    "id": "lower-knee-wb-ap",
    "chapter": "lower-1.2",
    "section": "L6.5",
    "page": 53,
    "referencePages": [
      53,
      54
    ],
    "region": "knee",
    "name": "AP Bilateral Weight-Bearing Knees",
    "positioningTh": "Additional view: สไลด์หน้า 53–54 แสดงภาพยืนถ่าย AP bilateral weight-bearing knees (หน้า 54 B แสดงเข่าขวาที่ทำ total knee arthroplasty) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-knee-ap",
      "lower-knee-lateral"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-knee-wb-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-2-lower-knee-wb-ap.webp"
    }
  },
  {
    "id": "lower-patella-lateral",
    "chapter": "lower-1.2",
    "section": "L7.1",
    "page": 55,
    "region": "patella",
    "name": "Lateral Patella (Mediolateral)",
    "positioningTh": "สไลด์หน้า 55 แสดงภาพ Lateral patella, mediolateral และภาพเอกซเรย์ ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-patella-hughston",
      "lower-patella-merchant",
      "lower-patella-settegast"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-patella-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-2-lower-patella-lateral.webp"
    }
  },
  {
    "id": "lower-patella-hughston",
    "chapter": "lower-1.2",
    "section": "L7.2",
    "page": 56,
    "region": "patella",
    "name": "Tangential Patella (Hughston Method)",
    "positioningTh": "สไลด์หน้า 56 แสดงภาพ Tangential patella and patellofemoral joint: Hughston method (ภาพระบุมุม 45°) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-patella-lateral",
      "lower-patella-merchant",
      "lower-patella-settegast"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-patella-hughston.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-2-lower-patella-hughston.webp"
    }
  },
  {
    "id": "lower-patella-merchant",
    "chapter": "lower-1.2",
    "section": "L7.3",
    "page": 57,
    "referencePages": [
      57,
      58
    ],
    "region": "patella",
    "name": "Tangential Patella (Merchant Method)",
    "positioningTh": "สไลด์หน้า 57–58 แสดงภาพ Tangential patella and patellofemoral joint: Merchant method (ใช้อุปกรณ์ Axial Viewer, ภาพระบุมุมงอเข่า 40°) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-patella-lateral",
      "lower-patella-hughston",
      "lower-patella-settegast"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-patella-merchant.webp",
      "kind": "composite",
      "xray": "/img/xray/lower-1-2-lower-patella-merchant.webp"
    }
  },
  {
    "id": "lower-patella-settegast",
    "chapter": "lower-1.2",
    "section": "L7.4",
    "page": 59,
    "referencePages": [
      59,
      60
    ],
    "region": "patella",
    "name": "Tangential Patella (Settegast Method)",
    "positioningTh": "สไลด์หน้า 59–60 แสดงภาพ Tangential patella and patellofemoral joint: Settegast method (หน้า 60 B แสดง Fracture) ไม่มีข้อความอธิบายการจัดท่า CR หรือ Exposure ในสไลด์",
    "cr": null,
    "exposure": null,
    "confusableWith": [
      "lower-patella-lateral",
      "lower-patella-hughston",
      "lower-patella-merchant"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-patella-settegast.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-2-lower-patella-settegast.webp"
    }
  },
  {
    "id": "lower-femur-ap",
    "chapter": "lower-1.2",
    "section": "L8.1",
    "page": 61,
    "referencePages": [
      61,
      62,
      7
    ],
    "region": "femur",
    "name": "Femur AP",
    "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียงเอกซเรย์ วางต้นขาข้างที่เจ็บบนแผ่นรับภาพ ควรจัดให้ครอบคลุมทั้งหัวเข่าและสะโพก หมุนขาเข้าด้านในลำตัวประมาณ 15–20°",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่กึ่งกลางกระดูกต้นขา",
      "landmarks": [
        "mid-femur"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        66,
        70
      ],
      "mAs": [
        16,
        20
      ],
      "sidInch": null,
      "grid": null,
      "gridNoteTh": "ใช้กริดในกรณีต้นขาใหญ่"
    },
    "tipTh": "ตารางหน้า 7 ระบุ 'ใช้กริดในกรณีต้นขาใหญ่' (14×17 นิ้ว 1 ภาพ/แบ่ง 2 ภาพ หรือ 7×17 นิ้ว 1 ภาพ, ไม่ระบุ SID)",
    "confusableWith": [
      "lower-leg-ap",
      "lower-leg-lateral",
      "lower-femur-lateral"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-femur-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-2-lower-femur-ap.webp"
    }
  },
  {
    "id": "lower-femur-lateral",
    "chapter": "lower-1.2",
    "section": "L8.2",
    "page": 63,
    "referencePages": [
      63,
      64,
      65,
      7
    ],
    "region": "femur",
    "name": "Femur Lateral",
    "positioningTh": "ให้ผู้ป่วยนอนตะแคงบนเตียงเอกซเรย์ วางต้นขาข้างที่เจ็บบนแผ่นรับภาพ งอหัวเข่าให้แนวปลายขาทำมุมกับแนวกระดูกต้นขาประมาณ 45° ถ้าเป็นไปได้ควรจัดให้ครอบคลุมทั้งข้อเข่ากับข้อสะโพก",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงตั้งฉากกับแผ่นรับภาพที่กึ่งกลางกระดูกต้นขา",
      "landmarks": [
        "mid-femur"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": [
        66,
        70
      ],
      "mAs": [
        16,
        20
      ],
      "sidInch": null,
      "grid": null,
      "gridNoteTh": "ใช้กริดในกรณีต้นขาใหญ่"
    },
    "tipTh": "ตารางหน้า 7 ระบุ 'ใช้กริดในกรณีต้นขาใหญ่' (ไม่ระบุ SID) · หน้า 64 แสดงตัวอย่างการจัดท่าแยก Lateral distal/proximal femur",
    "confusableWith": [
      "lower-leg-ap",
      "lower-leg-lateral",
      "lower-femur-ap"
    ],
    "images": {
      "photo": "/img/photo/lower-1-2-lower-femur-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/lower-1-2-lower-femur-lateral.webp"
    }
  },
  {
    "id": "jartee-toe-ap",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.1.1",
    "page": 23,
    "referencePages": [
      23,
      24
    ],
    "region": "toe",
    "name": "Toe AP (1st–5th & Big Toe)",
    "positioningTh": "ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้น วางนิ้วเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Metatarsophalangeal joint (ข้อต่อระหว่าง Metatarsal bone ต่อกับ Proximal phalange) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mtp"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 40,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "PDF หน้า 23–24 (เอกสารหน้า 22–23) แสดงทั้ง 1st–5th Toe AP และ Big Toe AP",
    "confusableWith": [
      "jartee-toe-ap-axial",
      "jartee-toe-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-toe-ap.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-1-jartee-toe-ap.webp"
    }
  },
  {
    "id": "jartee-toe-ap-axial",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.1.2",
    "page": 25,
    "region": "toe",
    "name": "Toe AP Axial (15°)",
    "positioningTh": "ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้น วางนิ้วเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์ (ท่านี้จะเห็น Proximal & Distal interphalangeal joint และ MTP joint ได้ชัดเจน)",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Metatarsophalangeal joint (ข้อต่อระหว่าง Metatarsal bone ต่อกับ Proximal phalange) โดยเอียงหลอดเอกซเรย์ทำมุม 15° ไปทางข้อเท้า",
      "landmarks": [
        "mtp"
      ],
      "targets": [],
      "angle": {
        "deg": "15",
        "toward": "ankle"
      }
    },
    "exposure": {
      "kVp": 40,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-toe-ap",
      "jartee-toe-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-toe-ap-axial.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-1-jartee-toe-ap-axial.webp"
    }
  },
  {
    "id": "jartee-toe-oblique",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.1.3",
    "page": 26,
    "region": "toe",
    "name": "Toe Oblique (Medial 30–45°)",
    "positioningTh": "ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้น วางนิ้วเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ จากนั้นเอียงเท้าและฝ่าเท้าเข้าหาลำตัวจนเท้าเอียงทำมุม 30–45° ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Metatarsophalangeal joint (ข้อต่อระหว่าง Metatarsal bone ต่อกับ Proximal phalange) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mtp"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 42,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-toe-ap",
      "jartee-toe-ap-axial"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-toe-oblique.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-1-jartee-toe-oblique.webp"
    }
  },
  {
    "id": "jartee-toe-big-2nd-lateral",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.1.4",
    "page": 27,
    "region": "toe",
    "name": "Big Toe – Second Toe Lateral",
    "positioningTh": "ถ่ายแบบ Lateromedial projection ให้ผู้ป่วยนั่งหรือนอนตะแคงข้าง จากนั้นตะแคงฝ่าเท้าด้านในชิดแผ่นรับภาพ เหยียดนิ้วที่ต้องการดู ใช้อุปกรณ์โปร่งรังสีแยกนิ้ว (เช่น เทป ผ้าก๊อซ ไม้ไอศกรีม ไม้กดลิ้น ไม้บรรทัดพลาสติก เชือก) เพื่อป้องกันการซ้อนทับ ให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Interphalangeal joint ของ Big toe หรือ Proximal interphalangeal joint ของ Second toe ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "ip-big-pip-2nd"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 42,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-toe-3rd-5th-lateral"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-toe-big-2nd-lateral.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-1-jartee-toe-big-2nd-lateral.webp"
    }
  },
  {
    "id": "jartee-toe-3rd-5th-lateral",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.1.5",
    "page": 28,
    "region": "toe",
    "name": "3rd–5th Toe Lateral",
    "positioningTh": "ถ่ายแบบ Mediolateral projection ให้ผู้ป่วยนั่งหรือนอนตะแคงข้างที่เจ็บ จากนั้นตะแคงฝ่าเท้าด้านนอกชิดแผ่นรับภาพ เหยียดนิ้วที่ต้องการดู ใช้อุปกรณ์แยกนิ้วเพื่อป้องกันการซ้อนทับ ให้แนวแกนกลางของนิ้วขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Proximal interphalangeal joint ของนิ้วที่ 3–5 ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "pip-3-5-toe"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 42,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-toe-big-2nd-lateral"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-toe-3rd-5th-lateral.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-1-jartee-toe-3rd-5th-lateral.webp"
    }
  },
  {
    "id": "jartee-sesamoid-lewis",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.2.1",
    "page": 29,
    "referencePages": [
      29,
      30
    ],
    "region": "foot",
    "name": "Sesamoid Tangential (Lewis Method)",
    "positioningTh": "ให้ผู้ป่วยนอนคว่ำบนเตียง กระดกข้อเท้าลงเล็กน้อย ส่วนนิ้วหัวแม่เท้ากระดกขึ้นให้แนบชิดแผ่นรับภาพ",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ First metatarsophalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mtp1"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 42,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "สไลด์หน้า 29–30 สอน Sesamoid bone tangential projection คู่กันทั้ง Lewis และ Holly method",
    "confusableWith": [
      "jartee-sesamoid-holly",
      "jartee-sesamoid-lateral"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-sesamoid-lewis.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-1-jartee-sesamoid-lewis.webp",
      "xray": "/img/xray/jartee-lower-1-1-jartee-sesamoid-lewis.webp"
    }
  },
  {
    "id": "jartee-sesamoid-holly",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.2.1",
    "page": 30,
    "referencePages": [
      29,
      30
    ],
    "region": "foot",
    "name": "Sesamoid Tangential (Holly Method)",
    "positioningTh": "ให้ผู้ป่วยนั่งหรือนอนหงายบนเตียง เหยียดขาตรง กระดกข้อเท้าลง ส่วนนิ้วหัวแม่เท้ากระดกขึ้น อาจใช้เชือกหรือผ้าคล้องนิ้วเท้าทั้งห้าแล้วดึงเพื่อแยกนิ้วเท้าออกไม่ให้บัง Sesamoid bone ให้ส่วนหลังของกระดูกส้นเท้าแนบชิดแผ่นรับภาพ ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ First metatarsophalangeal joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mtp1"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 42,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-sesamoid-lewis",
      "jartee-sesamoid-lateral"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-sesamoid-holly.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-1-jartee-sesamoid-holly.webp",
      "xray": "/img/xray/jartee-lower-1-1-jartee-sesamoid-holly.webp"
    }
  },
  {
    "id": "jartee-sesamoid-lateral",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.2.2",
    "page": 31,
    "region": "foot",
    "name": "Sesamoid Bone Lateral (Causton Method)",
    "positioningTh": "ถ่ายแบบ Lateromedial tangential projection (Causton method) ให้ผู้ป่วยนั่งหรือนอนตะแคงข้าง จากนั้นตะแคงฝ่าเท้าด้านในให้ชิดแผ่นรับภาพ กระดกนิ้วหัวแม่เท้าขึ้นเล็กน้อย ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ First metatarsophalangeal joint หรือบริเวณจุดนูนที่สุดที่คลำได้ใต้ฝ่าเท้า โดยเอียงหลอดเอกซเรย์ทำมุม 40° ไปทางส้นเท้า",
      "landmarks": [
        "mtp1"
      ],
      "targets": [],
      "angle": {
        "deg": "40",
        "toward": "heel"
      }
    },
    "exposure": {
      "kVp": 42,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-sesamoid-lewis",
      "jartee-sesamoid-holly"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-sesamoid-lateral.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-1-jartee-sesamoid-lateral.webp",
      "xray": "/img/xray/jartee-lower-1-1-jartee-sesamoid-lateral.webp"
    }
  },
  {
    "id": "jartee-foot-ap",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.3.1",
    "page": 32,
    "region": "foot",
    "name": "Foot AP",
    "positioningTh": "ถ่ายแบบ Dorsoplantar projection ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้นวางเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 42,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-foot-ap-axial",
      "jartee-foot-ap-standing"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-foot-ap.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-1-jartee-foot-ap.webp"
    }
  },
  {
    "id": "jartee-foot-ap-axial",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.3.2",
    "page": 33,
    "region": "foot",
    "name": "Foot AP Axial (10°)",
    "positioningTh": "ถ่ายแบบ Dorsoplantar projection ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้นวางเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์ (ท่านี้จะเห็นข้อต่อในเท้าได้ชัดเจนขึ้น)",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone โดยเอียงหลอดเอกซเรย์ทำมุม 10° ไปทางข้อเท้า",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "10",
        "toward": "ankle"
      }
    },
    "exposure": {
      "kVp": 42,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "ภาพที่ได้เห็นกระดูกนิ้วเท้า ฝ่าเท้า ข้อเท้า ส่วนปลายของ Tibia และ Fibula รวมถึงข้อต่อบริเวณเท้าและ Soft tissue",
    "confusableWith": [
      "jartee-foot-ap",
      "jartee-foot-ap-standing"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-foot-ap-axial.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-1-jartee-foot-ap-axial.webp"
    }
  },
  {
    "id": "jartee-foot-ap-standing",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.3.3",
    "page": 34,
    "region": "foot",
    "name": "Foot AP Standing (Weight Bearing)",
    "positioningTh": "เป็นการยืนลงน้ำหนักที่เท้า มักถ่ายในผู้ป่วย Flat Foot · ถ่ายแบบ Dorsoplantar projection ให้ผู้ป่วยยืนขึ้นวางเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone โดยเอียงหลอดเอกซเรย์ทำมุม 15° ไปทางส้นเท้า",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "15",
        "toward": "heel"
      }
    },
    "exposure": {
      "kVp": 42,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-foot-ap",
      "jartee-foot-ap-axial"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-foot-ap-standing.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-1-jartee-foot-ap-standing.webp"
    }
  },
  {
    "id": "jartee-foot-medial-oblique",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.3.4",
    "page": 35,
    "referencePages": [
      35,
      36
    ],
    "region": "foot",
    "name": "Foot Medial Oblique (30–45°)",
    "positioningTh": "โดยทั่วไปถ้าแพทย์สั่ง Foot Oblique ให้ถ่ายท่า Medial oblique · ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าข้างที่เจ็บขึ้น วางเท้าในท่าตรงลงบนฟิล์มเอกซเรย์ หมุนเท้าเข้าด้านในจนเท้าทำมุม 30–45° กับฟิล์ม ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรง ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 44,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-foot-lateral-oblique",
      "jartee-foot-lateral",
      "jartee-foot-lateral-standing"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-foot-medial-oblique.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-1-jartee-foot-medial-oblique.webp"
    }
  },
  {
    "id": "jartee-foot-lateral-oblique",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.3.4",
    "page": 35,
    "referencePages": [
      35,
      36
    ],
    "region": "foot",
    "name": "Foot Lateral Oblique (30–45°)",
    "positioningTh": "ให้ผู้ป่วยนอนหรือนั่ง ชันเข่าขึ้นวางเท้าข้างที่เจ็บลงในท่าตรงบนฟิล์มเอกซเรย์ หมุนเท้าเข้าด้านนอกจนกระทั่งฝ่าเท้าทำมุม 30–45° กับฟิล์ม ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรง ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 44,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-foot-medial-oblique",
      "jartee-foot-lateral",
      "jartee-foot-lateral-standing"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-foot-lateral-oblique.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-1-jartee-foot-lateral-oblique.webp"
    }
  },
  {
    "id": "jartee-foot-lateral",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.3.5",
    "page": 37,
    "region": "foot",
    "name": "Foot Lateral (Mediolateral & Lateromedial)",
    "positioningTh": "โดยทั่วไปถ้าแพทย์สั่ง Foot Lateral ให้ถ่ายท่า Mediolateral (นอนตะแคง วางด้านนอกของเท้าชิดฟิล์มจนทำมุมตั้งฉาก) ส่วน Lateromedial นอนตะแคงให้ด้านในชิดฟิล์ม เหยียดนิ้วเท้าทุกนิ้วตรง แนวแกนกลางฝ่าเท้าขนานแนวยาวฟิล์ม · เห็นกระดูกข้อเท้า ฝ่าเท้า และนิ้วเท้าซ้อนกัน ใช้ดู fracture, dislocation, soft tissue effusion, osteomyelitis และ foreign bodies",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 46,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-foot-medial-oblique",
      "jartee-foot-lateral-oblique",
      "jartee-foot-lateral-standing"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-foot-lateral.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-1-jartee-foot-lateral.webp"
    }
  },
  {
    "id": "jartee-foot-lateral-standing",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.3.6",
    "page": 38,
    "referencePages": [
      38,
      39
    ],
    "region": "foot",
    "name": "Foot Lateral Standing (Weight Bearing)",
    "positioningTh": "เป็นการยืนลงน้ำหนักที่เท้า มักถ่ายในผู้ป่วย Flat Foot เพื่อดู Longitudinal arch of foot · ถ่ายแบบ Lateromedial projection ให้ผู้ป่วยขึ้นยืนเอาเท้าข้างที่เจ็บลงบนแท่นที่ยึดฟิล์มแนวตั้ง เท้าด้านในชิดฟิล์มเอกซเรย์ ส่วนของนิ้วเท้าทุกนิ้วเหยียดตรงและแยกออกจากกันเล็กน้อย ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 46,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "ภาพที่ได้เห็นกระดูกนิ้วเท้า ฝ่าเท้า และข้อเท้าซ้อนทับกัน รวมถึงส่วนปลายของกระดูก Tibia และ Fibula ด้วย",
    "confusableWith": [
      "jartee-foot-medial-oblique",
      "jartee-foot-lateral-oblique",
      "jartee-foot-lateral"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-foot-lateral-standing.webp",
      "kind": "composite",
      "referenceDiagram": "/img/diagram/jartee-lower-1-1-jartee-foot-lateral-standing.webp",
      "xray": "/img/xray/jartee-lower-1-1-jartee-foot-lateral-standing.webp"
    }
  },
  {
    "id": "jartee-calcaneus-plantodorsal",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.4.1",
    "page": 40,
    "referencePages": [
      40,
      41,
      42
    ],
    "region": "calcaneus",
    "name": "Calcaneus Axial (Plantodorsal)",
    "positioningTh": "โดยทั่วไปถ้าแพทย์สั่ง Calcaneus Axial ให้ถ่ายท่า Plantodorsal · ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางเท้าบนฟิล์มเอกซเรย์ กระดกข้อเท้าขึ้น อาจใช้เชือกหรือผ้าคล้องฝ่าเท้าแล้วดึง เพื่อไม่ให้กระดูกฝ่าเท้าบังกระดูกส้นเท้า ให้แนวแกนกลางของฝ่าเท้าขนานกับแนวยาวของฟิล์ม",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ Base of 3rd metatarsal bone โดยเอียงหลอดเอกซเรย์ทำมุม 40° ไปทางศีรษะ",
      "landmarks": [
        "base-mt3"
      ],
      "targets": [],
      "angle": {
        "deg": "40",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 5,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-calcaneus-dorsoplantar",
      "jartee-calcaneus-lateral"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-calcaneus-plantodorsal.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-1-jartee-calcaneus-plantodorsal.webp"
    }
  },
  {
    "id": "jartee-calcaneus-dorsoplantar",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.4.1",
    "page": 41,
    "referencePages": [
      40,
      41,
      42
    ],
    "region": "calcaneus",
    "name": "Calcaneus Axial (Dorsoplantar)",
    "positioningTh": "ให้ผู้ป่วยนอนคว่ำบนเตียง เหยียดขาข้างที่เจ็บตรง วางเท้าบนถุงทรายหนุนข้อเท้าด้านหน้า นำแผ่นรับภาพวางตั้งฉากจากเตียงและสัมผัสผิวฝ่าเท้า",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ผิวด้านหลังของข้อเท้า (dorsal surface of the ankle joint) โดยเอียงหลอดเอกซเรย์ทำมุม 40° ไปทางส้นเท้า",
      "landmarks": [
        "posterior-ankle"
      ],
      "targets": [],
      "angle": {
        "deg": "40",
        "toward": "heel"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 5,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "หมายเหตุ: ข้อความในสไลด์หน้า 40 ระบุเอียงหลอด 40° ไปทางส้นเท้า ส่วนภาพวาดประกอบหน้า 41 พิมพ์ตัวเลข 45°",
    "confusableWith": [
      "jartee-calcaneus-plantodorsal",
      "jartee-calcaneus-lateral"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-calcaneus-dorsoplantar.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-1-jartee-calcaneus-dorsoplantar.webp",
      "xray": "/img/xray/jartee-lower-1-1-jartee-calcaneus-dorsoplantar.webp"
    }
  },
  {
    "id": "jartee-calcaneus-lateral",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.4.2",
    "page": 43,
    "region": "calcaneus",
    "name": "Calcaneus Lateral",
    "positioningTh": "ถ่ายแบบ Mediolateral projection ให้ผู้ป่วยนอนหรือนั่งบนเตียง ตะแคงเท้าข้างที่เจ็บลง ให้ด้านนอกชิดฟิล์มเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ ต่ำจากตาตุ่มด้านใน 1 นิ้ว (1 inch inferior to medial malleolus) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "one-inch-inferior-medial-malleolus"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-calcaneus-plantodorsal",
      "jartee-calcaneus-dorsoplantar"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-calcaneus-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-1-jartee-calcaneus-lateral.webp"
    }
  },
  {
    "id": "jartee-ankle-ap",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.5.1",
    "page": 44,
    "region": "ankle",
    "name": "Ankle AP",
    "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางส้นเท้าด้านหลังบนฟิล์มเอกซเรย์ วางข้อเท้าให้ตรงและอยู่กึ่งกลางฟิล์ม งอข้อเท้าลงเล็กน้อย ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางระหว่าง medial malleolus และ lateral malleolus ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "midway-malleoli"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-ankle-ap-standing",
      "jartee-ankle-mortise",
      "jartee-ankle-medial-oblique",
      "jartee-ankle-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-ankle-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-1-jartee-ankle-ap.webp"
    }
  },
  {
    "id": "jartee-ankle-ap-standing",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.5.2",
    "page": 45,
    "region": "ankle",
    "name": "Ankle AP Standing",
    "positioningTh": "ให้ผู้ป่วยยืนบนแท่นที่ยึดฟิล์มแนวตั้ง หันหน้าเข้าหาหลอดเอกซเรย์ จัดด้านหลังของข้อเท้าข้างที่เจ็บให้ตรง แนบชิดและอยู่กึ่งกลางฟิล์ม ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ถ่ายข้างเดียว ลงที่จุดกึ่งกลางระหว่าง medial malleolus และ lateral malleolus (กึ่งกลางข้อเท้า) ตั้งฉาก · ถ่าย 2 ข้าง ลงที่จุดกึ่งกลางระหว่าง medial malleolus ทั้ง 2 ข้าง ตั้งฉาก",
      "landmarks": [
        "midway-malleoli"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "หมายเหตุ CR ตามสไลด์หน้า 45: ถ้าถ่าย 1 ข้างเล็งกึ่งกลางข้อเท้า แต่ถ้าถ่าย 2 ข้างพร้อมกันเล็งกึ่งกลางระหว่าง medial malleolus ทั้งสองข้าง",
    "confusableWith": [
      "jartee-ankle-ap",
      "jartee-ankle-mortise",
      "jartee-ankle-medial-oblique",
      "jartee-ankle-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-ankle-ap-standing.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-1-jartee-ankle-ap-standing.webp"
    }
  },
  {
    "id": "jartee-ankle-lateral-mediolateral",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.5.3",
    "page": 46,
    "referencePages": [
      46,
      47
    ],
    "region": "ankle",
    "name": "Ankle Lateral (Mediolateral)",
    "positioningTh": "โดยทั่วไปถ้าแพทย์สั่ง Ankle Lateral ให้ถ่ายท่า Mediolateral · ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียง เหยียดขา ตะแคงเท้าข้างที่เจ็บลง โดยให้ตาตุ่มด้านนอกชิดแผ่นรับภาพ ให้แนวแกนกลางของเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ ตาตุ่มด้านใน (medial malleolus) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "medial-malleolus"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-ankle-lateral-lateromedial",
      "jartee-ankle-lateral-cross-table"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-ankle-lateral-mediolateral.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-1-jartee-ankle-lateral-mediolateral.webp"
    }
  },
  {
    "id": "jartee-ankle-lateral-lateromedial",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.5.3",
    "page": 47,
    "referencePages": [
      46,
      47
    ],
    "region": "ankle",
    "name": "Ankle Lateral (Lateromedial)",
    "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขา ตะแคงเท้าข้างที่เจ็บลง โดยให้ตาตุ่มด้านในชิดแผ่นรับภาพ ให้แนวแกนกลางของเท้าขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ เหนือตาตุ่มด้านนอก 0.5 นิ้ว (0.5-inch superior to the lateral malleolus) ตั้งฉากกับแผ่นรับแสง",
      "landmarks": [
        "half-inch-above-lateral-malleolus"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-ankle-lateral-mediolateral",
      "jartee-ankle-lateral-cross-table"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-ankle-lateral-lateromedial.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-1-jartee-ankle-lateral-lateromedial.webp"
    }
  },
  {
    "id": "jartee-ankle-lateral-cross-table",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.5.4",
    "page": 48,
    "region": "ankle",
    "name": "Ankle Lateral Cross-Table",
    "positioningTh": "ใช้ในกรณีผู้ป่วย trauma ไม่สามารถช่วยตัวเองได้ หรือถูกดามขาด้วยไม้ · ถ่ายแบบ Lateromedial projection ผู้ป่วยนอนหงายบนเตียงเอาเท้าข้างที่เจ็บลงบนโฟมหรือวัสดุโปร่งรังสี แผ่นรับภาพวางตั้งฉากเตียงชิดข้อเท้าด้านใน ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ เหนือ lateral malleolus 0.5 นิ้ว ทะลุผ่าน medial malleolus ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "half-inch-above-lateral-malleolus"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-ankle-lateral-mediolateral",
      "jartee-ankle-lateral-lateromedial"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-ankle-lateral-cross-table.webp",
      "kind": "diagram",
      "xray": "/img/xray/jartee-lower-1-1-jartee-ankle-lateral-cross-table.webp"
    }
  },
  {
    "id": "jartee-ankle-mortise",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.5.5",
    "page": 49,
    "referencePages": [
      49,
      50
    ],
    "region": "ankle",
    "name": "Ankle Mortise (15–20° Medial Rotation)",
    "positioningTh": "ใช้สำหรับเปิดดู Ankle joint ทั้งหมดโดยไม่มีกระดูกอื่นบัง · ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางส้นเท้าด้านหลังบนฟิล์มเอกซเรย์ วางข้อเท้าให้ตรงและอยู่กึ่งกลางฟิล์ม งอข้อเท้าลงเล็กน้อย หมุนขาเข้าด้านในลำตัว 15–20° จนกระทั่งเส้นที่ลากระหว่าง medial และ lateral malleolus (intermalleolar plane) ขนานกับฟิล์ม",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางระหว่าง medial malleolus และ lateral malleolus ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "midway-malleoli"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-ankle-ap",
      "jartee-ankle-ap-standing",
      "jartee-ankle-medial-oblique",
      "jartee-ankle-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-ankle-mortise.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-1-jartee-ankle-mortise.webp",
      "xray": "/img/xray/jartee-lower-1-1-jartee-ankle-mortise.webp"
    }
  },
  {
    "id": "jartee-ankle-medial-oblique",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.5.6",
    "page": 51,
    "referencePages": [
      51,
      52
    ],
    "region": "ankle",
    "name": "Ankle Medial Oblique (45°)",
    "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางส้นเท้าด้านหลังบนฟิล์มเอกซเรย์ วางข้อเท้าให้ตรงและอยู่กึ่งกลางฟิล์ม งอข้อเท้าลงเล็กน้อย ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม แล้วหมุนข้อเท้าและปลายขาเข้าด้านในลำตัว 45°",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางระหว่าง medial malleolus และ lateral malleolus (midway between the malleoli) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "midway-malleoli"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-ankle-ap",
      "jartee-ankle-ap-standing",
      "jartee-ankle-mortise",
      "jartee-ankle-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-ankle-medial-oblique.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-1-jartee-ankle-medial-oblique.webp",
      "xray": "/img/xray/jartee-lower-1-1-jartee-ankle-medial-oblique.webp"
    }
  },
  {
    "id": "jartee-ankle-lateral-oblique",
    "chapter": "jartee-lower-1.1",
    "section": "2.2.5.6",
    "page": 51,
    "referencePages": [
      51,
      52
    ],
    "region": "ankle",
    "name": "Ankle Lateral Oblique (45°)",
    "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางส้นเท้าด้านหลังบนฟิล์มเอกซเรย์ วางข้อเท้าให้ตรงและอยู่กึ่งกลางฟิล์ม งอข้อเท้าลงเล็กน้อย ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม แล้วหมุนข้อเท้าและปลายขาเข้าด้านนอกลำตัว 45°",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางระหว่าง medial malleolus และ lateral malleolus (midway between the malleoli) ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "midway-malleoli"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 50,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-ankle-ap",
      "jartee-ankle-ap-standing",
      "jartee-ankle-mortise",
      "jartee-ankle-medial-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-1-jartee-ankle-lateral-oblique.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-1-jartee-ankle-lateral-oblique.webp",
      "xray": "/img/xray/jartee-lower-1-1-jartee-ankle-lateral-oblique.webp"
    }
  },
  {
    "id": "jartee-leg-ap",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.6.1",
    "page": 53,
    "region": "lower-leg",
    "name": "Leg AP",
    "positioningTh": "ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางลงบนฟิล์มเอกซเรย์และอยู่กึ่งกลางฟิล์ม ให้คลุมโดยที่ส่วนบนของขอบฟิล์มคลุมข้อเข่าและส่วนล่างคลุมข้อเท้าของขาข้างที่ต้องการตรวจ จัดให้แนวแกนกลางของขาและ Femoral condyle ขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the center of the leg)",
      "landmarks": [
        "mid-lower-leg"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 55,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-leg-lateral",
      "jartee-leg-lateral-cross-table",
      "jartee-leg-ap-medial-oblique",
      "jartee-leg-ap-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-leg-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-leg-ap.webp"
    }
  },
  {
    "id": "jartee-leg-lateral",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.6.2",
    "page": 54,
    "region": "lower-leg",
    "name": "Leg Lateral",
    "positioningTh": "ถ่ายแบบ Mediolateral projection ให้ผู้ป่วยนอนหงายหรือนั่งบนเตียง เหยียดขา ตะแคงส่วนนอกของขาข้างที่เจ็บลงบนฟิล์มเอกซเรย์และอยู่กึ่งกลางฟิล์ม ให้ส่วนบนของขอบฟิล์มคลุมข้อเข่าและส่วนล่างคลุมข้อเท้า จัดให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midpoint of the leg)",
      "landmarks": [
        "mid-lower-leg"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 55,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-leg-ap",
      "jartee-leg-lateral-cross-table",
      "jartee-leg-ap-medial-oblique",
      "jartee-leg-ap-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-leg-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-leg-lateral.webp"
    }
  },
  {
    "id": "jartee-leg-lateral-cross-table",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.6.3",
    "page": 55,
    "region": "lower-leg",
    "name": "Leg Lateral Cross-Table",
    "positioningTh": "ถ่ายแบบ Lateromedial projection ผู้ป่วยนอนหงายบนเตียงเอาขาข้างที่เจ็บลงบนโฟมหรือวัสดุโปร่งรังสี แผ่นรับภาพวางตั้งฉากเตียงชิดขาด้านใน ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (CR perpendicular to IR, directed to midpoint of lower leg)",
      "landmarks": [
        "mid-lower-leg"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 55,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-leg-ap",
      "jartee-leg-lateral",
      "jartee-leg-ap-medial-oblique",
      "jartee-leg-ap-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-leg-lateral-cross-table.webp",
      "kind": "diagram",
      "xray": "/img/xray/jartee-lower-1-2-jartee-leg-lateral-cross-table.webp"
    }
  },
  {
    "id": "jartee-leg-ap-medial-oblique",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.6.4",
    "page": 56,
    "region": "lower-leg",
    "name": "Leg AP Medial Oblique (45°)",
    "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางลงบนฟิล์มเอกซเรย์และอยู่กึ่งกลางฟิล์ม ให้คลุมทั้งข้อเข่าและข้อเท้า จัดแนวแกนกลางขาขนานแนวยาวฟิล์ม แล้วหมุนปลายขาเข้าด้านในลำตัว 45°",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midpoint of the IR)",
      "landmarks": [
        "mid-lower-leg"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 55,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-leg-ap",
      "jartee-leg-lateral",
      "jartee-leg-lateral-cross-table",
      "jartee-leg-ap-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-leg-ap-medial-oblique.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-leg-ap-medial-oblique.webp"
    }
  },
  {
    "id": "jartee-leg-ap-lateral-oblique",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.6.4",
    "page": 56,
    "region": "lower-leg",
    "name": "Leg AP Lateral Oblique (45°)",
    "positioningTh": "ให้ผู้ป่วยนอนหรือนั่งบนเตียง เหยียดขาข้างที่เจ็บตรง วางลงบนฟิล์มเอกซเรย์และอยู่กึ่งกลางฟิล์ม ให้คลุมทั้งข้อเข่าและข้อเท้า จัดแนวแกนกลางขาขนานแนวยาวฟิล์ม แล้วหมุนปลายขาเข้าด้านนอกลำตัว 45°",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midpoint of the IR)",
      "landmarks": [
        "mid-lower-leg"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 55,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-leg-ap",
      "jartee-leg-lateral",
      "jartee-leg-lateral-cross-table",
      "jartee-leg-ap-medial-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-leg-ap-lateral-oblique.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-leg-ap-lateral-oblique.webp"
    }
  },
  {
    "id": "jartee-knee-ap",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.1",
    "page": 57,
    "referencePages": [
      57,
      58
    ],
    "region": "knee",
    "name": "Knee AP",
    "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียง ข้อเข่าข้างที่เจ็บวางลงบนกึ่งกลางฟิล์ม เหยียดข้อเข่าตรง หมุนขาเข้าข้างในเล็กน้อย ให้ Lateral epicondyle และ Medial epicondyle ของ Femur ขนานกับฟิล์ม จัดแนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ ใต้ Apex of patella 0.5 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (ปรับมุมตามความหนาสะโพก/ระยะ ASIS ถึงเตียงของ Kathy Martensen ได้: <19 cm เอียง 3–5° caudad, 19–24 cm ตั้งฉาก 0°, >24 cm เอียง 3–5° cephalad)",
      "landmarks": [
        "half-inch-below-patella-apex"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      },
      "angleOptions": [
        {
          "deg": "3–5",
          "toward": "feet"
        },
        {
          "deg": "3–5",
          "toward": "head"
        }
      ]
    },
    "exposure": {
      "kVp": 60,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "หน้า 58 อ้างอิงหลัก Kathy Martensen ปรับมุมลำรังสีตามระยะจาก ASIS ถึงเตียงเอกซเรย์: <19 cm = 3–5° caudad (ผอม) · 19–24 cm = 0° (ปานกลาง) · >24 cm = 3–5° cephalad (อ้วน)",
    "confusableWith": [
      "jartee-knee-ap-standing",
      "jartee-knee-medial-oblique",
      "jartee-knee-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-ap.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-2-jartee-knee-ap.webp",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-ap.webp"
    }
  },
  {
    "id": "jartee-knee-ap-standing",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.2",
    "page": 59,
    "region": "knee",
    "name": "Knee AP Standing",
    "positioningTh": "ให้ผู้ป่วยยืนหันหน้าเข้าหาหลอดเอกซเรย์ ด้านหลังของข้อเข่าข้างที่เจ็บวางชิดกึ่งกลางฟิล์ม เหยียดข้อเข่าตรง หมุนขาเข้าข้างในเล็กน้อย ให้ Lateral epicondyle และ Medial epicondyle ของ Femur ขนานกับฟิล์ม จัดแนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ ใต้ Apex of patella 0.5 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "half-inch-below-patella-apex"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 60,
      "mAs": 3,
      "sidInch": 40,
      "grid": null,
      "gridNoteTh": "ใช้ / ไม่ใช้ Grid"
    },
    "confusableWith": [
      "jartee-knee-ap",
      "jartee-knee-medial-oblique",
      "jartee-knee-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-ap-standing.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-ap-standing.webp"
    }
  },
  {
    "id": "jartee-knee-lateral",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.3",
    "page": 60,
    "region": "knee",
    "name": "Knee Lateral",
    "positioningTh": "ถ่ายแบบ Mediolateral projection ให้ผู้ป่วยนอนตะแคง หมุนข้อเข่าข้างที่ต้องการตรวจไปด้านข้างให้ข้อเข่าอยู่ในท่า True lateral งอข้อเข่าประมาณ 20–30° วางขาข้างที่ไม่ต้องการไว้ด้านหลังหรือหน้าของเข่าข้างที่ต้องการตรวจ ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ ใต้ medial epicondyle 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (ข้อความสไลด์ระบุตั้งฉาก 0° ขณะที่ภาพประกอบแสดงมุม 5°)",
      "landmarks": [
        "one-inch-below-medial-epicondyle"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      },
      "angleOptions": [
        {
          "deg": "5",
          "toward": "head"
        }
      ]
    },
    "exposure": {
      "kVp": 60,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "หมายเหตุ: ข้อความสไลด์หน้า 60 ระบุตั้งฉาก (0°) ส่วนมุมบนขวาของภาพประกอบแสดง 5°",
    "confusableWith": [
      "jartee-knee-lateral-standing",
      "jartee-knee-lateral-cross-table"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-lateral.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-lateral.webp"
    }
  },
  {
    "id": "jartee-knee-lateral-standing",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.4",
    "page": 61,
    "referencePages": [
      61,
      62
    ],
    "region": "knee",
    "name": "Knee Lateral Standing",
    "positioningTh": "ถ่ายแบบ Mediolateral projection ให้ผู้ป่วยยืนตะแคง หมุนข้อเข่าข้างที่ต้องการตรวจไปด้านข้างให้ข้อเข่าอยู่ในท่า True lateral เหยียดเข่าตรง ยกขาข้างที่ไม่ต้องการไว้ด้านหน้าของเข่าข้างที่ต้องการตรวจ แล้ววางบนอุปกรณ์รับรอง (เช่น เก้าอี้ บันไดขึ้นเตียง) ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ ใต้ medial epicondyle 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "one-inch-below-medial-epicondyle"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 60,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-knee-lateral",
      "jartee-knee-lateral-cross-table"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-lateral-standing.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-lateral-standing.webp"
    }
  },
  {
    "id": "jartee-knee-lateral-cross-table",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.5",
    "page": 63,
    "region": "knee",
    "name": "Knee Lateral Cross-Table",
    "positioningTh": "ถ่ายแบบ Lateromedial projection ผู้ป่วยนอนหงายบนเตียงเอาเข่าข้างที่เจ็บลงบนโฟมหรือวัสดุโปร่งรังสี แผ่นรับภาพวางตั้งฉากเตียงชิดขาด้านใน ให้แนวแกนกลางของขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ ใต้ Lateral epicondyle 1 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "one-inch-below-lateral-epicondyle"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 60,
      "mAs": 5,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-knee-lateral",
      "jartee-knee-lateral-standing"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-lateral-cross-table.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-lateral-cross-table.webp"
    }
  },
  {
    "id": "jartee-knee-medial-oblique",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.6",
    "page": 64,
    "region": "knee",
    "name": "Knee AP Medial Oblique (45°)",
    "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียง เหยียดขาข้างที่เจ็บตรง วางเข่าลงบนฟิล์มเอกซเรย์ หมุนข้อเข่าเข้าด้านในลำตัว 45° และยกสะโพกข้างที่ถ่ายขึ้นเล็กน้อย (ท่านี้เห็น Proximal tibiofibular joint ได้ชัดเจน) แนวแกนกลางขาขนานแนวยาวฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ ใต้ Apex of patella 0.5 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "half-inch-below-patella-apex"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 62,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "หมายเหตุ: ข้อความสไลด์ระบุตั้งฉาก (0°) ขณะที่ภาพประกอบจากตำรามีสัญลักษณ์มุม 5° อยู่ที่ขอบบนภาพ",
    "confusableWith": [
      "jartee-knee-ap",
      "jartee-knee-ap-standing",
      "jartee-knee-lateral-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-medial-oblique.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-medial-oblique.webp"
    }
  },
  {
    "id": "jartee-knee-lateral-oblique",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.6",
    "page": 65,
    "referencePages": [
      64,
      65
    ],
    "region": "knee",
    "name": "Knee AP Lateral Oblique (45°)",
    "positioningTh": "ให้ผู้ป่วยนอนหงายบนเตียง เหยียดขาข้างที่เจ็บตรง วางเข่าลงบนฟิล์มเอกซเรย์ หมุนข้อเข่าออกด้านนอกลำตัว 45° และยกสะโพกด้านตรงข้ามขึ้นเล็กน้อย แนวแกนกลางขาขนานแนวยาวฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ ใต้ Apex of patella 0.5 นิ้ว ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "half-inch-below-patella-apex"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 62,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-knee-ap",
      "jartee-knee-ap-standing",
      "jartee-knee-medial-oblique"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-lateral-oblique.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-lateral-oblique.webp"
    }
  },
  {
    "id": "jartee-knee-skyline-settegast",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.7",
    "page": 66,
    "referencePages": [
      66,
      67
    ],
    "region": "knee",
    "name": "Knee Skyline (Settegast Seated Method)",
    "positioningTh": "ถ่ายแบบ Inferosuperior projection ให้ผู้ป่วยนั่งชันเข่าข้างที่เจ็บขึ้น จากนั้นงอเข่าให้ได้มากที่สุด วางฟิล์มเอกซเรย์ลงบนปลายหน้าของต้นขาโดยให้เข่าอยู่กลางฟิล์ม ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ patellofemoral joint (ข้อต่อระหว่าง Patella กับ Medial & Lateral condyle ของ Femur) โดยเอียงหลอดเอกซเรย์ทำมุม 15–20° ไปทางศีรษะ",
      "landmarks": [
        "patellofemoral-joint"
      ],
      "targets": [],
      "angle": {
        "deg": "15–20",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": 62,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-knee-skyline-hughston",
      "jartee-knee-skyline-merchant"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-skyline-settegast.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-skyline-settegast.webp"
    }
  },
  {
    "id": "jartee-knee-skyline-hughston",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.7",
    "page": 67,
    "referencePages": [
      66,
      67
    ],
    "region": "knee",
    "name": "Knee Skyline (Hughston Method)",
    "positioningTh": "ถ่ายแบบ Inferosuperior projection ให้ผู้ป่วยนอนคว่ำ วางเข่าข้างที่เจ็บให้เข่าอยู่กลางฟิล์ม งอเข่าที่จะตรวจขึ้นทำมุม 50–60° กับฟิล์มเอกซเรย์ ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ patellofemoral joint เอียงหลอดเอกซเรย์ทำมุม 45° ไปทางศีรษะ",
      "landmarks": [
        "patellofemoral-joint"
      ],
      "targets": [],
      "angle": {
        "deg": "45",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": 62,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-knee-skyline-settegast",
      "jartee-knee-skyline-merchant"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-skyline-hughston.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-skyline-hughston.webp"
    }
  },
  {
    "id": "jartee-knee-skyline-merchant",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.7",
    "page": 68,
    "region": "knee",
    "name": "Knee Skyline (Sunrise / Merchant's Method)",
    "positioningTh": "ภาพประกอบในสไลด์หน้า 68 แสดงการจัดท่า Sunrise / Merchant's method (ผู้ป่วยนอนหงาย งอเข่า 45° วางฟิล์มเฉียงหน้าแข้ง ลำรังสีทำมุม 30° ลงด้านล่าง · สไลด์หน้า 68 ไม่มีข้อความบรรยายไทย จุด CR หรือ Exposure แยก)",
    "cr": null,
    "exposure": null,
    "tipTh": "สไลด์หน้า 68 แสดงเฉพาะภาพวาดและภาพถ่ายการจัดท่า Sunrise / Merchant's method ไม่มีข้อความ CR หรือ Exposure แยก",
    "confusableWith": [
      "jartee-knee-skyline-settegast",
      "jartee-knee-skyline-hughston"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-skyline-merchant.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-2-jartee-knee-skyline-merchant.webp"
    }
  },
  {
    "id": "jartee-knee-intercondylar-beclere",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.8",
    "page": 69,
    "referencePages": [
      69,
      70
    ],
    "region": "knee",
    "name": "Knee Intercondylar Fossa AP Axial (Beclere)",
    "positioningTh": "AP axial projection (Beclere method): ให้ผู้ป่วยนอนหงายหรือนั่ง ชันเข่าข้างที่เจ็บขึ้น งอเข่า 60° วางฟิล์มใต้เข่าโดยให้เข่าอยู่กลางฟิล์ม ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงต่ำกว่า Apex of patella 0.5 นิ้ว โดยเอียงหลอดเอกซเรย์ทำมุม 40–45° ไปทางศีรษะ",
      "landmarks": [
        "half-inch-below-patella-apex"
      ],
      "targets": [],
      "angle": {
        "deg": "40–45",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": 62,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-knee-intercondylar-camp-coventry",
      "jartee-knee-intercondylar-holmblad"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-intercondylar-beclere.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-2-jartee-knee-intercondylar-beclere.webp",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-intercondylar-beclere.webp"
    }
  },
  {
    "id": "jartee-knee-intercondylar-camp-coventry",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.8",
    "page": 69,
    "referencePages": [
      69,
      70
    ],
    "region": "knee",
    "name": "Knee Intercondylar Fossa PA Axial (Camp Coventry)",
    "positioningTh": "PA axial projection (Camp Coventry method): ให้ผู้ป่วยนอนคว่ำ วางฟิล์มใต้เข่าโดยให้เข่าอยู่กลางฟิล์ม จากนั้นงอเข่าข้างที่เจ็บขึ้นทำมุม 40–50° กับฟิล์มเอกซเรย์ อาจวางอุปกรณ์รองรับรองเท้าไว้ เช่น โฟม หรือหมอนรอง ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงรอยพับข้อเข่า โดยเอียงหลอดเอกซเรย์ทำมุม 40° ไปทางเท้า",
      "landmarks": [
        "popliteal-crease"
      ],
      "targets": [],
      "angle": {
        "deg": "40",
        "toward": "feet"
      }
    },
    "exposure": {
      "kVp": 62,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-knee-intercondylar-beclere",
      "jartee-knee-intercondylar-holmblad"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-intercondylar-camp-coventry.webp",
      "kind": "photo",
      "referenceDiagram": "/img/diagram/jartee-lower-1-2-jartee-knee-intercondylar-camp-coventry.webp",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-intercondylar-camp-coventry.webp"
    }
  },
  {
    "id": "jartee-knee-intercondylar-holmblad",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.7.8",
    "page": 70,
    "referencePages": [
      69,
      70
    ],
    "region": "knee",
    "name": "Knee Intercondylar Fossa PA Axial (Holmblad)",
    "positioningTh": "PA axial projection (Holmblad Method): ให้ผู้ป่วยนั่งคุกเข่าวางฟิล์มใต้เข่า โดยให้เข่าอยู่กลางฟิล์ม จากนั้นงอเข่าข้างที่เจ็บขึ้นทำมุม 40–50° กับฟิล์มเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงรอยพับข้อเข่า ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "popliteal-crease"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 62,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-knee-intercondylar-beclere",
      "jartee-knee-intercondylar-camp-coventry"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-knee-intercondylar-holmblad.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-2-jartee-knee-intercondylar-holmblad.webp"
    }
  },
  {
    "id": "jartee-patella-pa",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.8.1",
    "page": 71,
    "region": "patella",
    "name": "Patella PA",
    "positioningTh": "ให้ผู้ป่วยนอนคว่ำ เหยียดขาข้างที่เจ็บ วางฟิล์มใต้เข่าโดยให้เข่าอยู่กลางฟิล์ม หมุนขาออกนอกลำตัว 5–10° ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงรอยพับข้อเข่า ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midpopliteal area exiting the patella)",
      "landmarks": [
        "popliteal-crease"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 60,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-patella-lateral",
      "jartee-patella-skyline-settegast",
      "jartee-patella-skyline-hughston"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-patella-pa.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-patella-pa.webp"
    }
  },
  {
    "id": "jartee-patella-lateral",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.8.2",
    "page": 72,
    "region": "patella",
    "name": "Patella Lateral",
    "positioningTh": "เหมือน Knee Lateral คือถ่ายแบบ Mediolateral projection ให้ผู้ป่วยนอนตะแคง หมุนข้อเข่าข้างที่ต้องการตรวจไปด้านข้างให้ข้อเข่าอยู่ในท่า True lateral งอข้อเข่าประมาณ 5–10° วางขาข้างที่ไม่ต้องการไว้ด้านหน้าของเข่าข้างที่ต้องการตรวจ ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ patellofemoral joint ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "patellofemoral-joint"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 60,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-patella-pa",
      "jartee-patella-skyline-settegast",
      "jartee-patella-skyline-hughston"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-patella-lateral.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-patella-lateral.webp"
    }
  },
  {
    "id": "jartee-patella-skyline-settegast",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.8.3",
    "page": 73,
    "referencePages": [
      73,
      74
    ],
    "region": "patella",
    "name": "Patella Skyline / Sunrise (Settegast Seated)",
    "positioningTh": "Patella skyline view หรือ sunrise view ถ่ายแบบ Tangential / Inferosuperior projection · Settegast seated method: ให้ผู้ป่วยนั่งชันเข่าข้างที่เจ็บขึ้น จากนั้นงอเข่าให้ได้มากที่สุด วางฟิล์มเอกซเรย์ลงบนปลายหน้าของต้นขาโดยให้เข่าอยู่กลางฟิล์ม ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ patellofemoral joint (ข้อต่อระหว่าง Patella กับ Medial & Lateral condyle ของ Femur) โดยเอียงหลอดเอกซเรย์ขึ้นทำมุม 15–20° ไปทางศีรษะ",
      "landmarks": [
        "patellofemoral-joint"
      ],
      "targets": [],
      "angle": {
        "deg": "15–20",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": 62,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "สไลด์หน้า 73–74 แสดงตัวอย่างการจัดท่าและภาพรังสี Both Patella skyline ร่วมด้วย",
    "confusableWith": [
      "jartee-patella-pa",
      "jartee-patella-lateral",
      "jartee-patella-skyline-hughston"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-patella-skyline-settegast.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-patella-skyline-settegast.webp"
    }
  },
  {
    "id": "jartee-patella-skyline-hughston",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.8.3",
    "page": 74,
    "referencePages": [
      73,
      74
    ],
    "region": "patella",
    "name": "Patella Skyline / Sunrise (Hughston Method)",
    "positioningTh": "Hughston method ถ่ายแบบ Tangential / Inferosuperior projection: ให้ผู้ป่วยนอนคว่ำ วางเข่าข้างที่เจ็บให้เข่าอยู่กลางฟิล์ม งอเข่าที่จะตรวจขึ้นทำมุม 50–60° กับฟิล์มเอกซเรย์ ไม่ขยับเข่าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ patellofemoral joint เอียงหลอดเอกซเรย์ลงทำมุม 45° ไปทางศีรษะ",
      "landmarks": [
        "patellofemoral-joint"
      ],
      "targets": [],
      "angle": {
        "deg": "45",
        "toward": "head"
      }
    },
    "exposure": {
      "kVp": 62,
      "mAs": 3,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-patella-pa",
      "jartee-patella-lateral",
      "jartee-patella-skyline-settegast"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-patella-skyline-hughston.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-patella-skyline-hughston.webp"
    }
  },
  {
    "id": "jartee-femur-ap",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.9.1",
    "page": 75,
    "region": "femur",
    "name": "Femur AP (Thigh AP)",
    "positioningTh": "Femur AP หรือ Thigh AP: ให้ผู้ป่วยนอนหงายบนเตียง เหยียดต้นขาข้างที่เจ็บหมุนขาเข้าด้านใน 15° วางลงบนฟิล์มเอกซเรย์และอยู่กึ่งกลางฟิล์ม ให้ Lateral epicondyle และ Medial epicondyle ของ Femur ขนานกับฟิล์ม ส่วนบนของขอบฟิล์มคลุมข้อสะโพกและส่วนล่างคลุมข้อเข่า แนวแกนกลางต้นขาขนานแนวยาวฟิล์ม ไม่ขยับต้นขาขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mid-femur"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 70,
      "mAs": 5,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-femur-lateral",
      "jartee-femur-lateral-cross-table"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-femur-ap.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-femur-ap.webp"
    }
  },
  {
    "id": "jartee-femur-lateral",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.9.2",
    "page": 76,
    "referencePages": [
      76,
      77
    ],
    "region": "femur",
    "name": "Femur Lateral (Thigh Lateral)",
    "positioningTh": "Femur Lateral หรือ Thigh Lateral ถ่ายแบบ Mediolateral projection: ให้ผู้ป่วยนอนหงายบนเตียง เหยียดขา ตะแคงส่วนนอกของต้นขาข้างที่เจ็บลงบนฟิล์มเอกซเรย์ จากนั้นงอเข่า 45° จัดฟิล์มส่วนบนให้คลุมข้อสะโพกและส่วนล่างคลุมข้อเข่า (ดู proximal femur จัดขาอีกข้างไว้ด้านหลัง; ดู distal femur จัดขาอีกข้างไว้ด้านหน้า)",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์ (Perpendicular to the midfemur and the center of the IR)",
      "landmarks": [
        "mid-femur"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 70,
      "mAs": 5,
      "sidInch": 40,
      "grid": false
    },
    "confusableWith": [
      "jartee-femur-ap",
      "jartee-femur-lateral-cross-table"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-femur-lateral.webp",
      "kind": "composite",
      "xray": "/img/xray/jartee-lower-1-2-jartee-femur-lateral.webp"
    }
  },
  {
    "id": "jartee-femur-lateral-cross-table",
    "chapter": "jartee-lower-1.2",
    "section": "2.2.9.3",
    "page": 78,
    "referencePages": [
      78,
      79
    ],
    "region": "femur",
    "name": "Femur Lateral Cross-Table",
    "positioningTh": "ถ่ายแบบ Lateromedial projection ผู้ป่วยนอนหงายบนเตียงเอาต้นขาข้างที่เจ็บลงบนโฟมหรือวัสดุโปร่งรังสี แผ่นรับภาพวางตั้งฉากเตียงชิดขาด้านใน ให้แนวแกนกลางของต้นขาขนานกับแนวยาวของฟิล์ม ไม่ขยับเท้าขณะถ่ายเอกซเรย์",
    "cr": {
      "textTh": "ให้จุดกึ่งกลางแสงลงที่ จุดกึ่งกลางต้นขา ตั้งฉากกับแผ่นรับแสงเอกซเรย์",
      "landmarks": [
        "mid-femur"
      ],
      "targets": [],
      "angle": {
        "deg": "0",
        "toward": "none"
      }
    },
    "exposure": {
      "kVp": 70,
      "mAs": 5,
      "sidInch": 40,
      "grid": false
    },
    "tipTh": "หมายเหตุ: หน้า 79 ในไฟล์ PDF ต้นฉบับเป็นหน้าซ้ำของหน้า 78 (2.2.9.3 Femur Lateral cross table)",
    "confusableWith": [
      "jartee-femur-ap",
      "jartee-femur-lateral"
    ],
    "images": {
      "photo": "/img/photo/jartee-lower-1-2-jartee-femur-lateral-cross-table.webp",
      "kind": "photo",
      "xray": "/img/xray/jartee-lower-1-2-jartee-femur-lateral-cross-table.webp"
    }
  }
];

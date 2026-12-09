# Collimate — แผนเว็บแฟลชการ์ดทบทวนการจัดท่า Upper Limb (นิ้ว → ข้อศอก)

เว็บแฟลชการ์ดสำหรับนักศึกษารังสีเทคนิค ใช้ทวนการจัดท่า Upper Limb ตั้งแต่นิ้วถึงข้อศอก

- **ข้อมูลหลัก:** ไฟล์ "การจัดท่า upper limb" หน้า 5–34 ตั้งแต่ 3.1.1 Finger PA ถึง 3.5.5 Elbow Oblique รวม **30 ท่า**
- **ข้อมูลเสริม:** ไฟล์ "รังสีกายวิภาค upper limb" ใช้เสริมด้านหลังการ์ดและส่วนต่อยอด v2
- **ชื่อเว็บ:** Collimate เพราะธีมของทั้งเว็บคือไฟ collimator กับกากบาท CR ที่เด็กรังสีเห็นทุกวัน
- **โหมดหลัก:** A ทายชื่อท่าจากรูป, B หาจุด CR บนรูป, C ตั้งค่าเครื่อง และ MIX สอบจำลอง

---

## 1. สิ่งที่เจอในไฟล์และมีผลต่อการตั้งคำถาม

- **mAs, SID, Grid เหมือนกันทุกท่า:** ทั้ง 29 ท่าที่มีค่า exposure ใช้ 3 mAs, SID 40 นิ้ว และไม่ใช้ Grid ถ้าทำการ์ดถาม mAs แยกจะง่ายจนไม่ได้ฝึกอะไร เลยรวมทุกค่าไว้ในการ์ด "คอนโซล" ใบเดียว แล้วเน้นถาม **kVp กับมุมหลอด**
- **kVp ไล่ขึ้นตามความหนาของอวัยวะ:** 40 (นิ้ว/นิ้วโป้ง) → 42 (Hand PA) → 44 → 46 → 50 (Carpal tunnel) → 54 (Forearm AP) → 58 (Forearm Lat) → 60 (Elbow AP/Oblique) → 64 (Elbow Lat) ตั้งแต่มือขึ้นไป ท่า Lateral ใช้ kVp สูงกว่า AP/PA ของส่วนเดียวกัน ส่วนนิ้วกับนิ้วโป้งใช้ 40 ทุกท่า ข้อนี้ทำเป็น "บันได kVp" ไว้ช่วยจำ
- **เอียงหลอดแค่ 2 ท่า:** Wrist Stecher เอียง 20° และ Carpal tunnel เอียง 25–30° ทั้งคู่เอียงไปทางข้อศอก ใช้เป็นตัวหลอกในโหมดตั้งค่าได้ดี
- **บางท่ามีจุด CR ที่ถูกได้ 2 จุด:** Wrist Lateral (Styloid process of radius หรือ midcarpal) กับ Wrist Oblique (Scaphoid หรือ midcarpal) ระบบตรวจคำตอบต้องรับได้ทั้งสองจุด
- **หน้า 30 Elbow AP Partial flexion ไม่มีค่า exposure และ CR:** ท่านี้ใช้ตอนผู้ป่วยเหยียดแขนไม่ได้ ให้ถ่าย AP 2 รูป รูปแรก humerus ชิดฟิล์ม รูปที่สอง forearm ชิดฟิล์ม เลยทำเป็นการ์ดสถานการณ์แทน
- **มีกลุ่มท่าที่หน้าตาคล้ายกัน:** Hand Lateral, Fan Lateral, Lateral Extension และ Lateral Flexion ใช้ CR 2nd MCP กับ 46 kVp เหมือนกันหมด ต่างกันแค่ท่านิ้ว เหมาะเอามาเป็นตัวหลอก
- **รูปจัดท่าบางรูปมีเส้นหรือลูกศร CR วาดทับอยู่:** ถ้าใช้รูปนี้ในโหมดหา CR ก็เท่ากับโชว์เฉลยไปแล้ว ต้องทำ "ภาพสะอาด" แยกไว้ (ดูข้อ 8)

## 2. ข้อมูลทั้ง 30 ท่า (ข้อมูลตั้งต้นของเว็บ)

ทุกท่าในตารางใช้ 3 mAs, SID 40 นิ้ว, ไม่ใช้ Grid และ CR ตั้งฉาก ยกเว้นท่าที่เขียนมุมไว้ คอลัมน์ `id` ใช้เป็น key ในโค้ดและชื่อไฟล์รูป

| # | หัวข้อ | ท่า | id | หน้า | CR | kVp |
|---|---|---|---|---|---|---|
| 1 | 3.1.1 | Finger (2–5) PA | `finger-pa` | 5 | PIP joint | 40 |
| 2 | 3.1.2 | Finger (2–5) Oblique | `finger-oblique` | 6 | PIP joint | 40 |
| 3 | 3.1.3 | Finger (2–5) Lateral | `finger-lateral` | 7 | PIP joint | 40 |
| 4 | 3.1.4 | Thumb AP | `thumb-ap` | 8 | 1st MCP joint | 40 |
| 5 | 3.1.5 | Thumb PA | `thumb-pa` | 9 | 1st MCP joint | 40 |
| 6 | 3.1.6 | Thumb Oblique | `thumb-oblique` | 10 | 1st MCP joint | 40 |
| 7 | 3.1.7 | Thumb Lateral | `thumb-lateral` | 11 | 1st MCP joint | 40 |
| 8 | 3.2.1 | Hand PA | `hand-pa` | 12 | 3rd MCP joint | 42 |
| 9 | 3.2.2 | Hand Oblique | `hand-oblique` | 13 | 3rd MCP joint | 44 |
| 10 | 3.2.3 | Hand Lateral | `hand-lateral` | 14 | 2nd MCP joint | 46 |
| 11 | 3.2.4 | Hand Fan Lateral | `hand-fan-lateral` | 15 | 2nd MCP joint | 46 |
| 12 | 3.2.5 | Hand Lateral Extension | `hand-lateral-extension` | 16 | 2nd MCP joint | 46 |
| 13 | 3.2.6 | Hand Lateral Flexion | `hand-lateral-flexion` | 17 | 2nd MCP joint | 46 |
| 14 | 3.2.7 | Both Hand AP Oblique | `both-hand-ap-oblique` | 18 | ระหว่าง 5th MCP ทั้ง 2 ข้าง | 44 |
| 15 | 3.3.1 | Wrist PA | `wrist-pa` | 19 | Midcarpal (ระหว่าง styloid ของ ulna–radius) | 44 |
| 16 | 3.3.2 | Wrist Lateral | `wrist-lateral` | 20 | Styloid process of radius หรือ midcarpal | 46 |
| 17 | 3.3.3 | Wrist Oblique | `wrist-oblique` | 21 | Scaphoid หรือ midcarpal | 46 |
| 18 | 3.3.4 | Wrist Ulnar Deviation | `wrist-ulnar-deviation` | 22 | Scaphoid | 44 |
| 19 | 3.3.5 | Wrist Radial Deviation | `wrist-radial-deviation` | 23 | Midcarpal | 44 |
| 20 | 3.3.6 | Wrist Stecher | `wrist-stecher` | 24 | Scaphoid, **เอียงหลอด 20° ไปทางข้อศอก** | 44 |
| 21 | 3.3.7 | Wrist Carpal Tunnel | `wrist-carpal-tunnel` | 25 | ฝ่ามือบริเวณ base of 3rd metacarpal, **เอียง 25–30° ไปทางข้อศอก** | 50 |
| 22 | 3.4.1 | Forearm AP | `forearm-ap` | 26 | Mid-forearm | 54 |
| 23 | 3.4.2 | Forearm Lateral | `forearm-lateral` | 27 | Mid-forearm | 58 |
| 24 | 3.4.3 | Forearm Lateral Cross-table | `forearm-lateral-cross-table` | 28 | Mid-forearm | 58 |
| 25 | 3.5.1 | Elbow AP | `elbow-ap` | 29 | Mid-elbow joint (ระหว่าง medial–lateral epicondyle) | 60 |
| 26 | 3.5.1 | Elbow AP Partial Flexion | `elbow-ap-partial-flexion` | 30 | สไลด์ไม่ได้ระบุ (ถ่าย AP 2 รูป) | — |
| 27 | 3.5.2 | Elbow Lateral | `elbow-lateral` | 31 | Lateral epicondyle | 64 |
| 28 | 3.5.3 | Elbow Lateral Cross-table | `elbow-lateral-cross-table` | 32 | Lateral epicondyle | 64 |
| 29 | 3.5.4 | Elbow AP Oblique – Lateral (External) Rotation | `elbow-oblique-lateral-rotation` | 33 | Mid-elbow joint | 60 |
| 30 | 3.5.5 | Elbow AP Oblique – Medial (Internal) Rotation | `elbow-oblique-medial-rotation` | 34 | Mid-elbow joint | 60 |

- **โซน (region):** finger = #1–3, thumb = #4–7, hand = #8–14, wrist = #15–21, forearm = #22–24, elbow = #25–30

## 3. คอนเซปต์ดีไซน์: ห้องอ่านฟิล์มตอนดึก

พื้นหลังมืดเหมือนห้องอ่านฟิล์ม การ์ดเหมือนฟิล์มที่ติดอยู่บน viewbox มีสีเน้น**สีเดียว**คือสีอำพันของไฟ collimator ส่วนตัวเลขทุกตัวใช้ฟอนต์ mono ให้ดูเหมือนหน้าปัดเครื่อง ทุกอย่างบนหน้าจอเอามาจากของจริงในห้องเอกซเรย์ ไม่ได้ใส่เพื่อตกแต่งอย่างเดียว เริ่มจากธีมมืดอย่างเดียวก่อนก็พอ เพราะภาพเอกซเรย์ดูดีที่สุดบนพื้นมืดอยู่แล้ว

### 3.1 Design tokens

```css
:root {
  /* ห้องและพื้นผิว */
  --room:        #0D1015;  /* พื้นหลัง */
  --surface:     #151A21;  /* การ์ด / แผง */
  --surface-2:   #1D232C;
  --line:        #2A313B;  /* เส้นขอบ 1px */

  /* แสง */
  --viewbox:     #E6E9E3;  /* ด้านหลังการ์ด = ไฟ viewbox */
  --viewbox-ink: #161A1F;  /* ตัวอักษรบนด้านหลังการ์ด */
  --collimator:  #FFB547;  /* สีเน้นสีเดียว: กากบาท CR, ปุ่มหลัก, focus ring */
  --glow:        rgb(255 181 71 / .16);

  /* สถานะ: ใช้คู่กับไอคอน ✓ ✗ เสมอ ไม่ใช้สีบอกอย่างเดียว */
  --hit:  #46D39A;
  --miss: #F2555A;

  /* ตัวอักษร */
  --ink:   #E7EAEE;
  --ink-2: #9BA5B1;
  --ink-3: #5E6874;

  --font-display: "Bai Jamjuree", sans-serif;
  --font-body:    "IBM Plex Sans Thai", sans-serif;
  --font-mono:    "IBM Plex Mono", monospace;
  --radius: 6px;  /* มุมคมแบบฟิล์ม ไม่ใช้ปุ่มมนแบบ pill */
}
```

### 3.2 ตัวอักษร

- **Bai Jamjuree 600:** ใช้กับชื่อท่าตัวใหญ่ เป็นฟอนต์ไทยไม่มีหัว หน้าตาออกแนวเครื่องมือ เข้ากับป้ายบนเครื่องเอกซเรย์
- **IBM Plex Sans Thai 400/500:** ใช้กับเนื้อความภาษาไทย อ่านง่ายบนมือถือ ตั้ง line-height 1.7
- **IBM Plex Mono:** ใช้กับตัวเลขทั้งหมด เช่น kVp 46 หรือ 07/20 ให้ดูเหมือนหน้าปัดคอนโซล
- **ข้อห้ามที่พลาดกันบ่อย:** ห้ามใช้ `text-transform: uppercase` กับหน่วย ต้องเขียนเป็น **kVp** และ **mAs** เสมอ และห้ามใส่ letter-spacing กับข้อความไทย เพราะสระกับวรรณยุกต์จะหลุดตำแหน่ง ส่วนสีอำพันบนพื้นสว่าง contrast ไม่พอ บนด้านหลังการ์ดให้ใช้เป็นแถบไฮไลต์เท่านั้น

### 3.3 จุดเด่นที่ทำให้หน้าตาไม่เหมือนเว็บที่ AI ทำทั่วไป

1. **กากบาท collimator:** ในโหมดหา CR ผู้เรียนลากกรอบ light field ไปวางบนรูป กรอบเป็นสีอำพันโปร่ง มีเส้นกากบาทสีเข้มเหมือนเงากากบาทที่ตกบนตัวผู้ป่วยจริง ตอนเฉลย กากบาทที่ถูกจะสว่างขึ้นมาพร้อมเส้นวัดระยะจากจุดที่ผู้เรียนวาง
2. **คอนโซลตั้งค่า:** มีตัวเลข kVp ขนาดใหญ่ ปุ่ม −/+ ชิปให้เลือกค่า ปุ่มส่งคำตอบต้อง**กดค้าง 2 จังหวะ PREP → EXPOSE** เหมือนสวิตช์ถ่ายจริง หรือจะกด Enter แทนก็ได้
3. **แผนที่แขนเรืองแสงในหน้าแรก:** วาดแขนจากนิ้วถึงข้อศอกเป็นเส้นเดียว แบ่ง 6 โซน โซนไหนตอบแม่นแล้วโซนนั้นจะสว่างขึ้น กดที่โซนเพื่อเลือกชุดการ์ดได้
4. **พลิกการ์ดเหมือนเปิดไฟ viewbox:** ด้านหน้ามืดเหมือนฟิล์ม พอพลิกแล้วด้านหลังสว่างขึ้นเหมือนเปิดไฟตู้อ่านฟิล์ม ใช้ flip 3D ประมาณ 450ms ถ้าเครื่องผู้ใช้ตั้ง reduce motion ไว้ให้เปลี่ยนเป็น fade มุมการ์ดด้านหลังมีกล่องเล็กแบบ ID blocker ของฟิล์ม เขียนว่า `3.2.4 · p.15`
5. **หน้าสรุปผลทำเป็นใบรายงานผลเอกซเรย์:** FINDINGS บอกว่าถูก 16/20 ใช้เวลาเท่าไร, IMPRESSION บอกว่าแม่นโซนไหน พลาดโซนไหน, RECOMMENDATION บอกการ์ดที่ควรทวน

- **รายละเอียดเล็ก ๆ:** ใส่ film grain บาง ๆ ราว 4% ทับพื้นหลัง และมีเสียงคลิกตอนพลิกกับเสียงบี๊ปตอนกด EXPOSE โดยปิดเสียงไว้เป็นค่าเริ่มต้น

### 3.4 สิ่งที่ไม่ทำ และสิ่งที่ทำแทน

| สิ่งที่ไม่ทำ (หน้าตาแบบ AI) | สิ่งที่ทำแทน |
|---|---|
| ไล่สีม่วง–ฟ้า, glassmorphism, blob ลอยไปมา | พื้นมืด สีเน้นสีเดียว และ film grain |
| Hero "Master your skills ✨" กับการ์ดไอคอน 3 ใบเรียงกัน | แผนที่แขนกับจำนวนการ์ดที่ต้องทวนวันนี้ |
| ฟอนต์ที่เจอทุกเว็บ (Inter / Kanit / Prompt) | Bai Jamjuree + IBM Plex Sans Thai + Plex Mono |
| ไอคอน emoji หรือชุดไอคอนสำเร็จรูปทั้งเว็บ | ไอคอน SVG วาดเองไม่กี่ตัว (กากบาท, ฟิล์ม, หลอดเอกซเรย์) |
| ปุ่มมนแบบ pill และเงาฟุ้งทุกที่ | มุม 6px เส้นขอบ 1px มีเงาแค่แสงเรืองของ viewbox |
| จัดทุกอย่างไว้กลางจอ | บนเดสก์ท็อปจัดไม่สมมาตร การ์ดใหญ่ด้านซ้าย คอนโซลแคบด้านขวา |
| "Great job! 🎉" | พูดแบบรุ่นพี่สอนน้อง เช่น "เกือบแล้ว ห่างไปแค่ครึ่งข้อนิ้ว" |

## 4. โหมดการ์ด

| โหมด | ด้านหน้า | วิธีตอบ | ด้านหลัง (เฉลย) | จำนวนการ์ด |
|---|---|---|---|---|
| **A · ท่านี้คือท่าอะไร?** | รูปจัดท่า หรือภาพเอกซเรย์ | เลือกจาก 4 ตัวเลือก (ง่าย) หรือคิดในใจแล้วพลิก (ยาก) | ชื่อท่า, หัวข้อ/หน้า, จุดที่ต่างจากท่าคล้ายกัน | 30 + ภาพเอกซเรย์ที่มี |
| **B · CR อยู่ตรงไหน?** | รูปจัดท่าที่ไม่มีเส้น CR พร้อมชื่อท่า | แตะวางกากบาท แล้วเลือกชื่อจุด | กากบาทที่ถูก, ระยะห่าง, ข้อความ CR จากสไลด์ | 29 |
| **C · ตั้งค่าเครื่อง** | ชื่อท่า | ตั้ง kVp / mAs / SID / Grid / มุมหลอด บนคอนโซล | ถูกหรือผิดทีละช่อง และบันได kVp ที่ชี้ตำแหน่งท่านี้ | 29 |
| **MIX · สอบจำลอง** | สุ่มคละทุกแบบ | 20 ข้อ จับเวลาได้ | ใบรายงานผล | — |

### 4.1 A · ท่านี้คือท่าอะไร?

- รูปแสดงเต็มการ์ดด้วย `object-fit: contain` บนพื้นดำแบบฟิล์ม ต้อง crop ชื่อท่าหรือตัวหนังสือในสไลด์ออกให้หมด มุมบนมีป้าย `PHOTO` หรือ `X-RAY` บอกว่าเป็นรูปแบบไหน
- ตัวหลอกให้ดึงจากกลุ่มท่าที่คล้ายกันก่อน (ดูข้อ 6.1) ไม่อย่างนั้นจะเดาง่ายเกินไป กด H เพื่อดูคำใบ้ว่าเป็นโซนไหนได้ แต่ข้อนั้นจะนับเป็น "เกือบ"
- โหมดยากใช้ปุ่ม "ไม่รู้ / เกือบ / รู้แล้ว" แบบเดียวกับ Anki
- ด้านหลังมีกล่อง **ต่างจากท่าคล้ายยังไง** เช่น กลุ่ม Hand Lateral: Lateral คือ 4 นิ้วซ้อนกันและกางนิ้วโป้งเล็กน้อย, Extension คือเหยียดนิ้วซ้อนกันและหุบนิ้วโป้ง, Fan คือแยกนิ้วออกเป็นพัดและงอเล็กน้อย, Flexion คืองอทุกนิ้ว

### 4.2 B · CR อยู่ตรงไหน?

- **ขั้น 1:** แตะหรือลากกากบาทไปวาง บนมือถือมีแว่นขยาย (loupe) ลอยอยู่เหนือนิ้ว เพราะนิ้วจะบังจุดที่กำลังเล็ง
- **ขั้น 2:** เลือกชื่อจุดจาก 4 ตัวเลือก เช่น PIP, 1st MCP, 2nd MCP, 3rd MCP
- **ขั้น 3 (เฉพาะ Stecher กับ Carpal tunnel):** ถามว่าหลอดเอียงกี่องศา และเอียงไปทางไหน
- **การตรวจ:** ระยะไม่เกิน r นับว่า "ตรงจุด" ไม่เกิน 2r นับว่า "เกือบ" เกินนั้นนับว่า "พลาด" ค่า r กำหนดแยกรายท่า ท่าที่ถ่ายนิ้วต้องใช้ r แคบกว่า forearm ท่าที่มีจุดถูก 2 จุด (Wrist Lateral / Oblique) ให้วัดกับจุดที่ใกล้ที่สุด และรับชื่อจุดได้ทั้งสองชื่อ
- **เรื่องเทคนิค:** พิกัดต้องคิดเทียบกับกรอบรูปจริงหลังทำ object-fit ไม่ใช่กรอบการ์ด ไม่อย่างนั้นพอจอขนาดต่างกันพิกัดจะเพี้ยน
- **ข้อหลอกที่ดี:** Both Hand AP Oblique มี CR อยู่ระหว่างมือสองข้าง ไม่ได้อยู่บนมือ

### 4.3 C · ตั้งค่าเครื่อง

- **kVp:** ตัวเลขใหญ่ มีปุ่ม −/+ เพิ่มลดทีละ 2 ในช่วง 36–70 และพิมพ์ตัวเลขเองได้
- **ค่าอื่น:** mAs มีชิป 2 / 3 / 4 / 5, SID มี 40" กับ 72", Grid เป็นสวิตช์เปิดปิด, มุมหลอดมี 0° / 20° / 25–30° พร้อมเลือกทิศว่าไปทางข้อศอกหรือไปทางปลายนิ้ว
- **การตรวจ:** kVp ต้องตรงเป๊ะ ถ้าห่างแค่ 2 ให้ขึ้นว่า "เกือบ" พร้อมบอกค่าที่ถูก
- **ด้านหลัง:** โชว์บันได kVp ไฮไลต์ตำแหน่งของท่านี้ พร้อมหลักจำว่า "Lateral หนากว่า → kVp สูงกว่า (ยกเว้นนิ้ว/นิ้วโป้ง)"

### 4.4 MIX และการ์ดโบนัส

- **MIX:** 20 ข้อ คละโหมด A/B/C ให้การ์ดที่เคยตอบผิดออกบ่อยกว่า จบแล้วมีปุ่ม "ทวนเฉพาะข้อที่พลาด"
- **ท่าคู่ที่สับสนง่าย (TwinCard):** โชว์ 2 รูปข้างกันแล้วถามว่า "อันไหนคือ Ulnar deviation?" คู่อื่นที่ใช้ได้คือ Thumb AP/PA, Elbow Oblique lateral/medial rotation และ Forearm Lateral/Cross-table
- **การ์ดสถานการณ์จากสไลด์ (ScenarioCard):** "ผู้ป่วยเหยียดแขนไม่ได้ ถ่าย Elbow AP ยังไง?", "ถ่าย Lateral นิ้วนาง ต้องตะแคงด้านไหนชิดฟิล์ม?" (ด้าน ulna), "ถ่าย Hand PA ให้ผู้ป่วยนั่งยังไงเพื่อลดรังสี?", "Hand Lateral นิยมถ่าย projection ไหน?" (Lateromedial)
- **ต่อยอด v2 (หลังเสร็จ Phase 6) จากไฟล์กายวิภาค:** ให้แตะชี้ anatomy บนภาพเอกซเรย์ เช่น Scaphoid, Capitulum, Olecranon และเพิ่มการ์ดทริก "ผู้ป่วยเด็กถ่ายเทียบ 2 ข้าง เพื่อแยก growth plate ออกจากรอยหัก" รอบนี้ยังไม่ต้องทำ

## 5. หน้าเว็บและการใช้งาน

| หน้า | Path | มีอะไร |
|---|---|---|
| หน้าแรก | `/` | แผนที่แขนเรืองแสง, ข้อความแบบ "วันนี้ต้องทวน 18 ใบ", ปุ่มโหมด A/B/C/MIX |
| ทบทวน | `/study` | การ์ด, แถบความคืบหน้า `07/20`, ปุ่มตอบ |
| สรุปผล | `/report` | ใบรายงานผล, ปุ่มทวนเฉพาะข้อที่พลาด |
| Atlas | `/atlas` | 30 ท่าแยกตามโซน, หน้ารายละเอียด (รูปจัดท่า + ภาพเอกซเรย์ + ข้อความเต็ม), บันได kVp, หน้าเทียบท่าคล้าย |
| ตั้งค่า | `/settings` | จำนวนการ์ดต่อรอบ, ประเภทรูป, เสียง, สำรองหรือล้างความคืบหน้า |
| Dev (ตอนพัฒนา) | `/dev` | โชว์ทุก component ไว้ตรวจหน้าตา ซ่อนใน production |
| Annotate (ตอนพัฒนา) | `/annotate` | คลิกบนรูปเพื่อบันทึกพิกัด CR แล้วกด Copy JSON ซ่อนใน production |

### 5.1 หน้าทบทวน

- **มือถือ (ออกแบบก่อน):** แถบบนบาง ๆ มีปุ่ม ×, ตัวนับ 07/20 และชื่อโหมด การ์ดอยู่กลางจอ ปุ่มตอบอยู่ชิดล่างให้นิ้วโป้งกดถึง สูงอย่างน้อย 48px
- **เดสก์ท็อป:** การ์ดใหญ่ด้านซ้าย กว้างสุดประมาณ 560px ด้านขวาเป็นคอลัมน์แคบสำหรับคอนโซล ข้อมูลรอบ และคีย์ลัด
- **คีย์ลัด:** Space พลิกการ์ด, 1/2/3 ให้คะแนน, Enter ยืนยัน, H ดูคำใบ้, Esc ออก
- **การโหลดรูป:** โหลดรูปของการ์ด 2 ใบถัดไปไว้ก่อน พลิกแล้วจะไม่กระตุก

## 6. ระบบทวนและการตรวจคำตอบ

- **Leitner 5 กล่อง:** ตอบถูกเลื่อนขึ้น 1 กล่อง ตอบ "เกือบ" อยู่กล่องเดิม ตอบผิดกลับไปกล่อง 1 กล่อง 1 ทวนทุกรอบ กล่อง 2 ทวนทุก 1 วัน กล่อง 3 ทุก 3 วัน กล่อง 4 ทุก 7 วัน และกล่อง 5 ทุก 14 วัน ระบบนี้เข้าใจง่ายกว่า SM-2 และพอสำหรับการ์ดร้อยกว่าใบ
- **การ์ดที่มีหลายขั้นหรือหลายช่อง (โหมด B, C):** ใช้ผลที่แย่ที่สุด เช่น วางกากบาทตรงจุดแต่ตอบมุมหลอดผิด = พลาด
- **การ์ด 1 ใบ = ท่า × โหมด × ประเภทรูป:** เช่น `wrist-stecher:B:photo` ทำให้เห็นชัดว่าผู้เรียนจำชื่อท่าได้แต่ลืม CR หรือไม่
- **ตัวหลอก kVp:** เลือกจากค่าที่มีจริงในชุด {40, 42, 44, 46, 50, 54, 58, 60, 64} โดยเอาค่าที่ใกล้คำตอบมาก่อน
- **การเก็บข้อมูล:** ใช้ localStorage ไม่ต้องล็อกอิน มีปุ่ม export/import เป็นไฟล์ JSON ไว้ย้ายเครื่อง
- **ความสว่างของแผนที่แขน:** คิดจากค่าเฉลี่ยเลขกล่องของการ์ดในโซนนั้นหารด้วย 5

### 6.1 กลุ่มท่าคล้ายกันที่ใช้ทำตัวหลอก

- **Finger:** PA, Oblique, Lateral
- **Thumb:** AP, PA, Oblique, Lateral
- **Hand lateral:** Lateral, Fan Lateral, Lateral Extension, Lateral Flexion
- **Oblique:** Hand Oblique, Both Hand AP Oblique, Wrist Oblique
- **Wrist:** PA, Ulnar dev, Radial dev, Stecher
- **Cross-table:** Forearm Lateral กับ Cross-table, Elbow Lateral กับ Cross-table
- **Elbow:** AP, AP Partial flexion, Oblique lateral rotation, Oblique medial rotation

## 7. โครงข้อมูล

```ts
// src/data/types.ts
export type Region = "finger" | "thumb" | "hand" | "wrist" | "forearm" | "elbow";
export type Landmark =
  | "pip" | "mcp1" | "mcp2" | "mcp3" | "mcp5-both" | "midcarpal" | "scaphoid"
  | "radial-styloid" | "base-mc3" | "mid-forearm" | "mid-elbow" | "lateral-epicondyle";

export interface Position {
  id: string;
  section: string;            // "3.3.6"
  page: number;               // 24
  region: Region;
  name: string;               // ชื่อตามสไลด์
  positioningTh: string;      // ข้อความการจัดท่าจากสไลด์
  cr: {
    textTh: string;
    landmarks: Landmark[];    // ใส่ได้หลายจุด (Wrist Lateral / Oblique)
    angle?: { deg: string; toward: "elbow" };
    targets: { x: number; y: number; r: number }[]; // ค่า 0–1 เทียบกับขนาดรูป
  } | null;                   // null = หน้า 30
  exposure: { kVp: number; mAs: number; sidInch: number; grid: boolean } | null;
  images: { photo: string; photoClean?: string; xray?: string };
  confusableWith: string[];
  tipTh?: string;
}

// ตัวอย่าง 1 ท่าใน src/data/positions.ts (ข้อความจริงให้ถอดจากสไลด์)
{
  id: "wrist-stecher",
  section: "3.3.6",
  page: 24,
  region: "wrist",
  name: "Wrist Stecher",
  positioningTh: "วางปลายแขนบนเตียง คว่ำข้อมือชิดฟิล์ม นิ้วเหยียดตรงแยกเล็กน้อย หรือกำมือเล็กน้อย",
  cr: {
    textTh: "จุดกึ่งกลางแสงลงที่ scaphoid เอียงหลอด 20° ไปทางข้อศอก",
    landmarks: ["scaphoid"],
    angle: { deg: "20", toward: "elbow" },
    targets: [], // เติมจากหน้า /annotate
  },
  exposure: { kVp: 44, mAs: 3, sidInch: 40, grid: false },
  images: {
    photo: "/img/photo/p24-wrist-stecher.webp",
    photoClean: "/img/clean/p24-wrist-stecher.webp",
    xray: "/img/xray/p24-wrist-stecher.webp",
  },
  confusableWith: ["wrist-pa", "wrist-ulnar-deviation", "wrist-radial-deviation"],
  tipTh: "จัดท่าเหมือน Wrist PA แต่หลอดเอียง 20° ไปทางข้อศอก",
}
```

## 8. ดึงรูปจาก PDF

1. **วาง PDF ต้นฉบับ** ทั้ง 2 ไฟล์ไว้ในโฟลเดอร์ `source/` (ใส่ใน .gitignore ไม่ขึ้นเว็บ)
2. **ดึงรูปดิบและเรนเดอร์ทั้งหน้า** ด้วยสคริปต์ด้านล่าง ถ้าเส้นหรือลูกศร CR ในสไลด์วาดด้วย shape ของ PowerPoint รูปดิบที่ดึงออกมาจะ**ไม่มีเส้นพวกนั้น** ก็ได้ภาพสะอาดสำหรับโหมด B ทันที ส่วนภาพทั้งหน้าที่ยังมีเส้นอยู่เก็บไว้ดูตอนใส่พิกัด
3. ถ้าเส้นติดอยู่ในเนื้อรูปเลย ให้ crop หลบ หรือลบด้วยเครื่องมือ healing ในโปรแกรมแต่งรูปเฉพาะรูปนั้น
4. Crop ชื่อท่าและตัวหนังสือที่บอกคำตอบออก ส่วนตัว R/L marker บนภาพเอกซเรย์เก็บไว้ได้
5. ตั้งชื่อไฟล์เป็น `p{หน้า}-{id}.webp` (id ตามตารางข้อ 2) แยกไว้ในโฟลเดอร์ `photo/`, `clean/`, `xray/` แล้วใช้ sharp แปลงเป็น WebP กว้าง 640px และ 1280px
6. เปิดหน้า `/annotate` คลิกจุด CR ทีละรูป ลากเพื่อกำหนดรัศมี r แล้ว Copy JSON ไปวางใน `positions.ts`

```python
# scripts/extract_images.py   (pip install pymupdf)
import fitz, pathlib

PDF = "source/การจัดท่า upper limb(1).pdf"
OUT = pathlib.Path("raw"); OUT.mkdir(exist_ok=True)
doc = fitz.open(PDF)

for pno in range(4, 34):                     # หน้า 5–34 (index เริ่มที่ 0)
    page = doc[pno]
    # 1) รูปดิบที่ฝังอยู่ในสไลด์
    for i, img in enumerate(page.get_images(full=True)):
        data = doc.extract_image(img[0])
        (OUT / f"p{pno+1:02d}-img{i}.{data['ext']}").write_bytes(data["image"])
    # 2) ภาพทั้งหน้า (มีเส้น/ลูกศรที่วาดทับ)
    page.get_pixmap(dpi=200).save(str(OUT / f"p{pno+1:02d}-full.png"))
```

## 9. เครื่องมือที่ใช้สร้าง

| ส่วน | ใช้อะไร | เหตุผล |
|---|---|---|
| Framework | Vite + React + TypeScript + React Router | เป็นเว็บ static ล้วน ไม่ต้องมี backend |
| Styling | CSS Modules + tokens ในข้อ 3 | คุมหน้าตาเองได้ทั้งหมด ไม่ติดหน้าตาสำเร็จรูปของ UI kit |
| Animation | Motion (Framer Motion) | ทำ flip 3D และ spring ตอนลากกากบาท รองรับ reduced motion |
| State | Zustand + persist | เก็บความคืบหน้าลง localStorage |
| Offline | vite-plugin-pwa | ติดตั้งลงมือถือได้ ทวนบนรถได้โดยไม่ต้องมีเน็ต |
| Fonts | @fontsource (เก็บฟอนต์ไว้ในเว็บเอง) | ใช้ได้ตอนออฟไลน์ |
| Test | Vitest | ทดสอบการตรวจคำตอบ ตัวหลอก และ Leitner |
| Deploy | Vercel / Netlify / Cloudflare Pages | ฟรี ได้ลิงก์ส่งให้เพื่อน |

## 10. โครงสร้างไฟล์เมื่อสร้างเสร็จ

```text
collimate/
├── public/
│   ├── img/
│   │   ├── photo/              # รูปจัดท่าที่ crop แล้ว เช่น p15-hand-fan-lateral.webp
│   │   ├── clean/              # รูปจัดท่าที่ไม่มีเส้น CR (ใช้ในโหมด B)
│   │   └── xray/               # ภาพเอกซเรย์ของแต่ละท่า
│   ├── icons/                  # ไอคอน PWA ขนาด 192/512
│   └── favicon.svg             # โลโก้: กรอบ light field + กากบาท
├── source/                     # PDF ต้นฉบับ 2 ไฟล์ (ไม่ขึ้นเว็บ ใส่ใน .gitignore)
├── raw/                        # รูปดิบจาก PDF (ไม่ขึ้นเว็บ ใส่ใน .gitignore)
├── scripts/
│   ├── extract_images.py       # ดึงรูปจาก PDF หน้า 5–34
│   └── optimize-images.mjs     # ใช้ sharp แปลงเป็น WebP 640/1280
├── src/
│   ├── data/
│   │   ├── types.ts
│   │   ├── positions.ts        # ข้อมูล 30 ท่า (ส่วนสำคัญที่สุดของเว็บ)
│   │   ├── landmarks.ts        # จุด CR 12 จุด พร้อมคำอธิบายภาษาไทย
│   │   ├── confusables.ts      # กลุ่มท่าคล้ายกัน
│   │   ├── scenarios.ts        # การ์ดสถานการณ์และทริก
│   │   └── regions.ts          # 6 โซน + path SVG ของแผนที่แขน
│   ├── lib/
│   │   ├── deck.ts             # สร้างชุดการ์ดตามโหมดและโซน
│   │   ├── distractors.ts      # ตัวหลอกชื่อท่า / kVp / จุด CR
│   │   ├── grading.ts          # ตรวจคำตอบและคำนวณระยะ CR
│   │   └── leitner.ts          # ระบบกล่องทวน
│   ├── store/
│   │   └── progress.ts         # Zustand + persist
│   ├── components/
│   │   ├── card/               # Flashcard, CardFace, flip.module.css
│   │   ├── modes/              # IdentifyCard, CRTargetCard, ExposureCard, TwinCard, ScenarioCard
│   │   ├── console/            # KvpStepper, ChipGroup, GridSwitch, ExposeButton
│   │   ├── crosshair/          # Crosshair, Loupe
│   │   ├── ArmMap.tsx
│   │   ├── KvpLadder.tsx
│   │   ├── FilmFrame.tsx
│   │   └── ReportSheet.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Study.tsx
│   │   ├── Report.tsx
│   │   ├── Atlas.tsx
│   │   ├── Settings.tsx
│   │   ├── Dev.tsx             # หน้าโชว์ทุก component ระหว่างพัฒนา
│   │   └── Annotate.tsx        # เครื่องมือใส่พิกัด CR (ใช้ตอนพัฒนา)
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── fonts.css
│   │   └── global.css          # รวม film grain
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   ├── grading.test.ts
│   └── leitner.test.ts
├── .gitignore                  # ใส่ source/ กับ raw/
├── PLAN.md                     # แผนนี้
├── index.html
├── package.json
├── vite.config.ts              # ตั้งค่า vite-plugin-pwa
└── README.md
```

## 11. ลำดับการทำ

| Phase | งาน | เสร็จเมื่อ |
|---|---|---|
| 0 · ข้อมูล | วาง PDF ใน `source/`, ดึงรูป, crop, ตั้งชื่อไฟล์, กรอก `positions.ts` ให้ครบ 30 ท่า | ข้อมูลทุกท่าตรงกับสไลด์ |
| 1 · Design system | tokens, ฟอนต์, FilmFrame, ปุ่ม, การ์ด flip | หน้า `/dev` โชว์ทุก component และดูสวยตั้งแต่ยังไม่มี logic |
| 2 · โหมด A | ระบุท่า, ระบบตัวหลอก, การ์ดท่าคู่ | เล่นครบ 1 รอบบนมือถือได้ลื่น |
| 3 · โหมด B | ทำ `/annotate`, ใส่พิกัด, กากบาท, loupe, ตรวจระยะ | ใส่พิกัดครบ 29 ท่า ทดสอบกรณีถูก/เกือบ/พลาดแล้ว |
| 4 · โหมด C | คอนโซล, ปุ่ม PREP/EXPOSE, ตรวจทีละช่อง, บันได kVp | ทุกท่าตรวจได้ตรงกับตารางในข้อ 2 |
| 5 · ระบบทวน | Leitner, หน้าแรก, แผนที่แขน, MIX, การ์ดสถานการณ์, ใบรายงานผล | ปิดเว็บแล้วเปิดใหม่ ความคืบหน้ายังอยู่ |
| 6 · เก็บงาน | Atlas, Settings, PWA, accessibility, deploy | ให้เพื่อน 3–5 คนลองใช้ แล้วแก้ตามที่ได้ feedback |

### 11.1 เช็กก่อนส่งให้เพื่อนใช้

- เทียบ kVp และมุมหลอดกับสไลด์อีกรอบ เว็บทบทวนที่ข้อมูลผิดจะทำให้เพื่อนจำผิดไปด้วย
- ด้านหน้าการ์ดต้องไม่มีรูปไหนที่ยังเห็นชื่อท่าหรือเส้น CR และ alt text ก็ต้องไม่บอกคำตอบ
- ทดสอบบนจอกว้าง 360px และ Safari บน iPhone เพราะ flip 3D บน Safari มักมีบั๊ก ให้ใส่ทั้ง `backface-visibility` และ `-webkit-backface-visibility` แล้วลองบนเครื่องจริง
- รูปเป็นสื่อการสอนของรายวิชา ควรขออนุญาตอาจารย์ก่อนแชร์ แชร์เป็นลิงก์เฉพาะกลุ่ม และใส่ `noindex` ไว้ไม่ให้ Google ค้นเจอ

---

## ภาคผนวก: Prompt สั่ง Claude Code ทีละ Phase

เซฟไฟล์นี้เป็น `PLAN.md` ที่ root ของโปรเจกต์ วาง PDF ทั้ง 2 ไฟล์ไว้ใน `source/` แล้วสั่งทีละ phase ตรวจงานทุกครั้งก่อนไป phase ถัดไป

### Phase 0–1 · ข้อมูล + Design system

```text
อ่าน PLAN.md ทั้งหมดก่อน แล้วทำแค่ Phase 0–1
- Vite + React + TypeScript, CSS Modules + tokens ตามข้อ 3 ห้ามใช้ UI kit สำเร็จรูป
- ถ้ามี skill frontend-design ให้ใช้ คอนเซปต์ "ห้องอ่านฟิล์มตอนดึก" สีเน้นสีเดียว #FFB547
- ฟอนต์ Bai Jamjuree / IBM Plex Sans Thai / IBM Plex Mono ผ่าน @fontsource
- ห้าม text-transform กับ kVp/mAs และห้ามใส่ letter-spacing กับข้อความไทย
- เขียน scripts/extract_images.py และ scripts/optimize-images.mjs ตามข้อ 8 แล้วบอกวิธีรัน (crop รูปฉันทำเอง)
- สร้าง src/data/positions.ts ให้ครบ 30 ท่าตามตารางในข้อ 2 ใช้ id ตามตาราง (targets ใส่ [] ไว้ก่อน)
- ข้อความ positioningTh และ cr.textTh ให้ถอดจาก PDF ใน source/ หน้า 5–34 ตามจริง ห้ามแต่งเพิ่ม
- ทำหน้า /dev ที่โชว์ทุก component แล้วหยุดรอให้ฉันตรวจก่อนไป Phase 2
```

### Phase 2 · โหมด A

```text
ทำ Phase 2 ตาม PLAN.md (ข้อ 4.1, TwinCard ในข้อ 4.4 และกลุ่มท่าคล้ายในข้อ 6.1)
- lib/deck.ts + lib/distractors.ts: ตัวหลอกชื่อท่าดึงจากกลุ่มท่าคล้ายก่อน แล้วค่อยสุ่มจากโซนเดียวกัน
- โหมดง่าย 4 ตัวเลือก / โหมดยากพลิกแล้วกด ไม่รู้ / เกือบ / รู้แล้ว
- TwinCard โชว์ 2 รูปข้างกันแล้วถามว่าอันไหนคือท่าที่กำหนด
- flip แบบเปิดไฟ viewbox ~450ms, reduced motion เปลี่ยนเป็น fade, preload รูป 2 ใบถัดไป
- คีย์ลัด Space / 1 / 2 / 3 / Enter / H / Esc
- ทดสอบบนจอกว้าง 360px แล้วหยุดรอตรวจ
```

### Phase 3 · โหมด B

```text
ทำ Phase 3 ตาม PLAN.md (ข้อ 4.2)
- ทำหน้า /annotate ก่อน: คลิกวางจุด CR ลากกำหนดรัศมี r แล้ว Copy JSON (ฉันจะใส่พิกัดเองครบ 29 ท่า)
- Crosshair แบบกรอบ light field สีอำพัน + Loupe บนมือถือ
- พิกัดเป็นค่า 0–1 เทียบกรอบรูปจริงหลัง object-fit ไม่ใช่กรอบการ์ด
- lib/grading.ts: ≤ r ตรงจุด, ≤ 2r เกือบ, เกินนั้นพลาด ท่าที่มีจุดถูก 2 จุดให้วัดกับจุดที่ใกล้สุด
- ขั้นถามมุมหลอดเฉพาะ Wrist Stecher กับ Carpal tunnel
- เขียน tests/grading.test.ts แล้วหยุดรอตรวจ
```

### Phase 4 · โหมด C

```text
ทำ Phase 4 ตาม PLAN.md (ข้อ 4.3)
- คอนโซล: KvpStepper (36–70 ทีละ 2 พิมพ์เองได้), ChipGroup mAs 2/3/4/5, SID 40"/72", GridSwitch, มุมหลอด 0°/20°/25–30° พร้อมทิศ
- ExposeButton กดค้าง 2 จังหวะ PREP → EXPOSE หรือกด Enter แทน
- ตรวจทีละช่อง kVp ห่าง 2 = เกือบ ด้านหลังโชว์ KvpLadder ไฮไลต์ท่านี้
- เช็กผลตรวจทุกท่าให้ตรงกับตารางข้อ 2 แล้วหยุดรอตรวจ
```

### Phase 5 · ระบบทวน

```text
ทำ Phase 5 ตาม PLAN.md (ข้อ 4.4, 5 และ 6)
- lib/leitner.ts 5 กล่องตามกติกาข้อ 6 + tests/leitner.test.ts
- store/progress.ts ด้วย Zustand persist และปุ่ม export/import JSON
- หน้าแรก: ArmMap 6 โซน, จำนวนการ์ดที่ต้องทวนวันนี้, ปุ่มโหมด A/B/C/MIX
- โหมด MIX 20 ข้อ คละ A/B/C + ScenarioCard ให้การ์ดที่เคยผิดออกบ่อยขึ้น
- หน้า /report แบบใบรายงานผลเอกซเรย์ + ปุ่มทวนเฉพาะข้อที่พลาด แล้วหยุดรอตรวจ
```

### Phase 6 · เก็บงาน

```text
ทำ Phase 6 ตาม PLAN.md (ข้อ 5 และ 11)
- หน้า /atlas (แยกโซน, หน้ารายละเอียด, บันได kVp, หน้าเทียบท่าคล้าย) และ /settings
- PWA ด้วย vite-plugin-pwa ให้ใช้ออฟไลน์ได้ ฟอนต์ต้องโหลดได้ตอนออฟไลน์
- accessibility: focus ring, สถานะถูก/ผิดมีไอคอนคู่สีเสมอ, alt text ไม่บอกคำตอบ, reduced motion
- ซ่อน /dev กับ /annotate ใน production และใส่ noindex
- เช็ก flip บน Safari iPhone (-webkit-backface-visibility) แล้วเตรียม deploy
```
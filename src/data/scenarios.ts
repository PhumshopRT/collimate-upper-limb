export interface Scenario {
  id: string;
  region: string;
  positionId: string;
  prompt: string;
  options: string[];
  answer: string;
  explain: string;
}
export const scenarios: Scenario[] = [
  {
    id: "scenario-elbow-partial",
    region: "elbow",
    positionId: "elbow-ap-partial-flexion",
    prompt: "ผู้ป่วยเหยียดข้อศอกไม่ได้ ต้องจัดถ่าย AP อย่างไร?",
    options: [
      "ถ่าย AP 2 ภาพ: humerus ชิดแผ่นรับภาพ และ forearm ชิดแผ่นรับภาพ",
      "ฝืนเหยียดแขนให้ตรงแล้วถ่ายภาพเดียว",
      "ถ่าย lateral ภาพเดียวแทน AP",
      "หมุนไหล่ 45° แล้วถ่าย oblique",
    ],
    answer: "ถ่าย AP 2 ภาพ: humerus ชิดแผ่นรับภาพ และ forearm ชิดแผ่นรับภาพ",
    explain: "แยกถ่าย 2 ภาพเพื่อให้เห็นข้อศอกได้ครบโดยไม่ฝืนเหยียดแขน",
  },
  {
    id: "scenario-ring-finger",
    region: "finger",
    positionId: "finger-lateral",
    prompt: "ถ่าย Lateral นิ้วนาง ด้านใดควรชิดแผ่นรับภาพ?",
    options: ["ด้าน Ulna", "ด้าน Radius", "ด้านฝ่ามือ", "ด้านหลังมือ"],
    answer: "ด้าน Ulna",
    explain: "จัดนิ้วนางด้าน Ulna ชิดตัวรับภาพตามสถานการณ์ในเอกสารประกอบ",
  },
  {
    id: "scenario-hand-pa",
    region: "hand",
    positionId: "hand-pa",
    prompt: "ถ่าย Hand PA ท่านั่งควรจัดอย่างไรเพื่อลดระยะห่างจากตัวรับภาพ?",
    options: [
      "ให้ผู้ป่วยนั่งข้างโต๊ะและวางมือบนตัวรับภาพ",
      "ให้ผู้ป่วยยืนแล้วเหยียดแขนลงข้างลำตัว",
      "ให้ผู้ป่วยนอนคว่ำและยกมือเหนือศีรษะ",
      "ให้ผู้ป่วยยืนหันหลังเข้าหาเครื่อง",
    ],
    answer: "ให้ผู้ป่วยนั่งข้างโต๊ะและวางมือบนตัวรับภาพ",
    explain: "จัดผู้ป่วยนั่งข้างโต๊ะ ให้มืออยู่ใกล้ตัวรับภาพและแนบกับเตียงถ่าย",
  },
  {
    id: "scenario-hand-lateral",
    region: "hand",
    positionId: "hand-lateral",
    prompt: "Hand Lateral ที่นิยมใช้ในสไลด์เป็น projection แบบใด?",
    options: ["Lateromedial", "Mediolateral", "PA Oblique", "AP axial"],
    answer: "Lateromedial",
    explain: "สไลด์ระบุท่า Hand Lateral นิยมถ่ายแบบ Lateromedial",
  },
  {
    id: "scenario-ankle-mortise",
    region: "ankle",
    positionId: "lower-ankle-mortise",
    prompt: "ถ่าย Ankle Mortise view (เทคนิคของ Frank) ต้องหมุนขาเข้าด้านในกี่องศา?",
    options: ["15–20°", "45°", "30–45°", "ไม่ต้องหมุนขา (0°)"],
    answer: "15–20°",
    explain: "สไลด์หน้า 40 ระบุเทคนิค Mortise (Frank, 1991) ให้หมุนขาเข้าด้านในเพียง 15–20°",
  },
  {
    id: "scenario-ankle-tibiofibular",
    region: "ankle",
    positionId: "lower-ankle-ap-oblique-45",
    prompt: "หากต้องการประเมินข้อต่อ Tibiofibular joint ด้วยท่า Ankle AP Oblique ต้องหมุนขาเข้าด้านในกี่องศา?",
    options: ["45°", "15–20°", "5–7°", "75°"],
    answer: "45°",
    explain: "สไลด์หน้า 39 ระบุเทคนิคที่ 1 ประเมิน Tibiofibular joint โดยหมุนขาเข้าด้านใน 45°",
  },
  {
    id: "scenario-knee-lateral-angle",
    region: "knee",
    positionId: "lower-knee-lateral",
    prompt: "ท่า Knee Lateral ตามสไลด์ต้องเอียงหลอดเอกซเรย์กี่องศาและไปทางใด?",
    options: [
      "5–7° ไปทางศีรษะ",
      "5–7° ไปทางเท้า",
      "15° ไปทางข้อเท้า",
      "ตั้งฉาก 0° กับแผ่นรับภาพ",
    ],
    answer: "5–7° ไปทางศีรษะ",
    explain: "สไลด์หน้า 49 ระบุ Knee Lateral เอียงหลอดทำมุม 5–7° ไปทางศีรษะ ลงใต้ Medial epicondyle ประมาณ 1 นิ้ว",
  },
  {
    id: "scenario-calcaneus-dorsoplantar",
    region: "calcaneus",
    positionId: "lower-calcaneus-axial-dorsoplantar",
    prompt: "ท่า Calcaneus Axial เทคนิค Dorsoplantar จัดผู้ป่วยนอนท่าใดและเอียงหลอดไปทางไหน?",
    options: [
      "นอนคว่ำ · เอียงหลอด 40° ไปทางเท้า",
      "นอนหงาย · เอียงหลอด 40° ไปทางศีรษะ",
      "นอนตะแคง · ตั้งฉาก 0°",
      "นอนคว่ำ · เอียงหลอด 15° ไปทางศีรษะ",
    ],
    answer: "นอนคว่ำ · เอียงหลอด 40° ไปทางเท้า",
    explain: "สไลด์หน้า 33 เทคนิค Dorsoplantar ให้นอนคว่ำ งอข้อเท้าเข้าหาลำตัว เอียงหลอด 40° ไปทางเท้า ลงด้านหลังข้อเท้า",
  },
  {
    id: "scenario-sesamoid-holly",
    region: "foot",
    positionId: "lower-sesamoid-holly",
    prompt: "ถ่าย Sesamoid ท่าใดให้ผู้ป่วยนั่ง วางส้นเท้า จัดฝ่าเท้าทำมุม 75° กับแนวระดับ และใช้แถบผ้าดึงนิ้วเท้าเข้าหาตัว?",
    options: ["เทคนิคของ Holly", "เทคนิคของ Lewis", "วิธีของ Causton", "วิธีของ Holmblad"],
    answer: "เทคนิคของ Holly",
    explain: "สไลด์หน้า 25 ระบุเทคนิคของ Holly ให้นั่ง วางส้นเท้า จัดฝ่าเท้าทำมุม 75° ใช้แถบผ้าดึงนิ้วเท้าเข้าหาตัว",
  },
  {
    id: "scenario-femur-grid",
    region: "femur",
    positionId: "lower-femur-ap",
    prompt: "ตามตารางสรุปหน้า 7 การถ่ายกระดูกต้นขา (Femur) มีเงื่อนไขการใช้ Grid อย่างไร?",
    options: [
      "ใช้กริดในกรณีต้นขาใหญ่",
      "ไม่ใช้กริดทุกกรณี",
      "ใช้กริดเฉพาะท่า Lateral",
      "ต้องใช้กริดเสมอที่ SID 72 นิ้ว",
    ],
    answer: "ใช้กริดในกรณีต้นขาใหญ่",
    explain: "ตารางสรุปหน้า 7 ระบุหัวข้อกระดูกต้นขา: 66–70 kVp, 16–20 mAs และใช้กริดในกรณีต้นขาใหญ่",
  },
];

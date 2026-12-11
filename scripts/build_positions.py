from pathlib import Path
import json,re,pymupdf

ROOT=Path(__file__).resolve().parents[1]
PDF=ROOT/"source"/"การจัดท่า upper limb(1).pdf"
OUT=ROOT/"src"/"data"
OUT.mkdir(parents=True,exist_ok=True)
rows=[
("3.1.1","finger-pa",5,"finger","Finger (2–5) PA","pip",40),
("3.1.2","finger-oblique",6,"finger","Finger (2–5) Oblique","pip",40),
("3.1.3","finger-lateral",7,"finger","Finger (2–5) Lateral","pip",40),
("3.1.4","thumb-ap",8,"thumb","Thumb AP","mcp1",40),
("3.1.5","thumb-pa",9,"thumb","Thumb PA","mcp1",40),
("3.1.6","thumb-oblique",10,"thumb","Thumb Oblique","mcp1",40),
("3.1.7","thumb-lateral",11,"thumb","Thumb Lateral","mcp1",40),
("3.2.1","hand-pa",12,"hand","Hand PA","mcp3",42),
("3.2.2","hand-oblique",13,"hand","Hand Oblique","mcp3",44),
("3.2.3","hand-lateral",14,"hand","Hand Lateral","mcp2",46),
("3.2.4","hand-fan-lateral",15,"hand","Hand Fan Lateral","mcp2",46),
("3.2.5","hand-lateral-extension",16,"hand","Hand Lateral Extension","mcp2",46),
("3.2.6","hand-lateral-flexion",17,"hand","Hand Lateral Flexion","mcp2",46),
("3.2.7","both-hand-ap-oblique",18,"hand","Both Hand AP Oblique","mcp5-both",44),
("3.3.1","wrist-pa",19,"wrist","Wrist PA","midcarpal",44),
("3.3.2","wrist-lateral",20,"wrist","Wrist Lateral","radial-styloid",46),
("3.3.3","wrist-oblique",21,"wrist","Wrist Oblique","scaphoid",46),
("3.3.4","wrist-ulnar-deviation",22,"wrist","Wrist Ulnar Deviation","scaphoid",44),
("3.3.5","wrist-radial-deviation",23,"wrist","Wrist Radial Deviation","midcarpal",44),
("3.3.6","wrist-stecher",24,"wrist","Wrist Stecher","scaphoid",44),
("3.3.7","wrist-carpal-tunnel",25,"wrist","Wrist Carpal Tunnel","base-mc3",50),
("3.4.1","forearm-ap",26,"forearm","Forearm AP","mid-forearm",54),
("3.4.2","forearm-lateral",27,"forearm","Forearm Lateral","mid-forearm",58),
("3.4.3","forearm-lateral-cross-table",28,"forearm","Forearm Lateral Cross-table","mid-forearm",58),
("3.5.1","elbow-ap",29,"elbow","Elbow AP","mid-elbow",60),
("3.5.1","elbow-ap-partial-flexion",30,"elbow","Elbow AP Partial Flexion",None,None),
("3.5.2","elbow-lateral",31,"elbow","Elbow Lateral","lateral-epicondyle",64),
("3.5.3","elbow-lateral-cross-table",32,"elbow","Elbow Lateral Cross-table","lateral-epicondyle",64),
("3.5.4","elbow-oblique-lateral-rotation",33,"elbow","Elbow AP Oblique — Lateral (External) Rotation","mid-elbow",60),
("3.5.5","elbow-oblique-medial-rotation",34,"elbow","Elbow AP Oblique — Medial (Internal) Rotation","mid-elbow",60),
]
groups=[
["finger-pa","finger-oblique","finger-lateral"],
["thumb-ap","thumb-pa","thumb-oblique","thumb-lateral"],
["hand-lateral","hand-fan-lateral","hand-lateral-extension","hand-lateral-flexion"],
["hand-oblique","both-hand-ap-oblique","wrist-oblique"],
["wrist-pa","wrist-ulnar-deviation","wrist-radial-deviation","wrist-stecher"],
["forearm-lateral","forearm-lateral-cross-table"],
["elbow-ap","elbow-ap-partial-flexion","elbow-oblique-lateral-rotation","elbow-oblique-medial-rotation"],
["elbow-lateral","elbow-lateral-cross-table"],
]
extra_landmarks={
"wrist-lateral":["radial-styloid","midcarpal"],
"wrist-oblique":["scaphoid","midcarpal"],
}
angles={"wrist-stecher":{"deg":"20","toward":"elbow"},"wrist-carpal-tunnel":{"deg":"25–30","toward":"elbow"}}
def clean(s):
    return re.sub(r"\s+"," ",s).strip()
def marker_segment(text,start,end):
    a=text.lower().find(start.lower())
    if a<0:return ""
    a+=len(start)
    b=text.lower().find(end.lower(),a)
    if b<0:return ""
    return clean(text[a:b])
doc=pymupdf.open(PDF)
positions=[]
for section,pid,page_no,region,name,landmark,expected_kvp in rows:
    text=doc[page_no-1].get_text()
    if page_no==30:
        positioning="ถ้าผู้ป่วยไม่สามารถเหยียดแขนได้มาก ให้ถ่าย AP 2 รูป - ภาพแรกเอา Humerus แนบชิดกับฟิล์ม - ส่วนภาพที่สอง เอา Forearm แนบชิดกับฟิล์ม"
        exposure=None
        cr=None
    else:
        # Remove page furniture by starting at the positioning text label.
        pos_start=text.find("เทคนิคการจัดท่า")
        label="เทคนิคการจัดท่า"
        if pos_start<0:
            pos_start=text.find("การจัดท่า")
            label="การจัดท่า"
        cr_start=text.lower().find("central ray",pos_start)
        exp_start=text.lower().find("exposure",cr_start)
        if pos_start<0 or cr_start<0 or exp_start<0:
            raise ValueError(f"Missing positioning/CR/exposure markers on PDF page {page_no}")
        positioning=clean(text[pos_start+len(label):cr_start])
        cr_text=clean(text[cr_start+len("Central ray"):exp_start])
        e_text=text[exp_start:exp_start+180]
        kvp_match=re.search(r"(\d{2})\s*kVp",e_text,re.I)
        mas_match=re.search(r"(\d)\s*mAs",e_text,re.I)
        sid_match=re.search(r"SID\s*(\d+)\s*นิ้ว",e_text,re.I)
        if not kvp_match or not mas_match:
            raise ValueError(f"Missing exposure on PDF page {page_no}: {e_text!r}")
        exposure={"kVp":int(kvp_match.group(1)),"mAs":int(mas_match.group(1)),"sidInch":int(sid_match.group(1)) if sid_match else 40,"grid":False}
        if exposure["kVp"]!=expected_kvp:
            raise ValueError(f"kVp mismatch for {pid}: {exposure['kVp']} != {expected_kvp}")
        cr={"textTh":cr_text,"landmarks":extra_landmarks.get(pid,[landmark]),"targets":[]}
        if pid in angles:cr["angle"]=angles[pid]
    conf=[g for g in groups if pid in g]
    position={
      "id":pid,"chapter":"1.1","section":section,"page":page_no,"region":region,"name":name,
      "positioningTh":positioning,
      "cr":cr,"exposure":exposure,
      "images":{"photo":f"/img/photo/p{page_no:02d}-{pid}.webp","photoClean":f"/img/clean/p{page_no:02d}-{pid}.webp","xray":f"/img/xray/p{page_no:02d}-{pid}.webp"},
      "confusableWith":[x for group in conf for x in group if x!=pid]
    }
    positions.append(position)
for p in positions:
    print(p["page"],p["id"],p["exposure"],"CR="+(p["cr"]["textTh"][:100] if p["cr"] else "null"))
(OUT/"positions.json").write_text(json.dumps(positions,ensure_ascii=False,indent=2),encoding="utf-8")
source = (OUT/"positions.json").read_text(encoding="utf-8")
ts = "import type { Position } from './types';\n\nexport const positions: Position[] = "+source+";\n"
(OUT/"positions.ts").write_text(ts,encoding="utf-8")

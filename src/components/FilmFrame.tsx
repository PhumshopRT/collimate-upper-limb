import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import styles from "./FilmFrame.module.css";
export default function FilmFrame() {
 const [flipped,setFlipped]=useState(false);
 const reduce=useReducedMotion();
 return <button className={styles.frameButton} type="button" onClick={()=>setFlipped(!flipped)} aria-label="พลิกตัวอย่างการ์ด">
  <motion.div key={flipped?"answer":"question"} className={styles.card} initial={reduce?false:{rotateY:flipped?90:-90,opacity:0}} animate={{rotateY:0,opacity:1}} transition={{duration:reduce?0:.45,ease:[.2,.75,.25,1]}}>
   {!flipped?<div className={styles.face}>
    <div className={styles.frameTop}><span className="mono">3.1.1 · p.05</span><span className={styles.filmType}>PHOTO</span></div>
    <div className={styles.placeholder}><div className={styles.crosshair}><i/><b/><em/></div><span className={styles.placeholderText}>วางรูปที่ crop แล้วตรงนี้</span></div>
    <div className={styles.frameFoot}><span>PHOTO / CLEAN</span><span className="mono">640 × 640</span></div>
   </div>:<div className={styles.face+" "+styles.back}><div className={styles.viewboxLabel}>VIEWBOX · ANSWER SIDE</div><strong>Finger (2–5) PA</strong><div className={styles.answerMeta}><span>PIP joint</span><span className="mono">40 kVp</span></div></div>}
  </motion.div>
 </button>;
}

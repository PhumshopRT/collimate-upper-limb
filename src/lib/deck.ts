import { positions } from "../data/positions";
import { confusableGroups } from "../data/confusables";
import { scenarios, type Scenario } from "../data/scenarios";
import { readProgress } from "./progress";
import type { Position } from "../data/types";
export type StudyMode = "A" | "B" | "C" | "MIX";
export type CardMode = "A" | "B" | "C" | "S";
export interface StudyCard { position: Position; mode: CardMode; scenario?:Scenario }
const shuffle = <T,>(a:T[]) => [...a].sort(()=>Math.random()-.5);
export function distractors(target: Position) {
  const group=confusableGroups.find(g=>(g as readonly string[]).includes(target.id)) ?? [];
  const nearby=positions.filter(p=>p.id!==target.id && ((group as readonly string[]).includes(p.id) || p.region===target.region));
  return shuffle(nearby).slice(0,3).map(p=>p.id).concat(shuffle(positions.filter(p=>p.id!==target.id && !nearby.includes(p))).slice(0,Math.max(0,3-nearby.length)).map(p=>p.id)).slice(0,3).map(id=>positions.find(p=>p.id===id)!);
}
export function makeDeck(mode:StudyMode, region="all", count=20, wrongOnly=false):StudyCard[] {
  const progress=readProgress();
  const all=positions.filter(p=>region==="all" || p.region===region);
  let cards:StudyCard[]=[];
  if(mode==="MIX") {
    const candidates:StudyCard[]=all.flatMap(position=>(["A","B","C"] as CardMode[]).filter(m=>m==="A" || (position.cr && position.exposure)).map(mode=>({position,mode})));
    const bonus:StudyCard[]=shuffle(scenarios.filter(s=>region==="all"||s.region===region)).map(s=>({position:positions.find(p=>p.id===s.positionId)!,mode:"S" as CardMode,scenario:s}));
    const sorted=shuffle([...candidates,...bonus]).sort((a,b)=>Number(Boolean(progress[`${b.scenario?.id??b.position.id}:${b.mode}`]?.wrong))-Number(Boolean(progress[`${a.scenario?.id??a.position.id}:${a.mode}`]?.wrong)));
    cards=sorted.slice(0,Math.min(count,sorted.length));
  } else {
    cards=all.filter(p=>mode==="A" || (p.cr && p.exposure)).map(position=>({position,mode}));
  }
  if(wrongOnly) cards=cards.filter(c=>(progress[`${c.scenario?.id??c.position.id}:${c.mode}`]?.wrong ?? 0)>0);
  return shuffle(cards);
}

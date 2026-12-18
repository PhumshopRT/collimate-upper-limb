import { positions } from "../data/positions";
import { confusableGroups } from "../data/confusables";
import { scenarios, type Scenario } from "../data/scenarios";
import { readProgress } from "./progress";
import type { Chapter, Position } from "../data/types";
export type StudyMode = "A" | "B" | "C" | "P" | "MIX";
export type CardMode = "A" | "B" | "C" | "P" | "S";
export interface StudyCard { position: Position; mode: CardMode; scenario?:Scenario }
const shuffle = <T,>(a:T[]) => {
  const copy = [...a];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
export function distractors(target: Position, chapter: Chapter = target.chapter) {
  const group=confusableGroups.find(g=>(g as readonly string[]).includes(target.id)) ?? [];
  const groupIds=group as readonly string[];
  const adjacent:Record<string,string[]>={finger:["thumb"],thumb:["finger","hand"],hand:["thumb","wrist"],wrist:["hand","forearm"],forearm:["wrist","elbow"],elbow:["forearm","humerus"],humerus:["elbow","shoulder"],shoulder:["humerus","scapula","clavicle","ac-joint"],scapula:["shoulder","clavicle"],clavicle:["shoulder","scapula","ac-joint"],"ac-joint":["shoulder","clavicle"],toe:["foot"],foot:["toe","calcaneus","ankle"],calcaneus:["foot","ankle"],ankle:["foot","calcaneus","lower-leg"],"lower-leg":["ankle","knee","femur"],knee:["lower-leg","patella","femur"],patella:["knee","femur"],femur:["knee","patella","lower-leg"]};
  const inGroup=positions.filter(p=>p.chapter===chapter&&p.id!==target.id&&groupIds.includes(p.id));
  const sameRegion=positions.filter(p=>p.chapter===chapter&&p.id!==target.id&&p.region===target.region&&!groupIds.includes(p.id));
  const adjacentRegion=positions.filter(p=>p.chapter===chapter&&p.id!==target.id&&adjacent[target.region]?.includes(p.region));
  const candidates=[...shuffle(inGroup),...shuffle(sameRegion),...shuffle(adjacentRegion)];
  return candidates.filter((p,i,a)=>a.findIndex(x=>x.id===p.id)===i).slice(0,3);
}
export function makeDeck(mode:StudyMode, region="all", count=20, wrongOnly=false, randomize=true, chapter:Chapter="1.1"):StudyCard[] {
  const progress=readProgress();
  const chapterPositions=positions.filter(p=>p.chapter===chapter);
  const all=chapterPositions.filter(p=>region==="all" || p.region===region);
  let cards:StudyCard[]=[];
  if(mode==="P") {
    cards=(randomize?shuffle(all):all).map(position=>({position,mode:"P" as CardMode}));
  } else if(mode==="MIX") {
    const candidates:StudyCard[]=all.flatMap(position=>(["A","B","C"] as CardMode[]).filter(m=>m==="A"||(m==="B"&&position.cr)||(m==="C"&&position.exposure)).map(mode=>({position,mode})));
    const chapterIds=new Set(chapterPositions.map(p=>p.id));
    const scenarioCards:StudyCard[]=scenarios.filter(s=>chapterIds.has(s.positionId)&&(region==="all"||s.region===region)).map(s=>({position:chapterPositions.find(p=>p.id===s.positionId)!,mode:"S" as CardMode,scenario:s}));
    const bonus=randomize?shuffle(scenarioCards):scenarioCards;
    const ordered=randomize?shuffle([...candidates,...bonus]):[...candidates,...bonus];
    const sorted=ordered.sort((a,b)=>Number(Boolean(progress[`${b.scenario?.id??b.position.id}:${b.mode}`]?.wrong))-Number(Boolean(progress[`${a.scenario?.id??a.position.id}:${a.mode}`]?.wrong)));
    cards=sorted.slice(0,Math.min(count,sorted.length));
  } else {
    cards=all.filter(p=>mode==="A"||(mode==="B"&&p.cr)||(mode==="C"&&p.exposure)).map(position=>({position,mode}));
  }
  if(wrongOnly) cards=cards.filter(c=>(progress[`${c.scenario?.id??c.position.id}:${c.mode}`]?.wrong ?? 0)>0);
  return randomize && mode!=="MIX" && mode!=="P" ? shuffle(cards) : cards;
}

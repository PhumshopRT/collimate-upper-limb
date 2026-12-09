const values=[40,42,44,46,50,54,58,60,64];
export default function KvpLadder(){return <div className="kvp-ladder">{values.map((value,i)=><div className={"kvp-step "+(value===46?"selected":"")} key={value}><span className="number">{String(i+1).padStart(2,"0")}</span><b className="number">{value}</b><i/></div>)}</div>}

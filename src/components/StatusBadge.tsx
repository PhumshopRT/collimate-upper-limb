import type { ReactNode } from "react";
export default function StatusBadge({kind="hit",children}:{kind?:"hit"|"miss";children:ReactNode}){return <span className={"status-badge "+kind}><b>{kind==="hit"?"✓":"×"}</b>{children}</span>}

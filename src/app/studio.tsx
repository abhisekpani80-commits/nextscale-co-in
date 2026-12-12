"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [["Services","/services"],["Work","/work"],["Pricing","/pricing"],["About","/about"],["Free tools","/free"],["Articles","/insights"],["Careers","/careers"]];

export function Nav() {
  const [open,set] = useState(false);
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  return <div className="middle" onKeyDown={e=>{
    if(e.key==="Escape"){set(false);toggle.current?.focus()}
  }} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) set(false)}}>
    <button ref={toggle} className="menu" aria-label="Menu" aria-expanded={open} aria-controls="navigation" onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button>
    <nav id="navigation" aria-label="Main" className={open?"opened":""} onClick={()=>set(false)}>
      {links.map(([title,url])=><Link aria-current={path===url||path.startsWith(url+"/")?"page":undefined} key={url} href={url}>{title}</Link>)}
    </nav>
  </div>
}

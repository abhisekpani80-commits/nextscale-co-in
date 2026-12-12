import Link from "next/link";
import { ArrowLeft,ArrowUpRight } from "lucide-react";

export function Tool({title,intro,children,article,articleTitle}:{title:string,intro:string,children:React.ReactNode,article:string,articleTitle:string}){
  return <section className="wrap inner intake">
    <div><Link className="under" href="/free"><ArrowLeft/> All free tools</Link>
      <h1>{title}<em>.</em></h1><p>{intro}</p>
    </div>
    <div><div className="brief">{children}</div>
      <Link className="lineLink" href={"/insights/"+article}>{articleTitle}<ArrowUpRight/></Link>
    </div>
  </section>
}

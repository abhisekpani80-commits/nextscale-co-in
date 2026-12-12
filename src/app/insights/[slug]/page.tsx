import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { articles } from "../articles";
import { SITE_IDENTITY as studio } from "@/lib/routes";

type Props = {params:Promise<{slug:string}>};
export const generateStaticParams = () => articles.map(({slug})=>({slug}));

async function readArticle({params}:Props){
  const {slug}=await params;
  return articles.find(a=>a.slug===slug) ?? notFound();
}

export async function generateMetadata(props:Props){
  const a=await readArticle(props);
  return {title:a.title,description:a.intro,alternates:{canonical:"/insights/"+a.slug},openGraph:{type:"article",title:a.title,description:a.intro}};
}

export default async function Article(props:Props){
  const a=await readArticle(props);
  const structured={"@context":"https://schema.org","@type":"Article",headline:a.title,description:a.intro,
    author:{"@type":"Organization",name:studio.legalName,url:studio.domain},url:studio.domain+"/insights/"+a.slug};
  return <article className="wrap inner reading">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured)}}/>
    <Link className="under" href="/insights"><ArrowLeft/> All articles</Link>
    <div className="label">{a.topic} · NextScale Studio</div>
    <h1>{a.title}</h1><p>{a.intro}</p>
    {a.sections.map(([heading,...lines])=><section key={heading}>
      <h2>{heading}</h2>{lines.map(line=><p key={line}>{line}</p>)}
    </section>)}
    <Link className="pill" href={"/free/"+a.tool}>{a.action}<ArrowUpRight/></Link>
  </article>
}

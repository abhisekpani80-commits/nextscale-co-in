import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { articles } from "../articles";
import { SITE_IDENTITY as studio } from "@/lib/routes";
import { breadcrumbJsonLd } from "@/lib/seo";

type Props = {params:Promise<{slug:string}>};
export const generateStaticParams = () => articles.map(({slug})=>({slug}));

async function readArticle({params}:Props){
  const {slug}=await params;
  return articles.find(a=>a.slug===slug) ?? notFound();
}

export async function generateMetadata(props:Props){
  const a=await readArticle(props);
  return {
    title:a.title,
    description:a.intro,
    alternates:{canonical:"/insights/"+a.slug},
    openGraph:{
      type:"article",
      title:a.title,
      description:a.intro,
      publishedTime:a.published,
      modifiedTime:a.updated,
      authors:[studio.founder],
    },
  };
}

export default async function Article(props:Props){
  const a=await readArticle(props);
  const url = studio.domain+"/insights/"+a.slug;
  const structured={
    "@context":"https://schema.org",
    "@type":"Article",
    headline:a.title,
    description:a.intro,
    image:`${studio.domain}/opengraph-image`,
    datePublished:a.published,
    dateModified:a.updated,
    mainEntityOfPage:{"@type":"WebPage","@id":url},
    author:{"@type":"Person",name:studio.founder,url:studio.domain+"/about"},
    publisher:{"@type":"Organization",name:"NextScale",url:studio.domain,logo:{"@type":"ImageObject",url:studio.domain+"/icon.png"}},
    url,
  };
  return <article className="wrap inner reading">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Articles",path:"/insights"},{name:a.title,path:"/insights/"+a.slug}]))}}/>
    <Link className="under" href="/insights"><ArrowLeft/> All articles</Link>
    <div className="label">{a.topic} · By {studio.founder} · Updated <time dateTime={a.updated}>{a.updated}</time></div>
    <h1>{a.title}</h1><p>{a.intro}</p>
    <section aria-label="Quick answer">
      <h2>Quick answer</h2>
      <p>{a.takeaway}</p>
    </section>
    {a.sections.map(([heading,...lines])=><section key={heading}>
      <h2>{heading}</h2>{lines.map(line=><p key={line}>{line}</p>)}
    </section>)}
    <Link className="pill" href={"/free/"+a.tool}>{a.action}<ArrowUpRight/></Link>
  </article>
}

import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Sculpture} from "../sculpture";
import {SITE_IDENTITY as site} from "@/lib/routes";
import {breadcrumbJsonLd} from "@/lib/seo";

export const metadata={
  title:"Abhisek Pani, Founder of NextScale",
  description:"Meet Abhisek Pani — product developer, author of Build Solo, creator of ExamOS, and founder of NextScale Studio in Bhubaneswar, Odisha, India.",
  alternates:{canonical:"/about"},
};

export default function About(){
 const personSchema = {
  "@context":"https://schema.org",
  "@type":"Person",
  name:site.founder,
  jobTitle:"Founder & Product Developer",
  description:"Product developer, author of Build Solo, and founder of NextScale Studio in Bhubaneswar, Odisha, India.",
  url:`${site.domain}/about`,
  homeLocation:{"@type":"Place",name:"Bhubaneswar, Odisha, India"},
  knowsAbout:["Web Design","WhatsApp Business Automation","Next.js","Service Business Conversion","Google Ads"],
  worksFor:{"@type":"Organization",name:"NextScale",url:site.domain},
  sameAs:[site.socials.linkedin,site.socials.github,site.socials.x],
 };
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(personSchema)}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"About",path:"/about"}]))}}/>
  <section className="hero wrap"><div className="intro">
   <div className="label"><i/> Founder · Odisha, India</div>
   <h1>Abhisek<br/><em>Pani.</em></h1>
   <p>I’m a product developer, the author of <cite>Build Solo</cite> and the founder of NextScale. I work directly with business owners on the words, design and software behind a booking.</p>
   <div className="actions"><Link className="pill" href="/start">Work with me <ArrowUpRight/></Link><a className="under" href={site.socials.linkedin}>LinkedIn <ArrowUpRight/></a></div>
  </div><Sculpture small/></section>
  <section className="chapter"><div className="wrap story"><div className="fixedStory"><div className="label"><i/> How I work</div><h2>From my<br/><em>desk.</em></h2></div>
  <div><article><h3>The first thing I ask for is a conversation.</h3><p>Think about the last person who almost booked. Did they ask about price, availability or what happens next? Bring that question to our first call. Leave out names and personal details.</p></article>
  <article><h3>Then we walk through it on a phone.</h3><p>I want you to see the page your customer sees, tap the same button and read the reply they get. That’s how we catch a confusing step while it’s still easy to change.</p></article>
  <article><h3>What I build outside client work</h3><p>ExamOS is an education project for running timed online tests. The design question there is simple. Can a student see how much time is left, revisit an answer and submit without second-guessing a tap?</p><a className="under" href={site.socials.github}>Find me on GitHub <ArrowUpRight/></a></article></div></div></section>
 </>
}

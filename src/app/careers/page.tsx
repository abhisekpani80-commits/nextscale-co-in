import {ArrowUpRight,Plus} from "lucide-react";
import {SITE_IDENTITY as site} from "@/lib/routes";
export const metadata={title:"Remote jobs in sales, content and web development",alternates:{canonical:"/careers"},description:"Apply to work remotely with NextScale in sales, content strategy or web development."};
const roles=[
 ["Sales Associate","Find service businesses that could use a clearer booking process. Research each prospect, start a conversation, qualify the opportunity and keep a record of follow-ups.","You write concise introductions, listen well on calls and know when to stop following up.","Include a short introduction you’d send to a clinic owner whose website makes booking difficult."],
 ["Content Strategist","Interview founders, turn customer questions into story ideas and plan posts and short videos. Review which pieces lead to conversations with buyers.","You can adapt your writing to someone else’s voice and explain why a topic is worth covering.","Share two published pieces or scripts and explain the audience and goal for one of them."],
 ["Web Developer","Build mobile-friendly websites in React and Next.js. Connect enquiry forms and booking tools, then test the entire journey on desktop and mobile.","You can work in TypeScript, build accessible interfaces and troubleshoot slow pages.","Link to a site you built, tell us what you owned and describe one issue you fixed before launch."]
];
export default function Careers(){
 return <section className="wrap inner"><div className="label"><i/> Careers at NextScale</div>
 <h1>Work <em>with us.</em></h1><p>All three roles are remote. We’ll discuss pay on a call. Choose a role to see the work and what to include in your email.</p>
 <div className="list">{roles.map(([role,what,skills,sample])=><details key={role}>
 <summary>{role}<span>Remote</span><Plus/></summary>
 <p>{what}</p><p>{skills}</p><h3>How to apply</h3><p>Tell us about yourself and when you can start. {sample}</p>
 <a className="pill" href={"mailto:"+site.email+"?subject="+encodeURIComponent("Application: "+role)+"&body="+encodeURIComponent("Hi Abhisek,\n\nI’m applying for the "+role+" role.\n\nAbout me:\nAvailability:\nWork sample:\n")}>Apply by email <ArrowUpRight/></a>
 </details>)}</div><p>Send applications to <a className="under" href={"mailto:"+site.email}>{site.email}</a></p></section>
}

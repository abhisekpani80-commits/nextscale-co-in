import { Tool } from "../tool";
import { LinkMaker } from "./maker";
import { breadcrumbJsonLd, webAppJsonLd } from "@/lib/seo";

export const metadata={
  title:"Free WhatsApp Link Generator (Prefilled Messages)",
  description:"Generate and copy a WhatsApp click-to-chat link (wa.me) with a ready-to-send booking message for your website, Google Business Profile, or Instagram bio.",
  alternates:{canonical:"/free/whatsapp-link"},
};

export default function WhatsApp(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(webAppJsonLd("WhatsApp Link Maker",metadata.description,"/free/whatsapp-link"))}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Free tools",path:"/free"},{name:"WhatsApp link maker",path:"/free/whatsapp-link"}]))}}/>
    <Tool title="WhatsApp link maker" intro="Enter your business number and the first message you’d like a customer to send. Copy the link to your bio or website." article="whatsapp-booking" articleTitle="How to write the first reply"><LinkMaker/></Tool>
  </>
}

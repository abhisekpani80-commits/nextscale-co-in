import { Tool } from "../tool";
import { Check } from "./check";
import { breadcrumbJsonLd, webAppJsonLd } from "@/lib/seo";

export const metadata={
  title:"Free Mobile Booking Page Checklist",
  description:"Test your service website on a phone across six conversion checks and get an instant list of booking fixes.",
  alternates:{canonical:"/free/booking-check"},
};

export default function Page(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(webAppJsonLd("Mobile Booking Page Check",metadata.description,"/free/booking-check"))}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Free tools",path:"/free"},{name:"Booking page check",path:"/free/booking-check"}]))}}/>
    <Tool title="Booking page check" intro="Open your website on a phone. Tick each statement you can confirm, then get your fixes. This is a self-check." article="mobile-booking" articleTitle="Walk through a mobile booking"><Check/></Tool>
  </>
}

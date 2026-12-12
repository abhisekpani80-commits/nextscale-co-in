import { Tool } from "../tool";
import { Calculator } from "./calculator";
import { breadcrumbJsonLd, webAppJsonLd } from "@/lib/seo";

export const metadata={
  title:"Free Cost Per Booking Calculator (INR)",
  description:"Calculate your true cost per enquiry, cost per confirmed booking, and conversion rate in rupees across Google Ads or social campaigns.",
  alternates:{canonical:"/free/enquiry-calculator"},
};

export default function Page(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(webAppJsonLd("Cost Per Booking Calculator",metadata.description,"/free/enquiry-calculator"))}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Free tools",path:"/free"},{name:"Cost per booking",path:"/free/enquiry-calculator"}]))}}/>
    <Tool title="Cost per booking" intro="Start with the example or enter your own numbers. Include ad spend and management fees for the same campaign and period." article="count-bookings" articleTitle="Track the gap between clicks and bookings"><Calculator/></Tool>
  </>
}

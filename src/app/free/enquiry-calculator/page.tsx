import { Tool } from "../tool";
import { Calculator } from "./calculator";
export const metadata={title:"Free cost per booking and enquiry calculator",description:"Use your spend in rupees, enquiries and confirmed appointments to calculate the cost per booking.",alternates:{canonical:"/free/enquiry-calculator"}};
export default function Page(){
  return <Tool title="Cost per booking" intro="Start with the example or enter your own numbers. Include ad spend and management fees for the same campaign and period." article="count-bookings" articleTitle="Track the gap between clicks and bookings"><Calculator/></Tool>
}

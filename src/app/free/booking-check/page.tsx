import { Tool } from "../tool";
import { Check } from "./check";
export const metadata={title:"Free mobile booking page checklist",description:"Check six common points of friction in a mobile service booking and see practical fixes.",alternates:{canonical:"/free/booking-check"}};
export default function Page(){
  return <Tool title="Booking page check" intro="Open your website on a phone. Tick each statement you can confirm, then get your fixes. This is a self-check." article="mobile-booking" articleTitle="Walk through a mobile booking"><Check/></Tool>
}

import { Tool } from "../tool";
import { LinkMaker } from "./maker";
export const metadata={title:"Free WhatsApp link generator with prefilled messages",description:"Create and copy a WhatsApp click-to-chat link for your business with a message of your choice.",alternates:{canonical:"/free/whatsapp-link"}};
export default function WhatsApp(){
  return <Tool title="WhatsApp link maker" intro="Enter your business number and the first message you’d like a customer to send. Copy the link to your bio or website." article="whatsapp-booking" articleTitle="How to write the first reply"><LinkMaker/></Tool>
}

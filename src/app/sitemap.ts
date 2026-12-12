import type { MetadataRoute } from "next";
import { SITE_IDENTITY as site } from "@/lib/routes";
import { articles } from "./insights/articles";
export default function sitemap():MetadataRoute.Sitemap{
  const paths = ["/","/services","/work","/about","/pricing","/start","/careers",
    "/insights",...articles.map(a=>"/insights/"+a.slug),"/free","/free/booking-check",
    "/free/whatsapp-link","/free/enquiry-calculator","/legal/privacy","/legal/terms",
    "/legal/refund","/legal/cookies","/legal/disclaimer"];
  return paths.map(path=>({url:site.domain+path}));
}

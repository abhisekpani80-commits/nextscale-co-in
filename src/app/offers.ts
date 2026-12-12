export const offers = [
  {
    id:"landing", name:"Landing page", amount:7500, monthly:false,
    pitch:"One offer, one page and one way to enquire.",
    includes:["Up to six sections with your copy and photos","Responsive design, WhatsApp link and enquiry form","One round of changes and launch support"],
    excludes:"Domain and hosting billed separately."
  },
  {
    id:"website", name:"Business website", amount:15000, monthly:false,
    pitch:"Give each service the space to explain how it works.",
    includes:["Up to five pages, designed for phones and desktops","Copy editing, map, enquiry form and WhatsApp link","Search titles, descriptions and two rounds of changes"],
    excludes:"Domain, hosting, online payments and ongoing edits cost extra."
  },
  {
    id:"whatsapp", name:"WhatsApp booking", amount:12000, monthly:false,
    pitch:"Collect appointment requests when your team is away.",
    includes:["One WhatsApp number and one booking flow","Up to ten answers to common questions","Team handoff, setup walkthrough and reply testing"],
    excludes:"Provider and messaging fees are separate. Calendar sync and custom AI are quoted individually."
  },
  {
    id:"content", name:"Founder content", amount:6000, monthly:true,
    pitch:"Turn what you know into a month of LinkedIn posts.",
    includes:["One interview and a monthly content plan","Eight written posts for one LinkedIn profile","One edit per post and a monthly performance review"],
    excludes:"Video production, design and inbox management are separate."
  },
  {
    id:"search", name:"Google Ads", amount:5000, monthly:true,
    pitch:"Reach people searching for a specific service.",
    includes:["One search campaign for one location","Keyword research, ad copy and weekly adjustments","Monthly report on spend and enquiries"],
    excludes:"You pay your ad budget directly to Google. A new landing page is separate."
  }
];
export const fee = (offer: typeof offers[number]) =>
  "₹"+offer.amount.toLocaleString("en-IN")+(offer.monthly?" / month":"");


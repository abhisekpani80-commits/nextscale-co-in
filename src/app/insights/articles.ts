export const articles = [
  {
    slug: "whatsapp-booking",
    topic: "WhatsApp",
    published: "2026-12-01",
    updated: "2026-12-12",
    title: "What to say when a booking request arrives after hours",
    intro:
      "A customer asks whether Tuesday at 6 pm is free. Your team has gone home. What can you say now without promising a slot nobody has checked?",
    takeaway:
      "An effective after-hours WhatsApp auto-reply confirms your opening hours, repeats the customer's requested day or service, promises an exact morning reply time your team can meet, and asks for one backup slot so reception can confirm the booking in one message.",
    sections: [
      [
        "Read the question before writing the greeting",
        "Imagine asking a studio for a Tuesday haircut and getting a menu of every service it offers. Now you have to find the right option and ask again. Look at a few recent enquiries and separate the ones that already include a service and time from those that simply say hello.",
      ],
      [
        "Write two short replies",
        "For a request that already includes a time, try “Thanks for asking about Tuesday at 6. We open at 10 tomorrow. We’ll check the diary and reply here then. Is there another time that works if 6 is taken?” Replace the hours with your own. Only offer a reply time your team can meet.",
        "For a new conversation, try “Which service would you like, and what day works best?” Put your hours in the greeting. If they arrived from a specific service page, include the service in the opening message so they can skip that question.",
      ],
      [
        "Decide who owns the morning reply",
        "Give one person the first pass through overnight requests. They check availability, reply with the exact date and time, and mark the conversation confirmed only when the customer accepts. If the requested slot is full, suggest the nearest two alternatives.",
      ],
      [
        "Try it on a busy day",
        "Ask someone to send a request just after closing. The next morning, check whether a colleague can finish that booking without asking the customer to repeat anything. If a detail is missing, add one question to the flow and try again.",
      ],
    ],
    tool: "whatsapp-link",
    action: "Make a WhatsApp link",
  },
  {
    slug: "mobile-booking",
    topic: "Web design",
    published: "2026-12-01",
    updated: "2026-12-12",
    title: "Can a stranger book your service from a phone?",
    intro:
      "You already know where every button on your site goes. A first-time visitor can show you which ones need a better label.",
    takeaway:
      "Most mobile booking drop-offs happen when starting fees are unclear or a 'Book now' button opens an empty WhatsApp chat. Label each fee with what it covers, match button copy to the next screen, and prefill the service name in the chat draft.",
    sections: [
      [
        "Give them a task with a constraint",
        "Hand a friend a phone and a specific request. For example, “Find an evening check-up near work, see what the first visit costs and ask for Tuesday.” Start on the same page your social profile links to. Stop before they send an actual request.",
      ],
      [
        "Watch where they scroll back",
        "Resist the urge to point. If they scroll past the price and come back, look at the words around it. A single amount below a row of services often raises a new question. Does it cover a first visit, a consultation or the full treatment? Label the fee with the thing it buys.",
      ],
      [
        "Match the button to the next screen",
        "A button labelled “Book now” suggests a calendar or a confirmed slot. If it opens an empty chat, a visitor has to work out what to say. Try “Ask for an evening slot” and put a draft request in the chat. Leave room to change the day.",
      ],
      [
        "Repeat after one change",
        "Change the first thing that caused a pause. Give a second person the same task. Write down where they stop and whether they can explain what will happen next. A faster tap means little if they walk away thinking a booking is confirmed when it is still pending.",
      ],
    ],
    tool: "booking-check",
    action: "Run the six checks",
  },
  {
    slug: "count-bookings",
    topic: "Measurement",
    published: "2026-12-01",
    updated: "2026-12-12",
    title: "What did that new booking actually cost?",
    intro:
      "A campaign can make the phone busy and still leave the calendar empty. Here’s a simple way to follow one month of enquiries all the way to a booking.",
    takeaway:
      "To find your true cost per booking, divide total campaign spend (ad spend plus management fee) by confirmed bookings from that same month's enquiry cohort—not by clicks or WhatsApp taps. Track attended visits separately if no-shows are common.",
    sections: [
      [
        "Use one group of customers",
        "Pick one campaign and one month. List the people who first contacted you through it that month. If someone sent three messages and called once, give them one row. Leave out anyone who only opened WhatsApp. You can’t tell from that tap whether they pressed send.",
      ],
      [
        "Keep the dates together",
        "Suppose a customer messages on 30 June and books on 2 July. If you’re measuring June’s enquiries, their booking belongs with the June group. Choose the same follow-up window for each group so recent enquiries get the same chance to book.",
      ],
      [
        "Work through a sample month",
        "Say you spend ₹9,000 on ads and ₹3,000 on management. Forty people enquire and eight confirm. Divide ₹12,000 by 40 and you get ₹300 per enquiry. Divide the same total by eight and each confirmed booking costs ₹1,500. Eight out of forty gives a 20% booking rate.",
        "If two of those people cancel, the cost per attended appointment rises to ₹2,000. Keep a separate column for attendance if missed visits are common.",
      ],
      [
        "Choose the next experiment",
        "Read the enquiries that went quiet. If most people disappear after asking for a fee, put a starting price on the page and track the next group. You might get fewer messages. Compare confirmed bookings and total spend before deciding whether the change helped.",
      ],
    ],
    tool: "enquiry-calculator",
    action: "Calculate your booking cost",
  },
];

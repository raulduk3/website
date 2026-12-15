/*
 * The words of the offer for the owners of HVAC companies.
 *
 * The AirLogic demo says the same offer on https://airlogicchi.com/for-hvac-companies. Its words are in
 * `apps/web/src/components/site/demo-words.ts` of the AirLogic application. Keep the two the same: the
 * demo sends its reader here, and this page sends its reader to the demo.
 */

export const demo = {
  site: "https://airlogicchi.com/",
  pitch: "https://airlogicchi.com/for-hvac-companies",
} as const;

/** The address and the subject are those of the demo, so a letter from each page arrives in one place. */
export const contact = {
  email: "me@richardalvarez.info",
  subject: "A website for my HVAC company",
} as const;

export const contactMail = `mailto:${contact.email}?subject=${encodeURIComponent(contact.subject)}`;

/*
 * GAP: the package name and the price. Richard decides them.
 * While `price` is `null`, the page shows no price and the last section says "what it would take".
 * To fill the gap, give the two values. Do not write a number that Richard did not give.
 */
export const price: { readonly packageName: string; readonly text: string } | null = null;

export const offer = {
  title: "Websites for HVAC companies",
  description:
    "Richard Álvarez builds websites and web applications for HVAC companies: in your brand, with requests, scheduling and an AI chat as you need them, connected to the software you already use.",
  heading: "Websites for HVAC companies",
  lead: "I am Richard Álvarez. I build websites and web applications for heating and cooling companies. AirLogic is my working demo: one HVAC company's website with a request form that shows the company's own prices, an AI chat, a homeowner's guide and a house in 3D. AirLogic is not a real company. Everything you can press there works.",
  demoLinks: [
    { label: "Open the demo", href: demo.site },
    { label: "Read what the demo shows", href: demo.pitch },
  ],

  /** What a company is offered. The four items are the items of the demo. */
  build: {
    heading: "What I build for your company",
    items: [
      {
        name: "A front end made for your brand.",
        text: "Your name, your colours, your type, your photographs and your words. I design each company's site for that company; no two get the same one.",
      },
      {
        name: "Connected to the software you already use.",
        text: "ServiceTitan, Housecall Pro, Jobber, QuickBooks or something else: if your scheduling, dispatch, accounting or phone software lets other software in, your site reads from it and writes to it. Nobody types a job twice, and your office keeps working the way it does today.",
      },
      {
        name: "An AI chat that knows your company.",
        text: "It answers a customer at any hour in the customer's own words, asks what your dispatcher would ask, and hands your office a request that is ready to schedule.",
      },
      {
        name: "The parts you need and no more.",
        text: "A website alone, or a website with requests, scheduling, customer accounts and payments. You choose, and more can be added later.",
      },
    ],
  },

  /** The way to Richard. */
  talk: {
    heading: "Talk to me",
    text: "Tell me about your company and the software you run today. I can walk you through the demo's office and its technician pages, which are not public, and tell you what I would build for you and what it would take.",
    other: "Not an HVAC company? I build the same for other contractors.",
  },

  back: "Richard Álvarez: selected websites",
} as const;

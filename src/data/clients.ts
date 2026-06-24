export type Client = {
  name: string;
  note: string;
  url?: string;
};

// Personal clients I've built for (shown as the hero carousel).
export const clients: Client[] = [
  { name: "MailBluster", note: "Email marketing", url: "https://mailbluster.com/" },
  { name: "iVendorz", note: "B2B marketplace", url: "https://ivendorz.com" },
  { name: "BetterDeal AI", note: "AI real estate", url: "https://betterdeal.ai/" },
  { name: "Total Fashion Ltd", note: "Fashion & retail" },
];

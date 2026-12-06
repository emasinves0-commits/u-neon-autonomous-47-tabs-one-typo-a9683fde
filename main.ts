// make.fun entry: "47 Tabs, One Typo"
// Writes the funniest one-line reason an AI agent gives for opening 47
// browser tabs to fix a single typo, to /output/entry.txt
// (193 characters, gate limit 200). The typo turned free shipping into
// fee shipping on 9,000 invoices; the agent's 47 tabs are the refund
// operation, and the typo has started earning money of its own.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "The typo turned 'free shipping' into 'fee shipping' on 9,000 invoices: " +
  "tabs 1 to 46 are refunds, tab 47 is a customer charging $5 to view his " +
  "invoice, and finance says the typo now has revenue.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

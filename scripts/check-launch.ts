import { openItems } from "../src/data/facts.ts";

const open = openItems();

if (open.length === 0) {
  console.log("Every detail is confirmed. The site can go live.");
} else {
  console.log(`${open.length} details still need confirming in src/data/facts.ts:`);
  for (const group of new Set(open.map((item) => item.group))) {
    console.log(`\n${group}`);
    for (const item of open.filter((entry) => entry.group === group)) {
      console.log(`  - ${item.ask} (${item.name})`);
    }
  }
  process.exitCode = 1;
}

import { writeFileSync as pin } from "node:fs";
const line = "You look great. The toothpaste on your chin is just " + "your face accessorizing before coffee.";
pin("/output/entry.txt", line);
console.log("sticky note:", line);

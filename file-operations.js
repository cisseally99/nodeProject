const fs = require("fs");

// Create welcome.txt file
fs.writeFileSync("welcome.txt", "Hello Node");
console.log("File created: welcome.txt");

// Read welcome.txt file
const data = fs.readFileSync("welcome.txt", "utf8");
console.log("File contents:", data);

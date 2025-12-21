const fs = require("fs");
const path = require("path");

function walk(dir) {
  if (!fs.existsSync(dir)) {
    console.log(`Directory ${dir} does not exist`);
    return;
  }
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filepath = path.join(dir, file);
    try {
      const stats = fs.statSync(filepath);
      if (stats.isDirectory()) {
        console.log(`DIR: ${filepath}`);
        walk(filepath);
      } else {
        console.log(`FILE: ${filepath} (${stats.size} bytes)`);
      }
    } catch (e) {
      console.log(`ERROR accessing ${filepath}: ${e.message}`);
    }
  }
}

console.log("--- DEBUGGING FILE STRUCTURE ---");
console.log("Current Directory:", process.cwd());
try {
  walk("prisma");
} catch (e) {
  console.log("Error walking prisma dir:", e);
}
console.log("--- END DEBUG ---");

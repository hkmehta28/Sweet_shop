const fs = require('fs');
const path = require('path');

function walk(dir) {
  try {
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
  } catch (e) {
     console.log(`ERROR walking ${dir}: ${e.message}`);
  }
}

console.log("--- DEBUGGING FILE STRUCTURE ---");
console.log("Current Directory:", process.cwd());
console.log("Listing contents of current directory:");
try {
    const rootFiles = fs.readdirSync('.');
    console.log(rootFiles.join(', '));
} catch(e) { console.log(e); }

console.log("\nListing contents of prisma:");
walk('prisma');
console.log("--- END DEBUG ---");

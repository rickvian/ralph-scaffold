#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// The source 'scripts' directory inside the package
const sourceDir = path.resolve(__dirname, '../scripts');
// The destination 'scripts' directory in the user's project
const targetDir = path.resolve(process.cwd(), 'scripts');
console.log(`\nYou can read ralph-usage-guide.md for more info.`)
console.log(`\n🚀 Scaffolding Ralph scripts...`);

try {
  if (!fs.existsSync(sourceDir)) {
    console.error(`Error: Source directory not found at ${sourceDir}`);
    process.exit(1);
  }

  // Use fs.cpSync if available (Node.js 16.7.0+), otherwise fallback or manually copy
  // Since we want to be broadly compatible, let's just implement a simple recursive copy
  // or use fs.cpSync if it is available. Use cpSync for simplicity as it covers 'recursive'.
  if (fs.cpSync) {
      fs.cpSync(sourceDir, targetDir, { recursive: true });
  } else {
      // Fallback for older Node versions
       copyRecursiveSync(sourceDir, targetDir); 
  }

  console.log(`✅ 'scripts/ralph' has been created in ${process.cwd()}`);
  
  // Make the shell script executable
  const scriptPath = path.join(targetDir, 'ralph', 'ralph.sh');
  if (fs.existsSync(scriptPath)) {
      try {
          fs.chmodSync(scriptPath, '755');
      } catch (e) {
         console.warn(`⚠️  Warning: Could not make ${scriptPath} executable. You may need to run 'chmod +x ${scriptPath}' manually.`);
      }
  }

  console.log(`\nYou can now use the Ralph scripts in your workflow.`);
  
} catch (err) {
  console.error('❌ Error scaffolding files:', err);
  process.exit(1);
}

function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();

  if (isDirectory) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

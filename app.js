import os from 'os';
import fs from 'fs/promises';

// PART A – OS MODULE
try {
  console.log('Free Memory:', os.freemem());
  console.log('CPU Cores:', os.cpus().length);
} catch (error) {
  console.log('OS Error:', error.message);
}

// PART B – FS MODULE
async function fileOperations() {
  try {
    // Create data.txt
    await fs.writeFile('data.txt', 'Hello World');

    // Create Readme.md
    await fs.writeFile('Readme.md', '## This is first line in Readme');

    // Read data.txt
    const data = await fs.readFile('data.txt', 'utf-8');
    console.log(data);

    // Append second line
    await fs.appendFile('data.txt', '\nThis is second line');

    // Delete Readme.md
    await fs.unlink('Readme.md');
  } catch (error) {
    console.log('FS Error:', error.message);
  }
}

fileOperations();

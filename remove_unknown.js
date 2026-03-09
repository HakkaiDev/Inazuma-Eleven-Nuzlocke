import fs from 'fs';

const content = fs.readFileSync('src/data/characters.ts', 'utf-8');

// The file exports INAZUMA_CHARACTERS array.
// We can just parse it or use regex, but since it's a JS file, we can read it, filter, and write back.
// Actually, let's just use string replacement or regex to remove lines with name: "???"

const lines = content.split('\n');
const filteredLines = lines.filter(line => !line.includes('name: "???"'));

fs.writeFileSync('src/data/characters.ts', filteredLines.join('\n'));
console.log(`Removed ${lines.length - filteredLines.length} lines with "???"`);

import fs from 'fs';

const html = fs.readFileSync('page.html', 'utf-8');
const regex = /data-chara-name="([^"]+)"/g;
let match;
const characters = [];
while ((match = regex.exec(html)) !== null) {
  characters.push(match[1]);
}
console.log(characters.slice(0, 10));

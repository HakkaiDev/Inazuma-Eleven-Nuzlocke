import fs from 'fs';

const html = fs.readFileSync('page88.html', 'utf-8');
const regex = /<span class="name">([^<]+)<\/span>/g;
let match;
let count = 0;
while ((match = regex.exec(html)) !== null) {
  count++;
}
console.log(`Found ${count} names`);

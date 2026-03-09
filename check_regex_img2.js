import fs from 'fs';

const html = fs.readFileSync('page88.html', 'utf-8');
const regex = /<div class="nameBox">[\s\S]*?<img src="([^"]+)"[\s\S]*?<span class="name">([^<]+)<\/span>/g;
let match;
let count = 0;
while ((match = regex.exec(html)) !== null) {
  count++;
  if (count <= 3) {
    console.log(match[1], match[2].trim());
  }
}
console.log(`Found ${count} matches`);

import fs from 'fs';

const html = fs.readFileSync('page88.html', 'utf-8');
const index = html.indexOf('nameBox');
console.log(html.substring(index - 200, index + 1000));

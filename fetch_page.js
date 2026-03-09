import https from 'https';
import fs from 'fs';

https.get('https://zukan.inazuma.jp/en/chara_list/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    fs.writeFileSync('page.html', data);
    console.log('Saved to page.html');
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});

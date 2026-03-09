import https from 'https';
import fs from 'fs';

https.get('https://zukan.inazuma.jp/en/chara_list/?page=2', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    fs.writeFileSync('page2.html', data);
    console.log('Saved to page2.html');
  });
});

import https from 'https';
import fs from 'fs';

https.get('https://zukan.inazuma.jp/en/chara_list/?page=88', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    fs.writeFileSync('page88.html', data);
    console.log('Saved to page88.html');
  });
});

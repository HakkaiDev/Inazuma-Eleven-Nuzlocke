import https from 'https';
import fs from 'fs';

https.get('https://zukan.inazuma.jp/en/chara_list/?page=110', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const regex = /data-chara-name="([^"]+)"/g;
    let match;
    let count = 0;
    while ((match = regex.exec(data)) !== null) {
      count++;
    }
    console.log(`Page 110 has ${count} characters`);
  });
});

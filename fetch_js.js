import https from 'https';
import fs from 'fs';

https.get('https://dxi4wb638ujep.cloudfront.net/1/prd/assets/4/js/shared.js', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    fs.writeFileSync('shared.js', data);
    console.log('Saved to shared.js');
  });
});

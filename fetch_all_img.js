import https from 'https';
import fs from 'fs';

const TOTAL_PAGES = 109;
const BATCH_SIZE = 5;

const fetchPage = (page, retries = 3) => {
  return new Promise((resolve, reject) => {
    https.get(`https://zukan.inazuma.jp/en/chara_list/?page=${page}`, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        const regex = /<div class="nameBox">[\s\S]*?<img src="([^"]+)"[\s\S]*?<span class="name">([^<]+)<\/span>/g;
        let match;
        const pageChars = [];
        while ((match = regex.exec(data)) !== null) {
          let imageUrl = match[1];
          let name = match[2].replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&quot;/g, '"').trim();
          
          if (name !== '???') {
            pageChars.push({ name, imageUrl });
          }
        }
        
        // The page might have 50 characters, but some might be "???".
        // Let's just resolve with whatever we found.
        // If we found 0 characters and it's not page 109, maybe it failed.
        if (pageChars.length === 0 && page !== TOTAL_PAGES && data.includes('<div class="nameBox">')) {
            // It just means all characters on this page are ???
            resolve({ page, chars: pageChars });
        } else if (!data.includes('<div class="nameBox">') && page !== TOTAL_PAGES) {
          if (retries > 0) {
            console.log(`Page ${page} returned no nameBox. Retrying...`);
            setTimeout(() => resolve(fetchPage(page, retries - 1)), 1000);
          } else {
            console.log(`WARNING: Page ${page} returned no nameBox after retries.`);
            resolve({ page, chars: pageChars });
          }
        } else {
          resolve({ page, chars: pageChars });
        }
      });
    }).on('error', (err) => {
      if (retries > 0) {
        console.log(`Page ${page} error: ${err.message}. Retrying...`);
        setTimeout(() => resolve(fetchPage(page, retries - 1)), 1000);
      } else {
        reject(err);
      }
    });
  });
};

const run = async () => {
  console.log('Fetching characters with images...');
  const allCharacters = [];
  for (let i = 1; i <= TOTAL_PAGES; i += BATCH_SIZE) {
    const promises = [];
    for (let j = 0; j < BATCH_SIZE && i + j <= TOTAL_PAGES; j++) {
      promises.push(fetchPage(i + j));
    }
    const results = await Promise.all(promises);
    results.forEach(({ page, chars }) => {
      allCharacters.push(...chars);
    });
    console.log(`Fetched pages ${i} to ${Math.min(i + BATCH_SIZE - 1, TOTAL_PAGES)}`);
    await new Promise(r => setTimeout(r, 500));
  }
  
  console.log(`Total characters: ${allCharacters.length}`);
  
  const tsContent = `export interface Character {
  id: string;
  name: string;
  imageUrl?: string;
}

export const INAZUMA_CHARACTERS: Character[] = [
${allCharacters.map((char, index) => `  { id: '${index + 1}', name: ${JSON.stringify(char.name)}, imageUrl: ${JSON.stringify(char.imageUrl)} }`).join(',\n')}
];
`;
  
  fs.writeFileSync('src/data/characters.ts', tsContent);
  console.log('Saved to src/data/characters.ts');
};

run();

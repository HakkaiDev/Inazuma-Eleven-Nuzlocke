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
        const regex = /<span class="name">([^<]+)<\/span>/g;
        let match;
        const pageChars = [];
        while ((match = regex.exec(data)) !== null) {
          let name = match[1].replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&quot;/g, '"').trim();
          pageChars.push(name);
        }
        
        if (pageChars.length < 50 && page !== TOTAL_PAGES) {
          if (retries > 0) {
            console.log(`Page ${page} returned ${pageChars.length} chars. Retrying...`);
            setTimeout(() => resolve(fetchPage(page, retries - 1)), 1000);
          } else {
            console.log(`WARNING: Page ${page} returned ${pageChars.length} chars after retries.`);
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
  console.log('Fetching characters...');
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
}

export const INAZUMA_CHARACTERS: Character[] = [
${allCharacters.map((name, index) => `  { id: '${index + 1}', name: ${JSON.stringify(name)} }`).join(',\n')}
];
`;
  
  fs.writeFileSync('src/data/characters.ts', tsContent);
  console.log('Saved to src/data/characters.ts');
};

run();

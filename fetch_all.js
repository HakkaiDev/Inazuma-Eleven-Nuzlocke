import https from 'https';
import fs from 'fs';

const TOTAL_PAGES = 109;
const BATCH_SIZE = 10;
const characters = [];

const fetchPage = (page) => {
  return new Promise((resolve, reject) => {
    https.get(`https://zukan.inazuma.jp/en/chara_list/?page=${page}`, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        const regex = /data-chara-name="([^"]+)"/g;
        let match;
        const pageChars = [];
        while ((match = regex.exec(data)) !== null) {
          // Decode HTML entities if any
          let name = match[1].replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&quot;/g, '"');
          pageChars.push(name);
        }
        resolve(pageChars);
      });
    }).on('error', reject);
  });
};

const run = async () => {
  console.log('Fetching characters...');
  for (let i = 1; i <= TOTAL_PAGES; i += BATCH_SIZE) {
    const promises = [];
    for (let j = 0; j < BATCH_SIZE && i + j <= TOTAL_PAGES; j++) {
      promises.push(fetchPage(i + j));
    }
    const results = await Promise.all(promises);
    results.forEach(pageChars => characters.push(...pageChars));
    console.log(`Fetched pages ${i} to ${Math.min(i + BATCH_SIZE - 1, TOTAL_PAGES)}`);
  }
  
  // Deduplicate and format
  const uniqueChars = [...new Set(characters)];
  console.log(`Total unique characters: ${uniqueChars.length}`);
  
  const tsContent = `export interface Character {
  id: string;
  name: string;
}

export const INAZUMA_CHARACTERS: Character[] = [
${uniqueChars.map((name, index) => `  { id: '${index + 1}', name: ${JSON.stringify(name)} }`).join(',\n')}
];
`;
  
  fs.writeFileSync('src/data/characters.ts', tsContent);
  console.log('Saved to src/data/characters.ts');
};

run();

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');

function findPngs(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(findPngs(fullPath));
    } else if (entry.name.endsWith('.png')) {
      results.push(fullPath);
    }
  }
  return results;
}

async function convert() {
  const pngs = findPngs(publicDir);
  console.log(`Found ${pngs.length} PNG files`);

  for (const png of pngs) {
    const webp = png.replace(/\.png$/, '.webp');
    const stat = fs.statSync(png);
    const sizeBefore = (stat.size / 1024).toFixed(1);

    await sharp(png).webp({ quality: 82 }).toFile(webp);

    const sizeAfter = (fs.statSync(webp).size / 1024).toFixed(1);
    const saved = (100 - (sizeAfter / sizeBefore) * 100).toFixed(0);
    console.log(`${path.basename(png)} → .webp  ${sizeBefore}KB → ${sizeAfter}KB  (-${saved}%)`);

    // Remove original PNG
    fs.unlinkSync(png);
  }
  console.log('\nDone! All PNGs converted to WebP and originals removed.');
}

convert().catch(console.error);

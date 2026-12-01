import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dest = path.join(root, 'dist');
const entries = ['index.html','contact.html','repertoire.html','favicon.ico','CNAME','assets'];
rmSync(dest,{recursive:true,force:true});
mkdirSync(dest,{recursive:true});
for(const entry of entries) cpSync(path.join(root,entry),path.join(dest,entry),{recursive:true});

// MP3 stubs are < 10 KB. Replace any file with a real recorded sample,
// run npm run build, and that track becomes a working Listen button automatically.
const threshold = 10_000;
let ready = 0;
let output = readFileSync(path.join(dest,'index.html'),'utf8');
output = output.replace(/<li class="song-row"[^>]*>[\s\S]*?<\/li>/g, row => {
  const match = row.match(/data-audio="([^"]+\.mp3)"/);
  if (!match) return row;
  let bytes = 0;
  try { bytes = statSync(path.join(root, match[1])).size; } catch {}
  if (bytes <= threshold) return row;
  ready++;
  return row
    .replace('data-has-audio="false"','data-has-audio="true"')
    .replace(/ class="preview-button preview-pending"/,' class="preview-button"')
    .replace(/ disabled=""/,'')
    .replace(/ aria-label="Audio preview for ([^"]+) coming soon"/,' aria-label="Play audio preview for $1"')
    .replace(/ title="Audio preview coming soon — recording to be added"/,' title="Play this song sample"')
    .replace('<span>Coming soon</span>','<span>Listen</span>');
});
const countText = /(<button[^>]+data-filter="audio"[^>]*><span>)[0-9]+(<\/span>)/;
output = output.replace(countText, `$1${ready}$2`);
writeFileSync(path.join(dest,'index.html'),output);
console.log(`Built static website: ${ready}/85 playable audio samples; ${85-ready} awaiting recordings.`);

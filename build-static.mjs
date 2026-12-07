import { cpSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const dest = path.join(root, 'dist');
rmSync(dest, {recursive:true, force:true});
mkdirSync(dest, {recursive:true});
for (const entry of ['index.html','contact.html','repertoire.html','favicon.ico','CNAME','assets']) {
  cpSync(path.join(root,entry),path.join(dest,entry),{recursive:true});
}
console.log('Built website with recorded song previews and downloadable PDF.');

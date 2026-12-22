import fs from 'node:fs';
import path from 'node:path';
const manifest=JSON.parse(fs.readFileSync('media-manifest.json','utf8'));
for(const [from,to] of manifest){fs.mkdirSync(path.dirname(to),{recursive:true});fs.writeFileSync(to,Buffer.from(fs.readFileSync(from,'utf8'),'base64'));}
console.log('decoded',manifest.length,'media files');

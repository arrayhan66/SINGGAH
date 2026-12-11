import fs from 'fs';
const p = 'C:/Users/admin/SINGGAH/client/src/pages/Karya/PublikasiIlmiah.jsx';
const s = fs.readFileSync(p,'utf8');
console.log('len', s.length);

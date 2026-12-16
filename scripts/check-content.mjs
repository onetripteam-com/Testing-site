import {readFile,readdir} from 'node:fs/promises';
import {validateLetters} from '../js/letter-schema.js';
const root=new URL('../content/',import.meta.url);
for(const file of await readdir(root))if(file.endsWith('.json')){
 const data=JSON.parse(await readFile(new URL(file,root),'utf8'));
 if(file==='letters.json')validateLetters(data);
 console.log('Valid:',file);
}

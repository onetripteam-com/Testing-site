// Preserve the existing single-page occasion format and seven-note envelopes.
export function validateLetters(doc){
 if(!Array.isArray(doc?.letters))throw Error('Missing letters');
 for(const l of doc.letters){
  if(!l||!['id','title','preview','ps'].every(k=>typeof l[k]==='string')||!l.unlock||typeof l.unlock.type!=='string'||!Array.isArray(l.pages)||l.pages.length!==(l.section==='occasion'?1:7)||!l.pages.every(p=>typeof p==='string'&&p.trim()))throw Error('Invalid letter: '+(l?.id||'unknown'));
 }
 return true;
}

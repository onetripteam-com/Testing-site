import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateLetters} from '../js/letter-schema.js';
const original=JSON.parse(readFileSync(new URL('../content/letters.json',import.meta.url)));
test('studio validates original envelopes and occasion exceptions',()=>assert.equal(validateLetters(original),true));
test('studio rejects missing fields and wrong page counts',()=>{
 for(const mutate of [l=>delete l.ps,l=>delete l.unlock,l=>l.pages.pop(),l=>delete l.title]){
  const copy=structuredClone(original);mutate(copy.letters[0]);assert.throws(()=>validateLetters(copy));
 }
});

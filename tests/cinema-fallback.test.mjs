import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../js/cinema.js',import.meta.url),'utf8');
test('cinema fallback is scoped to the current video and clears stall timers',()=>{
 assert.match(source,/function fallbackVideo\(el\)\{if\(video!==el\)return;clearStall\(\)/);
 assert.match(source,/function stop\(\)\{clearStall\(\)/);
 assert.match(source,/function pause\(\)\{clearStall\(\)/);
 assert.match(source,/el\.play\(\)\.catch\(\(\)=>fallbackVideo\(el\)\)/);
});

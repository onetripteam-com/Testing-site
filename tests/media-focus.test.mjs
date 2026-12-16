import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window={};
const {takeMedia,releaseMedia,isMediaMuted}=await import('../js/media-control.js');
test('exclusive focus interrupts the previous owner and ignores stale releases',()=>{
 let a=0,b=0,interrupted=0;
 const first={pause(){a++}},second={pause(){b++}};
 takeMedia(first,()=>{interrupted++;releaseMedia(first)});
 takeMedia(second);assert.equal(a,1);assert.equal(interrupted,1);
 releaseMedia(first);releaseMedia(null);assert.equal(b,0);
 takeMedia(second);assert.equal(b,0);releaseMedia(second);assert.equal(b,1);
});
test('audio defaults to muted when persistent storage is unavailable',()=>assert.equal(isMediaMuted(),true));

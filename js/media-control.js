/** Exclusive focus for recorded media and locally generated sound beds. */
import {setAudioDucked} from './audio.js';
import {store} from './store.js';
let current=null;
export function takeMedia(element,onInterrupt){
 if(!element)return;
 if(current?.element===element)return;
 const previous=current;
 current={element,onInterrupt};
 if(previous){try{previous.element.pause();previous.onInterrupt?.()}catch{}}
 setAudioDucked(true);
}
export function releaseMedia(element){
 if(!current||current.element!==element)return;
 const previous=current;current=null;
 try{previous.element.pause()}catch{}
 setAudioDucked(false);
}
export function isMediaMuted(){return store.get('muted',true)===true;}

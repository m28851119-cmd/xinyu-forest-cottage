export class InputState {
 keys=new Set<string>(); touch=new Map<number,string>(); controller=new AbortController()
 constructor(private interact:()=>void,private paused:()=>boolean,private onClear:()=>void=()=>{}){const signal=this.controller.signal
 window.addEventListener('keydown',e=>{if(this.paused()||e.ctrlKey||e.metaKey||e.altKey)return;const key=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d','e'].includes(key)){if((e.target as HTMLElement).closest('input,textarea,select,[contenteditable=true]'))return;e.preventDefault();this.keys.add(key);if(key==='e'&&!e.repeat)this.interact()}},{signal})
 window.addEventListener('keyup',e=>this.keys.delete(e.key.toLowerCase()),{signal})
 window.addEventListener('blur',()=>this.clear(),{signal});document.addEventListener('visibilitychange',()=>this.clear(),{signal})
 window.addEventListener('pointerup',e=>this.touch.delete(e.pointerId),{signal});window.addEventListener('pointercancel',e=>this.touch.delete(e.pointerId),{signal})
 }
 clear(){this.keys.clear();this.touch.clear();this.onClear()}
 vector(){const k=new Set([...this.keys,...this.touch.values()]);let x=Number(k.has('d')||k.has('arrowright'))-Number(k.has('a')||k.has('arrowleft'));let y=Number(k.has('s')||k.has('arrowdown'))-Number(k.has('w')||k.has('arrowup'));const n=Math.hypot(x,y)||1;return{x:x/n,y:y/n}}
 destroy(){this.clear();this.controller.abort()}
}



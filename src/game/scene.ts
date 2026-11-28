import Phaser from 'phaser'
import {CottageProps} from './props'
import {landscape,character,catArt} from './art'
import {world,places,blocked,type PlaceId} from './map'
import {InputState} from './input'
import {clearLine} from './pathfinding'
export type View={x:number;y:number;zoom:number;width:number;height:number}
export type Bridge={exit:()=>void;open:(id:PlaceId)=>void;near:(id:PlaceId|null)=>void;ready:()=>void;paused:()=>boolean;view:(v:View)=>void;hint:(text:string)=>void}
export class Cottage extends Phaser.Scene{
 props!:CottageProps;consumedClick=false;controls!:InputState;player!:Phaser.GameObjects.Image;cat!:Phaser.GameObjects.Image;flame!:Phaser.GameObjects.Graphics;nearest:PlaceId|null=null;direction=0;walk=0;reduced=matchMedia('(prefers-reduced-motion: reduce)');mouse:{x:number;y:number}|null=null;mousePointer:number|null=null;exiting=false;mouseEvents=new AbortController()
 constructor(private bridge:Bridge){super('cottage')}
 create(){
 this.textures.addCanvas('map',landscape());this.add.image(0,0,'map').setOrigin(0).setScale(2)
 for(let d=0;d<4;d++)for(let f=0;f<3;f++)this.textures.addCanvas(`player-${d}-${f}`,character(d,f))
 this.textures.addCanvas('cat',catArt());this.cat=this.add.image(502,324,'cat').setScale(2)
 this.player=this.add.image(world.spawn.x,world.spawn.y,'player-0-0').setOrigin(.5,.9).setScale(2).setDepth(10)
 this.props=new CottageProps(this,this.player,this.cat,()=>this.reduced.matches)
 this.flame=this.add.graphics()
 this.controls=new InputState(()=>this.interact(),()=>this.bridge.paused(),()=>this.cancelMove())
 this.input.on('pointerdown',(pointer:Phaser.Input.Pointer)=>{if(this.bridge.paused()||pointer.button>0)return;const p=this.cameras.main.getWorldPoint(pointer.x,pointer.y);if(this.props.click(p.x,p.y)){this.consumedClick=true;this.cancelMove();return}this.props.stand();const object=places.find(o=>p.x>=o.x-6&&p.x<=o.x+o.w+6&&p.y>=o.y-12&&p.y<=o.y+o.h+6);if(object)this.selectPlace(object.id);})
 // Movement is gated by a left-button press that starts on the game canvas.
 window.addEventListener('pointerdown',e=>{if(this.consumedClick){this.consumedClick=false;return}if(e.pointerType!=='mouse'||e.button!==0||this.bridge.paused()||!(e.target as HTMLElement).closest('.game'))return;this.mousePointer=e.pointerId;this.setMouse(e)},{signal:this.mouseEvents.signal})
 window.addEventListener('pointermove',e=>{if(e.pointerId!==this.mousePointer)return;if(!(e.buttons&1)||this.bridge.paused()||!(e.target as HTMLElement).closest('.game,.world-labels')){this.cancelMove();return}this.setMouse(e)},{signal:this.mouseEvents.signal})
 window.addEventListener('pointerup',e=>{if(e.pointerId===this.mousePointer&&!(e.buttons&1))this.cancelMove()},{signal:this.mouseEvents.signal})
 window.addEventListener('pointercancel',e=>{if(e.pointerId===this.mousePointer)this.cancelMove()},{signal:this.mouseEvents.signal})
 window.addEventListener('pointerout',e=>{if(!e.relatedTarget)this.cancelMove()},{signal:this.mouseEvents.signal})
 this.resize();this.scale.on('resize',this.resize,this);this.events.once('shutdown',()=>{this.controls.destroy();this.mouseEvents.abort();this.scale.off('resize',this.resize,this)});this.bridge.ready()
 }
 setMouse(e:PointerEvent){const bounds=this.game.canvas.getBoundingClientRect();this.mouse={x:e.clientX-bounds.left,y:e.clientY-bounds.top}}
 cancelMove(){this.mouse=null;this.mousePointer=null}
 canInteract(id:PlaceId){const p=places.find(p=>p.id===id)!;return !!this.player&&Math.hypot(p.anchor.x-this.player.x,p.anchor.y-this.player.y)<52&&clearLine(this.player,p.anchor)}
 selectPlace(id:PlaceId){if(this.bridge.paused())return;if(this.canInteract(id)){this.cancelMove();this.bridge.open(id)}}
 resize(){const {width,height}=this.scale;const zoom=width<650?Math.max(width/550,height/640):Math.min(width/world.width,height/world.height);this.cameras.main.setZoom(zoom);if(width<650){this.cameras.main.setBounds(0,0,world.width,world.height);this.cameras.main.startFollow(this.player,true,1,1)}else {this.cameras.main.stopFollow();this.cameras.main.removeBounds();this.cameras.main.centerOn(480,320)}}
 interact(){if(this.nearest&&!this.bridge.paused()&&this.canInteract(this.nearest)){this.cancelMove();this.bridge.open(this.nearest)}}
 update(time:number,delta:number){if(!this.player)return;const paused=this.bridge.paused();if(paused)this.controls.clear();let v=paused?{x:0,y:0}:this.controls.vector();let step=world.speed*Math.min(delta,40)/1000
 if(v.x||v.y)this.cancelMove();else if(this.mouse&&!paused){const target=this.cameras.main.getWorldPoint(this.mouse.x,this.mouse.y);const dx=target.x-this.player.x,dy=target.y-this.player.y;const distance=Math.hypot(dx,dy);if(distance>18)v={x:dx/distance,y:dy/distance}}
 if(v.x||v.y){this.props.stand();if(Math.abs(v.x)>Math.abs(v.y))this.direction=v.x<0?2:3;else this.direction=v.y<0?1:0;if(!blocked(this.player.x+v.x*step,this.player.y))this.player.x+=v.x*step;if(!blocked(this.player.x,this.player.y+v.y*step))this.player.y+=v.y*step;this.walk+=delta}else this.walk=0
 if(!this.props.sitting)this.player.setTexture(`player-${this.direction}-${this.walk?1+Math.floor(this.walk/160)%2:0}`)
 const nearest=places.filter(p=>this.canInteract(p.id)).sort((a,b)=>Math.hypot(a.anchor.x-this.player.x,a.anchor.y-this.player.y)-Math.hypot(b.anchor.x-this.player.x,b.anchor.y-this.player.y))[0];const id=nearest?.id??null;if(id!==this.nearest){this.nearest=id;this.bridge.near(id)}
 this.flame.clear();const flicker=this.reduced.matches||paused?0:Math.floor(time/240)%3;this.flame.fillStyle(0xdc9553);this.flame.fillRect(661,350,18,13);this.flame.fillStyle(0xf4ca70);this.flame.fillRect(665,343-flicker*2,8,18);this.flame.fillStyle(0xffe3a0);this.flame.fillRect(668,351,5,11)
 if(!this.props.stretching&&!this.reduced.matches&&!paused)this.cat.setScale(2,2+Math.sin(time/1000)*.025)
 if(!paused&&!this.exiting&&this.player.x>=430&&this.player.x<=530&&this.player.y>=590){this.exiting=true;this.controls.clear();this.bridge.exit()}
 const c=this.cameras.main;this.bridge.view({x:c.worldView.x,y:c.worldView.y,zoom:c.zoom,width:this.scale.width,height:this.scale.height})
 }
}
export function createGame(parent:HTMLElement,bridge:Bridge){const scene=new Cottage(bridge);const game=new Phaser.Game({type:Phaser.AUTO,parent,backgroundColor:'#233e35',pixelArt:true,roundPixels:true,antialias:false,scale:{mode:Phaser.Scale.RESIZE,width:parent.clientWidth,height:parent.clientHeight},scene:[scene],audio:{noAudio:true},banner:false});return {game,scene}}


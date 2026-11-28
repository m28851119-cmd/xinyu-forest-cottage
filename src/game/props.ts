import Phaser from 'phaser'
import {plantArt,seatedArt} from './art'
export const potPositions=[[234,158],[718,296],[558,190],[220,462],[566,458]] as const
export class CottageProps {
 pots:Phaser.GameObjects.Image[]=[];sitting=false;stretching=false;jumping=false
 private returnPoint:{x:number;y:number}|null=null
 constructor(private scene:Phaser.Scene,private player:Phaser.GameObjects.Image,private cat:Phaser.GameObjects.Image,private reduced:()=>boolean){
 scene.textures.addCanvas('pot',plantArt());scene.textures.addCanvas('seated',seatedArt())
 this.pots=potPositions.map(([x,y])=>scene.add.image(x,y,'pot').setOrigin(.5,20/30).setScale(2).setDepth(2))
 }
 click(x:number,y:number){
 const pot=this.pots.find(p=>p.getBounds().contains(x,y))
 if(pot){if(!this.scene.tweens.isTweening(pot)){this.jumping=true;const start=pot.y;this.scene.tweens.add({targets:pot,y:start-(this.reduced()?2:18),duration:this.reduced()?100:190,ease:'Sine.easeOut',yoyo:true,onComplete:()=>{pot.y=start;this.jumping=false}})}return true}
 if(this.cat.getBounds().contains(x,y)){if(!this.stretching){this.stretching=true;this.scene.tweens.add({targets:this.cat,scaleX:this.reduced()?2.1:2.7,scaleY:this.reduced()?1.95:1.45,duration:300,hold:500,yoyo:true,ease:'Sine.easeInOut',onComplete:()=>{this.cat.setScale(2);this.stretching=false}})}return true}
 if(x>=574&&x<=624&&y>=300&&y<=354){if(this.sitting)this.stand();else if(Math.hypot(this.player.x-598,this.player.y-354)<70){this.returnPoint={x:this.player.x,y:this.player.y};this.sitting=true;this.player.setPosition(598,344).setTexture('seated')}return true}return false
 }
 stand(){if(!this.sitting)return;this.sitting=false;if(this.returnPoint)this.player.setPosition(this.returnPoint.x,this.returnPoint.y);this.player.setTexture('player-0-0');this.returnPoint=null}
}

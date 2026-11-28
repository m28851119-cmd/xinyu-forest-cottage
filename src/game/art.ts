// Original pixel artwork, drawn at one consistent 2× pixel scale. No external art.
import {places} from './map'
export const palette={forest:'#233e35',moss:'#52734b',sage:'#8da46b',grass:'#70915b',cream:'#f3e6bb',wood:'#a7784c',darkWood:'#594332',light:'#f4cd74'}
export function landscape(){
 const c=document.createElement('canvas');c.width=480;c.height=320;const g=c.getContext('2d')!;g.imageSmoothingEnabled=false
 const r=(x:number,y:number,w:number,h:number,color:string)=>{g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),w,h)}
 let seed=71;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
 r(0,0,480,320,palette.grass)
 for(let i=0;i<3400;i++){const x=Math.floor(rnd()*480),y=Math.floor(rnd()*320);r(x,y,2,1,['#7c995f','#668751','#89a56c','#597a4d'][i%4]!)}
 // Irregular earth path through the garden, continuing into the open doorway.
 for(let y=214;y<320;y++){const bend=Math.round(Math.sin(y/26)*7);r(215+bend,y,50,1,'#baa77a');r(217+bend,y,46,1,'#cbb98d')}
 r(164,251,183,19,'#cbb98d');for(let i=0;i<170;i++){let x=166+rnd()*180,y=254+rnd()*13;r(x,y,2,1,'#b3a278')}
 const tree=(x:number,y:number,s=1)=>{g.save();g.translate(x,y);g.scale(s,s);r(-21,27,46,9,'#527348');r(-4,9,9,28,'#5e4b35');r(-1,13,3,21,'#99744a');r(-24,-6,48,27,'#294f3c');r(-29,-1,58,15,'#294f3c');r(-19,-23,38,22,'#355f43');r(-25,-15,50,22,'#355f43');r(-15,-33,30,24,'#48794d');r(-21,-22,42,15,'#48794d');r(-11,-33,20,6,'#638b54');r(-19,-13,9,4,'#638b54');r(4,-23,8,3,'#638b54');r(12,0,9,4,'#457246');r(-24,6,6,5,'#416d44');g.restore()}
 for(let x=12;x<500;x+=37)tree(x,24+rnd()*13,1.15)
 for(let y=80;y<325;y+=48){tree(20+rnd()*14,y,1.2);tree(451+rnd()*12,y,1.25)}
 tree(75,96);tree(403,94);tree(78,202,.85);tree(403,205,.85);tree(73,284,1.15);tree(399,290,1.05)
 // Stone foundation and timber floor.
 r(101,68,280,154,'#496343');r(105,63,270,154,'#645440');r(109,65,262,149,'#c69b64')
 for(let y=69;y<215;y+=12){r(110,y,258,1,'#a3794d');for(let x=110+(y%24?0:20);x<368;x+=40){r(x,y,1,12,'#ae8455');r(x+6,y+5,17,1,'#cda870')}}
 // Back wall: vertical boards, beam, side walls, low cutaway front wall.
 r(104,49,272,24,'#966b45');for(let x=107;x<374;x+=12){r(x,51,9,20,'#b88c58');r(x+2,53,1,17,'#cda069')}
 r(101,46,278,5,'#513f31');r(101,50,5,168,'#584432');r(369,50,7,168,'#584432');r(106,72,5,142,'#e0b779');r(366,72,3,142,'#e0b779');r(103,211,99,7,'#6e5137');r(275,211,100,7,'#6e5137');r(104,210,98,3,'#d9b47c');r(275,210,99,3,'#d9b47c')
 const window=(x:number)=>{r(x-3,53,37,31,'#674b35');r(x,55,31,26,'#e3c77b');r(x+2,57,12,20,'#c7d2a1');r(x+17,57,12,20,'#b9c991');r(x+3,58,9,9,'#e4e6b3');r(x+15,55,2,24,'#795c3c');r(x,67,31,2,'#795c3c');r(x-4,80,39,4,'#e0b778');r(x-6,54,5,24,'#e9dab3');r(x+32,54,5,24,'#e9dab3')};window(165);window(304)
 // Woven rug: deliberately offset, leaving a walkable loop around furniture.
 r(190,139,92,58,'#856b47');r(192,140,88,55,'#aaa16b');r(196,144,80,47,'#6d815d');r(199,147,74,41,'#849570');for(let x=198;x<279;x+=6){r(x,140,2,3,'#ded1a0');r(x,192,2,3,'#ded1a0')}for(let x=204;x<272;x+=10){r(x,152,3,3,'#b5bb8a');r(x,181,3,3,'#b5bb8a')}
 const plant=(x:number,y:number)=>{r(x-5,y,11,9,'#ae7550');r(x-6,y-2,13,3,'#d29861');r(x,y-18,2,17,'#486a3f');r(x-8,y-13,8,4,'#517746');r(x+1,y-18,7,5,'#658a51');r(x+2,y-9,7,4,'#769457')}
 // Interactive plants are separate sprites.
 // Bookcase, two varied shelves and a stack of books.
 r(120,83,45,28,'#624732');r(122,84,41,25,'#bd915b');for(let y=86;y<110;y+=11){r(124,y,37,8,'#765638');for(let x=125;x<160;x+=5){const h=6+Math.floor(rnd()*3);r(x,y+8-h,3,h,['#83956d','#ceab71','#b97858','#718c89'][Math.floor(rnd()*4)]!);r(x,y+2,3,1,'#e1c999')}r(122,y+9,41,2,'#e4ba7b')}
 // Travel map pinned to the wall.
 r(200,72,40,25,'#654c36');r(202,74,36,21,'#e6d3a1');r(207,77,11,7,'#a3b080');r(216,82,13,9,'#a3b080');r(230,77,4,8,'#a3b080');r(210,80,2,2,'#b06a4a');r(220,87,2,2,'#b06a4a');r(231,79,2,2,'#b06a4a');r(211,81,10,1,'#b59565');r(220,80,11,1,'#b59565')
 // Research desk, notebook, graph notes, warm lamp.
 r(300,99,53,19,'#644832');r(303,111,4,12,'#62472f');r(345,111,4,12,'#62472f');r(298,91,57,17,'#d4ad72');r(298,106,57,3,'#987047');r(306,95,13,8,'#f4e7bd');r(312,95,1,8,'#b8a37a');r(308,97,3,1,'#8c9c7a');r(321,94,16,11,'#e5d4a1');r(324,97,2,2,'#62866b');r(331,100,2,2,'#62866b');r(326,98,6,1,'#a0a675');r(341,90,2,9,'#624d38');r(337,88,10,5,'#e8bf64');r(339,86,6,2,'#fae1a1');r(339,99,6,2,'#71543a')
 // Reading chair and little table with letter.
 r(287,150,24,26,'#614834');r(289,151,20,23,'#a9654d');r(292,153,14,12,'#c68c66');r(290,166,18,6,'#d6a07a');r(287,160,4,12,'#ba7c57');r(308,160,4,12,'#ba7c57');r(309,181,13,10,'#ae8655');r(312,181,8,5,'#eadcb7');r(315,182,2,1,'#b27659')
 // Stone hearth and chimney; flame animated separately in scene.
 r(326,150,22,16,'#9b947c');r(322,162,30,25,'#b2aa90');r(318,161,38,4,'#d8c59d');r(327,167,19,19,'#493d32');r(316,185,43,7,'#c4b18e');r(328,181,17,3,'#78513a');for(let y=152;y<161;y+=4)r(327,y,19,1,'#c4bda1')
 // Tool chest, pegboard, real objects rather than icons.
 r(120,165,34,28,'#725338');r(122,167,30,24,'#b38d5b');r(124,169,26,9,'#869576');r(124,181,26,8,'#caa36d');r(135,183,5,2,'#71543a');r(127,170,2,6,'#e5d1a0');r(134,170,8,2,'#d9c298');r(141,170,2,6,'#d9c298');r(122,162,30,3,'#d6b17b')
 // Doorstep, welcome board and mailbox.
 r(205,213,68,5,'#b99a6b');r(209,218,60,4,'#d7bd89');r(212,223,54,4,'#d7bd89');r(168,246,3,18,'#75583d');r(159,236,25,17,'#644e36');r(160,237,23,14,'#d7b77e');r(165,241,12,2,'#856640');r(164,246,14,1,'#a08255');r(341,252,3,17,'#77583c');r(334,241,19,13,'#795c41');r(333,241,20,3,'#c6a471');r(335,245,16,8,'#ac8256');r(338,245,9,2,'#483f30');r(351,237,2,8,'#b87150');r(352,237,4,3,'#cc9c65')
 // Garden beds, stepping stones, mushrooms, wildflowers and a laundry line.
 for(let x=123;x<160;x+=9){r(x,284,2,15,'#c6ab79');r(x-1,286,4,2,'#dfc593')}r(121,290,42,2,'#a88b60');r(122,300,37,6,'#526d44');for(let x=126;x<160;x+=8)plant(x,300)
 for(let i=0;i<85;i++){const x=70+rnd()*340,y=230+rnd()*87;if(x>160&&x<360&&y<280||x>210&&x<280)continue;r(x,y,1,4,'#557b48');r(x-1,y-1,3,2,['#e6d9a1','#d6b37c','#b9c68c'][i%3]!)}
 r(375,239,2,31,'#715538');r(406,237,2,31,'#715538');r(375,242,32,1,'#d6c394');r(380,243,9,13,'#d8c5a0');r(392,243,9,10,'#a9b49a')
 for(const [x,y] of [[93,241],[386,146],[91,161],[389,314]]){r(x!,y!,3,5,'#e5d2a4');r(x!-2,y!-2,7,3,'#b87853');r(x!,y!-2,2,1,'#f2dfb3')}
 return c
}
export function character(direction:number,frame:number){const c=document.createElement('canvas');c.width=24;c.height=32;const g=c.getContext('2d')!;const r=(x:number,y:number,w:number,h:number,col:string)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};const step=frame===1?2:frame===2?-2:0
 r(5,28,15,3,'#486042');r(7,23+Math.max(0,step),4,5,'#574936');r(14,23+Math.max(0,-step),4,5,'#574936');r(7,14,11,11,'#e2bc7c');r(7,19,11,6,'#708768');r(4,15+step/2,3,8,'#efc49c');r(18,15-step/2,3,8,'#efc49c');r(6,4,14,12,'#664b39');r(8,8,10,8,'#efc49c');r(5,5,15,4,'#5e4937');r(8,2,10,4,'#6e523c');r(5,8,3,10,'#604934');r(18,8,3,10,'#604934')
 if(direction===0){r(10,11,1,2,'#453e32');r(16,11,1,2,'#453e32');r(12,15,3,1,'#b37c58')}else if(direction===1){r(8,6,10,10,'#664b39');r(9,14,7,5,'#664b39')}else {r(direction===2?8:17,11,1,2,'#453e32');r(direction===2?15:7,8,3,8,'#664b39')}
 r(7,2,12,2,'#a9b17b');r(16,1,3,3,'#d6c988');return c}
export function catArt(){const c=document.createElement('canvas');c.width=22;c.height=18;const g=c.getContext('2d')!;const r=(x:number,y:number,w:number,h:number,col:string)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};r(2,13,19,3,'#60754d');r(6,7,13,7,'#a88d65');r(3,5,10,9,'#b9a17a');r(3,2,3,5,'#8b7454');r(10,2,3,5,'#8b7454');r(6,5,2,3,'#685b45');r(4,9,2,1,'#443f32');r(10,9,2,1,'#443f32');r(16,8,2,5,'#665c47');r(20,6,2,8,'#a88d65');r(19,4,3,3,'#665c47');return c}
export const placeLabels=places.map(p=>({id:p.id,x:p.x+p.w/2,y:p.y-14,text:p.name}))

export function plantArt(){const c=document.createElement('canvas');c.width=20;c.height=30;const g=c.getContext('2d')!;const r=(x:number,y:number,w:number,h:number,color:string)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};r(5,20,11,9,'#ae7550');r(4,18,13,3,'#d29861');r(10,2,2,17,'#486a3f');r(2,7,8,4,'#517746');r(11,2,7,5,'#658a51');r(12,11,7,4,'#769457');return c}
export function seatedArt(){const c=character(0,0);const g=c.getContext('2d')!;g.clearRect(0,22,24,10);g.fillStyle='#708768';g.fillRect(6,22,13,3);g.fillStyle='#574936';g.fillRect(6,25,5,3);g.fillRect(14,25,5,3);return c}

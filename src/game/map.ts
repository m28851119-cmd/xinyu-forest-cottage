export type PlaceId='welcome'|'education'|'experience'|'rag'|'alignment'|'skills'|'cat'|'links'
export type Rect={x:number;y:number;w:number;h:number}
export type Place=Rect & {id:PlaceId;name:string;short:string;anchor:{x:number;y:number}}
export const world={width:960,height:640,spawn:{x:456,y:530},speed:130,radius:9}
export const places:Place[]=[
 {id:'welcome',name:'林间路牌',short:'认识馨语',x:320,y:474,w:46,h:38,anchor:{x:380,y:530}},
 {id:'education',name:'时光书架',short:'教育经历',x:242,y:170,w:86,h:47,anchor:{x:285,y:250}},
 {id:'experience',name:'旅行纪念册',short:'实习经历',x:402,y:150,w:74,h:38,anchor:{x:439,y:223}},
 {id:'rag',name:'窗边研究桌',short:'LightRAG',x:600,y:184,w:106,h:50,anchor:{x:653,y:267}},
 {id:'alignment',name:'壁炉对话角',short:'SFT + DPO',x:630,y:330,w:76,h:58,anchor:{x:605,y:375}},
 {id:'skills',name:'灵感工具柜',short:'技术方向',x:240,y:332,w:66,h:54,anchor:{x:334,y:370}},
 {id:'cat',name:'狸花猫',short:'数字分身',x:488,y:310,w:28,h:24,anchor:{x:502,y:360}},
 {id:'links',name:'庭院信箱',short:'保持连接',x:670,y:486,w:36,h:36,anchor:{x:645,y:532}},
]
export const walls:Rect[]=[{x:208,y:120,w:544,h:22},{x:208,y:120,w:18,h:310},{x:734,y:120,w:18,h:310},{x:208,y:418,w:196,h:18},{x:550,y:418,w:202,h:18}]
export const obstacles:Rect[]=[{x:0,y:0,w:160,h:640},{x:800,y:0,w:160,h:640},{x:0,y:0,w:960,h:90},...walls,...places.filter(p=>p.id!=='cat'),{x:576,y:306,w:44,h:46},{x:532,y:178,w:28,h:32}]
export function blocked(x:number,y:number){const r=world.radius;return x<r+28||x>world.width-r-28||y<r+60||y>world.height-r-28||obstacles.some(b=>x+r>b.x&&x-r<b.x+b.w&&y+r>b.y&&y-r<b.y+b.h)}




import {blocked,world} from './map'
export type Point={x:number;y:number}
const grid=8
function safe(p:Point){return !blocked(p.x-2,p.y-2)&&!blocked(p.x+2,p.y+2)&&!blocked(p.x-2,p.y+2)&&!blocked(p.x+2,p.y-2)}
export function clearLine(a:Point,b:Point){const steps=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/2);for(let i=0;i<=steps;i++){const t=steps?i/steps:0;if(blocked(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t))return false}return true}
// Small fixed grid, four neighbours: no corner cutting through furniture.
export function findPath(start:Point,target:Point):Point[]{
 const nodes:Point[]=[];for(let y=grid;y<world.height;y+=grid)for(let x=grid;x<world.width;x+=grid)if(safe({x,y}))nodes.push({x,y})
 const distance=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y)
 const first=nodes.filter(p=>distance(p,start)<30&&clearLine(start,p)).sort((a,b)=>distance(a,start)-distance(b,start))[0]
 if(!first)return []
 const goal=[...nodes].sort((a,b)=>distance(a,target)-distance(b,target))[0]!
 const key=(p:Point)=>`${p.x},${p.y}`;const available=new Set(nodes.map(key));const queue=[first],parents=new Map<string,Point|null>([[key(first),null]])
 for(let i=0;i<queue.length;i++){const p=queue[i]!;if(key(p)===key(goal)){const path:Point[]=[];let at:Point|null=p;while(at){path.unshift(at);at=parents.get(key(at))!}if(safe(target)&&clearLine(goal,target))path.push(target);return path}
 for(const [dx,dy] of [[grid,0],[-grid,0],[0,grid],[0,-grid]]){const next={x:p.x+dx!,y:p.y+dy!};if(available.has(key(next))&&!parents.has(key(next))){parents.set(key(next),p);queue.push(next)}}}
 return []
}

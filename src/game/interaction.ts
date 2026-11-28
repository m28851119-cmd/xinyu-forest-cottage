import {obstacles,type Place,type Rect} from './map'
type Point={x:number;y:number}
// Measured from the whole object, so every accessible side works equally.
export const interactionReach=64
export function closestPoint(point:Point,rect:Rect):Point{return {x:Math.max(rect.x,Math.min(point.x,rect.x+rect.w)),y:Math.max(rect.y,Math.min(point.y,rect.y+rect.h))}}
export function interactionDistance(point:Point,rect:Rect){const edge=closestPoint(point,rect);return Math.hypot(edge.x-point.x,edge.y-point.y)}
export function withinReach(point:Point,place:Place){
 const edge=closestPoint(point,place);const distance=interactionDistance(point,place)
 if(distance>interactionReach)return false
 // Ignore the target's own solid body, but retain walls and other furniture.
 const occluders=obstacles.filter(rect=>rect!==place)
 const steps=Math.max(1,Math.ceil(distance/2))
 for(let i=0;i<=steps;i++){const t=i/steps,x=point.x+(edge.x-point.x)*t,y=point.y+(edge.y-point.y)*t;if(occluders.some(r=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h))return false}
 return true
}

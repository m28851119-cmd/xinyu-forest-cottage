import {reactive} from 'vue'
export const conversation=reactive({authorized:false,aiReady:false,remaining:0,messages:[] as {role:'user'|'assistant';text:string}[]})
export class ApiError extends Error{constructor(message:string,public status:number){super(message)}}
export async function api(path:string,options:RequestInit={}){
 const response=await fetch('/api'+path,{...options,credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json','X-Portfolio-Request':'1'},signal:options.signal??AbortSignal.timeout(68000)})
 const body=await response.json().catch(()=>({message:'服务暂时不可用，请稍后重试。'}))
 if(!response.ok){if(response.status===401){conversation.authorized=false;conversation.messages=[]}throw new ApiError(body.message||'请求失败，请稍后重试。',response.status)}return body
}
export async function session(){const result=await api('/access/session');conversation.authorized=result.authorized===true;conversation.aiReady=result.aiReady===true;conversation.remaining=Number(result.remaining)||0;}

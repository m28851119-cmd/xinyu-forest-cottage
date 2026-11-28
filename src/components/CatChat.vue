<script setup lang="ts">
import {ref,onMounted,onUnmounted,nextTick} from 'vue'
import {api,session,conversation as chat} from '../services/chat'
const tabby=import.meta.env.BASE_URL+'assets/tabby.svg'
const question=ref(''),busy=ref(false),error=ref(''),log=ref<HTMLElement>()
let controller:AbortController|undefined,disposed=false
const message=(e:unknown)=>e instanceof Error&&(e.name==='TimeoutError'||e.name==='AbortError')?'连接超时，回答可能仍在处理中，请稍后查看或重试。':e instanceof Error?e.message:'连接失败，请稍后重试。'
async function bottom(){await nextTick();log.value?.scrollTo({top:log.value.scrollHeight,behavior:'instant'})}
async function send(){const text=question.value.trim();if(busy.value||!text||!chat.aiReady||chat.remaining<=0)return;busy.value=true;error.value='';question.value='';chat.messages.push({role:'user',text});controller=new AbortController();const timeout=setTimeout(()=>controller?.abort(),68000);await bottom();try{const result=await api('/chat/messages',{method:'POST',body:JSON.stringify({message:text}),signal:controller.signal});if(typeof result.answer!=='string'||!result.answer.trim())throw Error('服务未返回有效回答，请稍后重试。');chat.messages.push({role:'assistant',text:result.answer})}catch(e){if(!disposed){error.value=message(e);question.value=text}}finally{clearTimeout(timeout);if(!disposed){try{await session()}catch{/* Keep the actual request error visible. */}busy.value=false;await bottom()}}}
async function clear(){busy.value=true;error.value='';try{await api('/chat/session',{method:'DELETE'});chat.messages=[]}catch(e){error.value=message(e)}finally{busy.value=false}}
onMounted(async()=>{try{await session()}catch(e){error.value=message(e)}})
onUnmounted(()=>{disposed=true;controller?.abort()})
</script>
<template><div class="cat-chat">
 <div class="chat-intro"><img :src="tabby" alt="狸花猫头像" class="chat-avatar"><div><strong>狸花猫</strong><p>张馨语的 AI 数字分身</p></div><span class="chat-status">公开对话</span></div>
 <p class="chat-disclosure">回答由 AI 生成，不代表本人。无需通行证。回答仅依据公开资料，实习详情需凭通行证查看。对话会按原站规则记录。</p>
 <div class="public-chat-content"><div ref="log" class="chat-log" role="log" aria-label="与数字分身的对话" aria-live="polite"><p v-if="!chat.messages.length" class="chat-empty">你想了解我的哪项公开项目或技术实践？</p><div v-for="(m,i) in chat.messages" :key="i" :class="['chat-message',m.role]"><img v-if="m.role==='assistant'" class="chat-avatar" :src="tabby" alt="狸花猫"><div><small>{{m.role==='assistant'?'狸花猫 · AI':'你'}}</small><p>{{m.text}}</p></div></div><p v-if="busy" role="status">正在处理，请稍候…</p></div>
 <p v-if="!chat.aiReady" role="status">数字分身暂时没有连接模型，请稍后再来。</p><p v-else-if="chat.remaining<=0" role="status">本次会话提问额度已用完。</p>
 <form class="chat-compose" @submit.prevent="send"><label for="cat-question">想聊些什么？</label><textarea id="cat-question" v-model="question" maxlength="1500" rows="3" :disabled="busy||!chat.aiReady||chat.remaining<=0" placeholder="例如：你如何验证 LightRAG 的检索效果？" @keydown.enter.exact="if (!$event.isComposing) {$event.preventDefault();send()}"></textarea><div class="chat-actions"><small>剩余 {{chat.remaining}} 次 · Shift + Enter 换行</small><button class="chat-primary" :disabled="busy||!question.trim()||!chat.aiReady||chat.remaining<=0">{{busy?'等待回复…':'发送'}}</button></div></form>
 <div class="chat-tools"><button @click="clear" :disabled="busy">清空本次上下文</button></div></div>
 <p v-if="error" class="chat-error" role="alert">{{error}}</p>
 </div></template>



<script setup lang="ts">
import {ref,computed,onMounted,onUnmounted,nextTick} from 'vue'
import {contact} from './content/contact'
import {officialUrl} from './content/site-links'
import profile from './content/public-profile.json'
import {projectMedia} from './content/project-media'
import {places,type PlaceId} from './game/map'
import type {createGame,View} from './game/scene'
import CatChat from './components/CatChat.vue'
import PrivateContent from './components/PrivateContent.vue'
const host=ref<HTMLElement>(),panel=ref<HTMLDialogElement>(),active=ref<PlaceId|null>(null),near=ref<PlaceId|null>(null),ready=ref(false),error=ref(''),visited=ref(new Set<PlaceId>()),company=ref(0),failedImages=ref(new Set<string>()),zoom=ref<string|null>(null)
const labels=ref<HTMLElement>(),hint=ref('按住鼠标左键行走，也可以使用 WASD / 方向键。')
function positionLabels(v:View){if(!labels.value)return;for(const el of Array.from(labels.value.children)){const node=el as HTMLElement;const p=node.dataset.place==='exit'?{x:430,w:100,y:625}:places.find(p=>p.id===node.dataset.place)!;node.style.left=Math.round((p.x+p.w/2-v.x)*v.zoom)+'px';node.style.top=Math.round((p.y-14-v.y)*v.zoom)+'px'}}
function select(id:PlaceId){runtime?.scene.selectPlace(id)}
let runtime:ReturnType<typeof createGame>|undefined;let opener:HTMLElement|null=null;let disposed=false
const current=computed(()=>places.find(p=>p.id===active.value)),project=computed(()=>profile.projects.find(p=>p.id===active.value)),nearPlace=computed(()=>places.find(p=>p.id===near.value))
const site=officialUrl.replace(/\/$/,'')
async function open(id:PlaceId){if(!runtime?.scene.canInteract(id))return;opener=document.activeElement as HTMLElement;runtime?.scene.controls?.clear();active.value=id;zoom.value=null;visited.value.add(id);await nextTick();if(!panel.value?.open)panel.value?.showModal();panel.value!.scrollTop=0}
function close(){panel.value?.close();active.value=null;zoom.value=null;runtime?.scene.controls?.clear();opener?.focus({preventScroll:true})}
function touch(e:PointerEvent,key:string){e.preventDefault();(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);if(!active.value)runtime?.scene.controls?.touch.set(e.pointerId,key)}
function clearTouch(e:PointerEvent){runtime?.scene.controls?.touch.delete(e.pointerId)}
function failImage(src:string){failedImages.value.add(src)}
onMounted(async()=>{try{const {createGame}=await import('./game/scene');if(disposed)return;runtime=createGame(host.value!,{open,exit:()=>location.assign(officialUrl),view:positionLabels,hint:text=>hint.value=text,near:id=>near.value=id,ready:()=>ready.value=true,paused:()=>active.value!==null});if(import.meta.env.DEV)(window as any).__cottage={get state(){return {x:runtime?.scene.player?.x,y:runtime?.scene.player?.y,near:near.value,paused:!!active.value,keys:runtime?.scene.controls?.keys.size,sitting:runtime?.scene.props?.sitting,stretching:runtime?.scene.props?.stretching,jumping:runtime?.scene.props?.jumping,view:runtime?.scene.cameras?.main?.worldView,zoom:runtime?.scene.cameras?.main?.zoom}},places}}catch(e){error.value='小屋场景暂时没有加载成功，请刷新重试，或访问正式网站阅读资料。';console.error(e)}})
onUnmounted(()=>{disposed=true;runtime?.game.destroy(true)})
</script>
<template>
 <div class="cottage-app">
 <header class="masthead"><div class="identity"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M4 14h4V9h5V4h6v5h5v5h4v4h-4v10H8V18H4zm8 4v7h5v-7zm7-4v5h4v-5z"/></svg><div><h1>馨语的森林小屋</h1><span>张馨语的互动作品集</span></div></div><a class="official" :href="site" target="_blank" rel="noopener noreferrer">访问正式网站 <span aria-hidden="true">↗</span></a></header>
 <main class="world-shell">
 <div ref="host" class="game" aria-label="森林小屋探索场景：WASD 或方向键移动，按住鼠标左键行走，靠近物品后点击或按 E 查看。" tabindex="0"></div>
 <div ref="labels" v-show="ready" class="world-labels"><button v-for="p in places" :key="p.id" :data-place="p.id" :class="{near:near===p.id}" :aria-label="(near===p.id?'查看':'靠近后查看')+p.name" @click="select(p.id)">{{p.name}}<span v-if="near===p.id">E</span></button><span class="exit-sign" data-place="exit">沿小径返回正式版</span></div>
 <div class="welcome-note"><span class="tiny-leaf" aria-hidden="true"></span><div><strong>在林间，慢慢认识我。</strong><p>走近一件物品，打开一段经历。</p></div></div>
 <div class="exploration" aria-label="探索进度"><span>林间足迹</span><b>{{visited.size}} <small>/ 8</small></b><div class="progress"><i v-for="p in places" :key="p.id" :class="{seen:visited.has(p.id)}"></i></div></div>
 <div v-if="!ready" class="loading" role="status">{{error||'正在点亮小屋的灯…'}}<a v-if="error" :href="site">访问正式网站</a></div>
 
 </main>
 <footer class="controls"><p class="desktop-help"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / 方向键移动 · 按住鼠标左键行走 <span><kbd>E</kbd> 查看</span> <span><kbd>Esc</kbd> 关闭</span></p><div class="touch-controls"><div class="dpad" aria-label="触摸方向控制"><button v-for="d in [{k:'w',n:'向上',s:'↑'},{k:'a',n:'向左',s:'←'},{k:'s',n:'向下',s:'↓'},{k:'d',n:'向右',s:'→'}]" :key="d.k" :class="'dir-'+d.k" :aria-label="d.n" @pointerdown="touch($event,d.k)" @pointerup="clearTouch" @pointercancel="clearTouch" @lostpointercapture="clearTouch">{{d.s}}</button></div><span class="touch-help">按住鼠标左键行走<br>走近物品再查看</span><button class="interact-mobile" :disabled="!nearPlace" @click="nearPlace&&open(nearPlace.id)">查看</button></div><p class="quiet">不赶时间，随意看看。<span>约 2–3 分钟</span></p></footer>
 <dialog ref="panel" class="content-panel" aria-labelledby="panel-title" @cancel.prevent="close" @close="active=null">
 <div class="panel-top"><span>{{current?.name}}</span><button class="close" aria-label="关闭内容面板" @click="close">关闭 <span aria-hidden="true">×</span></button></div>
 <article class="panel-body" v-if="active">
 <template v-if="zoom"><h2 id="panel-title">项目图片 · 原始尺寸</h2><button class="back" @click="zoom=null">返回项目正文</button><p class="muted">在图片区域内左右滑动、上下滚动查看细节。</p><div class="zoom-canvas"><img class="zoom-image" :src="zoom" alt="项目图片放大视图"></div></template>
 <template v-else>
 <p class="panel-location">{{current?.name}}</p><h2 id="panel-title">{{project?.title||({welcome:'你好，我是张馨语。',education:'在学习中，拓展边界。',experience:'走过的三段旅程。',skills:'把想法，做成可用的产品。',cat:'和狸花猫聊聊。',links:'联系我。'} as Record<string,string>)[active]}}</h2>
 <template v-if="active==='welcome'"><p class="lead">{{profile.intro}}</p><p>{{profile.role}}</p><p>这里是我的互动作品集。书架里放着求学经历，窗边书桌记录着论文知识发现项目，壁炉旁留着心理咨询模型的研究笔记。</p><div class="paper-note"><h3>从哪里开始？</h3><p>使用 WASD / 方向键，或手机下方方向按钮移动。靠近物件按 E 或“查看”；按住鼠标左键朝指针方向行走，松开立即停止，拖动鼠标可转向；走近物件后点击名称查看详情。</p><p>点击盆栽，看它轻轻一跳；走近扶手椅点击入座，移动即可起身。点击小猫让它伸懒腰，点击“狸花猫”名称或按 E 聊天。阅读时角色会停下，关闭后继续探索。按 WASD 可以随时接管移动。</p></div><a :href="site" target="_blank" rel="noopener noreferrer">访问正式网站</a></template>
 <template v-if="active==='education'"><section v-for="e in profile.education" :key="e.school" class="education-entry"><time>{{e.date}}</time><h3>{{e.school}}</h3><p>{{e.degree}}</p></section></template>
 <template v-if="active==='experience'"><div class="company-tabs" aria-label="选择实习公司"><button v-for="(c,i) in profile.companies" :key="c.name" @click="company=i" :aria-pressed="company===i">{{c.name}}</button></div><section class="company-detail"><p>{{profile.companies[company]!.date}} · {{profile.companies[company]!.location}}</p><h3>{{profile.companies[company]!.name}}</h3><p class="lead">{{profile.companies[company]!.role}}</p></section><PrivateContent kind="experience" :company="profile.companies[company]!.name" /></template>
 <template v-if="project"><p class="project-name">{{project.name}}</p><p class="muted">{{project.date}}</p><p class="lead">{{project.description}}</p><a class="source-link" :href="project.github" target="_blank" rel="noopener noreferrer">查看 GitHub 源码 ↗</a><ul class="highlights"><li v-for="d in project.details" :key="d">{{d}}</li></ul><section class="project-section" v-for="s in project.sections" :key="s.title"><h3>{{s.title}}</h3><ul><li v-for="point in s.points" :key="point">{{point}}</li></ul><figure v-for="img in projectMedia[project.id]?.[s.title]" :key="img.src"><template v-if="!failedImages.has(img.src)"><button class="image-button" @click="zoom=img.src;panel!.scrollTop=0" :aria-label="'放大：'+img.caption"><img :src="img.src" :alt="img.alt" :width="img.width" :height="img.height" loading="lazy" @error="failImage(img.src)"><span>点击放大</span></button></template><p v-else role="status">图片暂时无法加载，请查看 GitHub 项目或刷新页面。</p><figcaption><strong>{{img.caption}}</strong><p>{{img.analysis}}</p></figcaption></figure></section><p class="paper-note">{{project.metric}} · {{project.unit}}</p></template>
 <template v-if="active==='skills'"><p class="lead">围绕 Agent 与大模型应用，从上下文组织到模型训练，再到产品实现。</p><ul class="skill-list"><li v-for="s in profile.skills" :key="s">{{s}}</li><li>AI 产品</li></ul><p>在窗边研究桌了解 RAG 与知识图谱的实践，在壁炉对话角了解 SFT、Badcase 分析与 DPO 对齐。</p></template>
 <CatChat v-if="active==='cat'" />
 <dl v-if="active==='links'" class="contact-details"><dt>电话</dt><dd><a :href="'tel:'+contact.phone">{{contact.phone}}</a></dd><dt>邮箱</dt><dd><a :href="'mailto:'+contact.email">{{contact.email}}</a></dd></dl>
 </template>
 </article>
 </dialog>
 </div>
</template>




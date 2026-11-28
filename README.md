# 馨语的森林小屋

张馨语的 2D 像素互动作品集，Vue 3 + TypeScript + Vite + Phaser 4.2.1。森林场景和角色为原创程序绘制。完整公开项目内容使用 HTML 面板阅读。

## 启动与预览

需要 Node.js 20.19+。

```powershell
cd D:/developer/zhangxinyu/rpg-portfolio
npm.cmd ci
npm.cmd run dev -- --port 5192
```

游戏版 http://127.0.0.1:5192/，正式版本地预览 http://127.0.0.1:5193/。默认游戏端口 5188，端口忙时直接报错，不终止已有服务。正式版本地启动时设置 PORTFOLIO_API_TARGET=http://127.0.0.1:8086，并使用 npm.cmd run dev -- --config vite.config.ts --port 5193。

```powershell
npm.cmd run build
npm.cmd run preview
```

生产预览 http://127.0.0.1:5189/rpg/，构建输出 dist/，默认生产路径为 /rpg/；正式站发布通过 RPG_PUBLIC_BASE 指定带版本号的 /assets/forest/<commit>/ 路径。缓存、依赖、游戏构建、截图和文档均在本目录。

## 交互

- 按住鼠标左键朝指针方向持续行走，按住拖动可转向；松开停止，悬停不移动。
- WASD / 方向键和手机触摸方向键也可移动，对角速度归一化。
- 墙体与家具碰撞，靠近物件后点击或 E 查看，远处不能直接打开。
- 阅读时暂停移动；Escape、关闭按钮、失焦和触摸取消清除输入。
- 小屋全屏，文字使用独立 DOM 层保持清晰，无底部手册或中央提示条。
- 8 个主要交互点，包含真实教育、实习公开概况、完整项目、技术方向、猫咪数字分身和信箱。
- 庭院底部小径进入后跳转正式版；正式版右上角可进入游戏版。
- 信箱直接显示用户授权公开的电话和邮箱，不访问私有接口。
- 数字分身无需通行证，仅使用公开资料回答；实习详情继续凭通行证在弹窗查看。
- 无声音，无战斗，无强制任务；减少动态效果时停用环境动画。探索进度只在当前页面内保存。

## 数据和权限

公开资料在 src/content/public-profile.json；联系资料在 src/content/contact.ts；图文映射在 project-media.ts。修改项目章节标题时同步图片映射键，图片放 public/assets/projects/ 并填写 alt、caption 和 analysis。

后端公开聊天只读取 public-profile.json，不将实习私有详情、resume-knowledge 或行为配置送入公开模型上下文。私有实习由 /api/private/resume 服务端鉴权。浏览器不保存通行证明文、模型密钥或私有正文到文件/持久存储；私有正文关闭面板后销毁。

开发与 preview 的受限同源代理默认连接 8086 本地后端，允许会话、登录退出、实习详情和聊天接口，检查请求来源与专用请求头。模型密钥留在服务端。本地会话 Cookie 隔离为 RPGSESSION，仅本机 HTTP 开发移除 Secure 标记，保留 HttpOnly / SameSite。不要把开发代理直接公开。

本地预览后端使用 H2 内存库和空模型密钥，可通过 PORTFOLIO_PASSCODE 提供本地测试通行证；它与生产数据库独立，不会生成真实 AI 回复。本地验证未调用付费模型。生产需同时更新正式前端、后端及游戏静态资源。

## 项目结构与换主题

- src/game/map.ts：960×640 世界坐标、出生点、物件与碰撞边界。
- src/game/art.ts：480×320 原生像素画布，统一放大两倍，原创角色四方向与步行帧。
- src/game/input.ts：键盘和触摸输入；scene.ts：鼠标按住移动、镜头、近距离交互与出口。
- src/game/pathfinding.ts：保留可通行线段检查；旧寻路函数不再用于鼠标移动。
- src/App.vue：HTML 标签、图文面板、公开联系资料和方向控制。
- src/components/CatChat.vue、PrivateContent.vue：公开聊天和受保护实习内容。
- src/services/chat.ts：接口请求、会话额度和内存对话。
- src/content/site-links.ts：开发与生产正式版入口。
- src/style.css：界面排版、配色与响应式样式。

移动家具时同步 map.ts 的边界与 art.ts 的绘制位置。anchor 保留为导航参考点；交互按角色到物品矩形最近边缘的距离判断，64 世界像素内即可从任意可到达方向查看，墙体和其他家具仍会遮挡。E 优先打开边缘距离最近的物品，点击名称可选择附近的其他物品。底部出口区域 x=430..530、y>=590。更换校园或太空主题时保留内容 ID 与 Bridge 接口，替换地图、画面、角色与样式即可。

## 来源与许可

详见 [docs/SOURCES.md](docs/SOURCES.md)。参考仓库无明确许可，未复制其代码、美术或字体。场景、人物、家具、植物、猫咪及头像为本次原创绘制；项目图片与公开文案按用户授权使用，不重新授予其中第三方内容自由许可。系统字体不打包字体文件，依赖许可保留在 node_modules 中。

## 验证

运行两版本地服务后，npm.cmd run test:browser 验证公开联系资料、匿名聊天界面、实习保护和双向入口。浏览器模型响应为明确标注的测试替身，应用代码不含模拟回答。verify-production-public.mjs 验证 /rpg/ 的生产场景、头像和全部项目图片。

后端 Maven 测试用独立内存 H2 库及回环模拟模型服务，验证匿名回复、会话隔离、额度、私有接口 401 和停用/删除通行证后的实习保护。详见 docs/public-release-browser.json 和 docs/backend-public-chat-tests.log。当前桌面/手机截图：screenshots/public-*、official-*。v2/v3 文件保留为历史记录。

已通过两版生产构建、后端 19 项测试和 Chrome 桌面/手机验证。未测实体手机；Phaser 独立延迟加载块仍有体积提醒。本次已按新授权修改正式版前后端源码，保留用户原有设计预览改动；未提交、未推送、未部署，线上版本尚未变化。


### 小屋生活互动（2026-11-27）
- 点击五盆独立盆栽可轻跳，点击狸花猫本体可伸展；点击猫的名称或靠近按 E 仍打开聊天。
- 走近扶手椅后点击入座，方向键、WASD、手机方向按钮或点击地面可起身。起身恢复到入座前可行走的位置。
- 动画遵循减少动态效果偏好；物件配置与动画位于 `src/game/props.ts`，绘制位于 `src/game/art.ts`。
- 实习解锁表单说明涉及公司业务及非公开项目细节，需要通行证并请访客谅解。正式版已有相同用途的说明。
- 本次共享通行证仅配置在正在运行的本地 H2 预览后端中，未写进前端或源码；内存数据库重启即清空，重新启动时需通过 `PORTFOLIO_PASSCODE` 环境变量重新提供。不影响线上通行证。
- `node scripts/verify-props.mjs` 在本地 Chrome 检查生活互动与说明面板，私有内容使用明确标记的模拟响应。真实登录另行验证授权状态，不读取私有资料。


## GitHub 与正式站发布
游戏保持独立仓库。正式前端仓库的 `.github/workflows/deploy.yml` 固定游戏提交 SHA，检出后独立安装与构建，将结果放入 `dist/assets/forest/<SHA>/`。构建正式版时通过 `VITE_GAME_URL` 设置对应入口，部署仍使用原有受限 SSH 通道。游戏资源使用版本目录，避免覆盖旧版本资源。
更新游戏后先推送游戏源码，再更新正式前端工作流中的 `GAME_REVISION` 并发布正式版。无需更改服务器 Nginx 或后端私有资源。通行证通过现有服务器数据库管理，不放入源码或构建产物。


正式网站：https://person.zhangxinyu.online ，从右上角“进入游戏版”访问当前已部署游戏。2026-11-28 已发布森林小屋、公开数字分身及双向入口；生产实习资料仍需服务器通行证。已完成线上桌面/手机与权限边界验证，未发送付费模型请求。

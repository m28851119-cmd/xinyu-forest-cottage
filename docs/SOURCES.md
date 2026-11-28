# 内容与素材来源

检查日期：2026-11-26。

| 内容 | 来源 | 使用范围 |
| --- | --- | --- |
| 姓名、简介、教育、实习公开概况、技术方向、项目全文 | ../springboot/src/main/resources/public-profile.json | 用户授权的公开资料，完整快照，无私有字段 |
| 项目图片与说明 | ../vue/src/project-media.ts 与 ../vue/public/assets/projects/ | 用户授权的公开展示图，保留原说明，未重新授予第三方素材许可 |
| 原站阅读与跳转语义 | ../vue/src/RefinedHome.vue、ProjectContent.vue；技能列出的公开路由 | 只读理解，网页面板自行实现 |
| 森林、小屋、角色、家具、植物、猫 | src/game/art.ts | 本次原创代码绘制，无外部美术素材 |
| 字体 | 本机系统字体 | 不打包字体文件 |
| 声音 | 无 | 未加载或播放 |

## 参考仓库

https://github.com/atilio-ts/rpg-2d-portfolio

只读检查 GitHub API 的仓库信息、main 递归文件树、README、src/main.js。仓库 license 字段为 null，文件树无 LICENSE；README 提及修改版 Happy La V2 Tileset（https://momen-games.itch.io/happy-la-v2-ts），未在仓库内提供可确认的素材许可文本。既未复制代码，也未下载/复用地图、精灵表、字体或图片。

参考交互：用角色移动探索作品集，碰撞目标触发内容，阅读时停止角色。这里自行实现 E/点击打开、独立网页面板、快速导航、触摸按键和归一化对角移动，不使用 Kaboom。

## 依赖

Phaser 4.2.1：MIT，https://github.com/phaserjs/phaser ，npm latest 元数据已核实。Vue、Vite、TypeScript、Playwright 等依赖的许可见各自 node_modules 下的 LICENSE 文件（TypeScript / Playwright 为 Apache-2.0，其余主要依赖为 MIT）；确切版本固定在 package-lock.json。无付费模型调用，无外部运行时 CDN。

## 隐私边界

没有读取 .env、私钥、通行证、private-profile.json 或 resume-knowledge.txt。没有复制联系方式或非公开实习详情。公开资料仅从明确指定的文件复制，原样日期与成果不扩写。未将数字分身知识引入前端。

## 第二版更新

新增原创 public/assets/tabby.svg 狸花猫头像。新增原站公开接口协议接入（只读检查 App.vue、PortfolioController.java 与 SecurityHeaders.java 的代码），不读取 resume-knowledge 或 private-profile 内容。运行时用户授权后返回的聊天消息只在内存中展示；没有将其打包为素材。旧的“无模型调用”描述针对第一版；第二版用户主动发送聊天会调用原站真实数字分身，自动测试未调用模型。

## 2026-11-27 公开权限更新

用户明确授权公开电话 17719510126 与邮箱 17719510126@163.com，写入 src/content/contact.ts。数字分身公开开放，但模型上下文只采用 public-profile.json；私有实习仍由服务端通行证验证。前述“全部联系方式不公开”“数字分身必须通行证”是早期版本边界，现按本次用户授权更新。未读取真实私有资料或模型密钥，未运行付费模型请求。

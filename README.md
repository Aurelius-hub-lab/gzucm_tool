# gzucm_tool

#### 介绍
#招聘海报生成器 (Poster Generator)

这是一个基于 **Cloudflare 全栈生态** 构建的在线招聘海报生成器。它抛弃了沉重的后端服务器，利用 Cloudflare Pages 和 D1 数据库实现了极速部署与数据持久化。
我也就是随便设计一些代码，以供勤工服务更方便喵~

#### 软件架构
## 📁 项目结构

```text
/
 ├── index.html                  # 主页面（包含 UI、渲染逻辑、本地缓存逻辑）
 ├── schema.sql                  # D1 数据库建表脚本
 ├── wrangler.toml               # Cloudflare 配置文件（需填入真实的 D1 database_id）
 ├── snapdom.min.js              # 海报生成依赖库
 ├── logo.png                    # 海报水印图片
 └── functions/
     └── api/
         └── projects/
             ├── index.js        # 处理 /api/projects（获取列表、新建、清空）
             └── [id].js         # 处理 /api/projects/:id（获取单条、更新、删除）


####✨ 核心功能

1. **纯前端海报渲染**：基于 `snapdom` 将 DOM 实时转换为高清 PNG，无需依赖后端生图服务。
2. **所见即所得**：输入文字即时预览，支持 Markdown 风格的 `**加粗**` 语法。
3. **云端数据持久化**：利用 Cloudflare D1 数据库保存历史项目，最多支持 200 个项目，单项目限制 1MB。
4. **本地优先体验**：结合 IndexedDB 实现断网草稿保存和列表缓存，打开网页速度极快。
5. **响应式适配**：移动端侧边栏抽屉式设计，手机也能顺畅编辑和生成海报。

#### 🛠️ 技术栈

1. **前端**：原生 HTML / CSS / JavaScript
2. **海报生成**：[snapdom](https://github.com/zumerlab/snapdom)
3. **后端 API**：Cloudflare Pages Functions (基于文件路径的零配置路由)
4. **数据库**：Cloudflare D1 (Serverless SQL)
5. **本地缓存**：IndexedDB

#### 使用说明

1.  就正常使用就好了喵~
2.  很简单的喵~
3.  喵也不知道怎么形容怎么做~

#### 参与贡献

1.  Fork 本仓库
2.  新建 Feat_xxx 分支
3.  提交代码
4.  新建 Pull Request
5.  完成上面的都是我和deepseek

#### 特技

1.  使用 Readme\_XXX.md 来支持不同的语言，例如 Readme\_en.md, Readme\_zh.md
2.  Gitee 官方博客 [blog.gitee.com](https://blog.gitee.com)
3.  你可以 [https://gitee.com/explore](https://gitee.com/explore) 这个地址来了解 Gitee 上的优秀开源项目
4.  [GVP](https://gitee.com/gvp) 全称是 Gitee 最有价值开源项目，是综合评定出的优秀开源项目
5.  Gitee 官方提供的使用手册 [https://gitee.com/help](https://gitee.com/help)
6.  Gitee 封面人物是一档用来展示 Gitee 会员风采的栏目 [https://gitee.com/gitee-stars/](https://gitee.com/gitee-stars/)

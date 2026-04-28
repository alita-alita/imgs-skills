# 图辞

图辞是一个跨行业 Prompt 工作台，当前首个垂直场景是室内设计。它把 `参考图 -> 结构化 Prompt -> 编辑 -> 保存版本 -> 模板复用 -> 历史对比` 这条链路放到同一个工作台里，方便团队把经验沉淀成可复用资产。

## 当前能力

- 项目工作台：按项目沉淀 Prompt、版本、结果图和模板
- 室内设计 Schema：空间类型、风格、材质、灯光、镜头、软装等结构化字段
- 参考图分析：支持参考图 URL 和本地图片入口，当前通过 mock analyzer 输出结构化结果
- 版本管理：保存 Prompt 版本、维护结果图 URL、标记首选方案
- 模板库：筛选模板并复用到最近项目
- 历史对比：查看两版 Prompt 差异、结果预览和放大并排对比入口

## 本地启动

1. 安装依赖

```bash
npm install
```

2. 准备环境变量

```bash
cp .env.example .env
```

3. 生成 Prisma Client

```bash
npm run prisma:generate
```

4. 初始化或同步本地数据库

```bash
npm run prisma:push
```

如果你的本地 SQLite 正在被开发服务器占用，先停掉 `npm run dev` 再执行一次。

5. 写入演示数据

```bash
npm run prisma:seed
```

6. 启动开发服务器

```bash
npm run dev
```

默认地址是 [http://127.0.0.1:3000](http://127.0.0.1:3000)。

## 常用验证命令

```bash
npm run lint
npm run test
npm run test:e2e -- --project=chromium
```

## 演示路径

- `/projects`：查看项目列表
- `/projects/:projectId`：打开工作台
- `/templates`：查看模板资产库
- `/history`：查看版本对比

## Demo 数据

`npm run prisma:seed` 会写入一套室内设计演示数据，包括：

- 1 个演示项目：`万科样板间提案`
- 2 张参考图
- 2 个 Prompt 版本
- 2 个模板
- 1 个首选方案

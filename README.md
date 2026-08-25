### 什么是monorepo?

传统模式是一个项目对应一个仓库，而monorepo是一个仓库对应多个项目。

- pnpm workspaces：轻量高效，基于硬链接节省磁盘空间；
- yarn workspaces：与 yarn 包管理器集成，支持多包管理；
- lerna：专注于多包发布、版本管理，常与 yarn/pnpm 配合使用；
- turbo：专注于构建优化，通过缓存和并行构建提高构建速度；

有什么优势吗？

1. 根项目可以使用共享依赖：例如A B C三个项目都需要使用dayjs只需要在根目录安装一次即可，传统的做法就是每个项目都要安装一次。
2. 子项目间的依赖可以直接引用本地包，实时更新，不需要重复安装依赖。
3. TypeScript管理，前后端共用一份TypeScript类型，后端增加字段，前端同步更新，完美避开了丢失字段的问题。

### 初始化项目

```bash
npm i pnpm -g
```

对其版本号

pnpm 10.26.1
node v24.11.1
nest 11.0.14

1. 新建apps目录，用于存放前端项目
2. 新建server目录，用于存放后端项目
3. 新建packages目录，用于存放公共包
4. 新建子目录packages/common，用于存放公共类型
5. 新建子目录packages/config，用于存放公共配置
6. 创建pnpm-workspace.yaml管理monorepo项目

```yaml
packages:
  - "apps/*"
  - "server"
  - "packages/*"
```

定义package.json name字段 使用@开头

apps执行,初始化vue项目

```bash
npm init vue
```

server执行,初始化nest项目

```json
{
  "webpack": true, //移除这一行代码
  "generateOptions": {
    "spec": false
  }
}
```

```bash
nest new server
cd server
npx prisma init
nest g app ai
nest g lib shared // 生成后端共享库
nest g res chat --project ai
nest g res user --project server //在根目录server下使用：server目录下的src生成user文件夹
nest g mo prisma --project shared
nest g s  prisma --project shared
```

### 第二阶段配置启动命令

concurrently可以同时启动多个命令

```bash
pnpm install concurrently -w
```

pnpm --filter就是指定包名启动命令

```bash
pnpm --filter @en/server start:dev
pnpm --filter @en/ai start:dev
pnpm --filter @en/web start:dev
```

安装本地模块

```bash
pnpm --filter @en/web add @en/config@workspace:*
pnpm --filter @en/server add @en/config@workspace:*
```

### 第三阶段配置数据库

根目录 下 pnpm add dayjs md5 @@types/md5 -w // 安装dayjs md5 md5类型 公共的包


# AGENTS.md

英语学习全栈 monorepo：pnpm workspace + NestJS 后端 + Vue 3 前端。Node 24 / pnpm 10.26。

## 常用命令（仓库根目录执行）

- `pnpm web` / `pnpm server` / `pnpm ai` — 分别启动 web、主 API、AI 服务（watch 模式）
- `pnpm all` — concurrently 同时启动以上三个
- 依赖安装一律在根目录 `pnpm install`（`server/pnpm-lock.yaml` 是历史残留，以根 lockfile 为准）
- 给某个包加依赖：`pnpm --filter @en/web add <pkg>`；加本地包用 `@workspace:*` 协议
- web 构建自带类型检查：`pnpm --filter @en/web build` = `vue-tsc --build` + `vite build`
- server 构建会同时构建两个 Nest 应用：`pnpm --filter @en/server build`

## 结构与包边界

pnpm workspace 成员：`apps/*`、`server`、`packages/*`。

- `server/`（`@en/server`）— NestJS monorepo 模式（nest-cli.json `"monorepo": true`），内含：
  - `apps/server`：主 API，端口 3000，全局前缀 + URI 版本 → `http://localhost:3000/api/v1/*`
  - `apps/ai`：AI 服务（LangChain/DeepSeek/LangGraph），端口 3001 → `http://localhost:3001/ai/v1/*`
  - `libs/shared`：共享库（Prisma、JWT 守卫、MinIO、BullMQ、Email、统一响应拦截器），代码内通过 tsconfig paths 别名 `@libs/shared` 引用（jest moduleNameMapper 也映射了它）
- `apps/web/`（`@en/web`）— Vue 3 + Vite + Element Plus + Tailwind 4 + Pinia，端口 8080；vite 代理 `/api`→3000、`/ai`→3001
- `apps/tracker/`（`@en/tracker`）— 埋点 SDK，Vite 库模式构建。**web 消费的是它的 `dist` 产物且 dist 已提交 git**：改 tracker 源码后必须 `pnpm --filter @en/tracker build` 并一并提交 dist
- `packages/common/`（`@en/common`）— 前后端共享 TS 类型契约。**没有根 index，只能按子路径导入**：`import type { User } from '@en/common/user'`。新增领域就建 `<domain>/index.ts`
- `packages/config/`（`@en/config`）— 唯一的 `index.ts` 集中定义各服务端口，改端口只改这里（`reactWeb: 8081` 是残留，React 应用已删除）

## Prisma / 数据库

- schema：`server/prisma/schema.prisma`；Prisma 7 + driver adapter（`@prisma/adapter-pg`），`PrismaService` 在 `server/libs/shared/src/prisma/`
- 生成的客户端输出到 `server/libs/shared/src/generated/prisma/`（**已提交 git，勿手改**）
- 改 schema 后在 `server/` 目录执行 `npx prisma generate`（或 `migrate dev`）；seed：`npx prisma db seed`（跑 `tsx prisma/seed.ts`）
- Prisma CLI 通过 `prisma.config.ts` 的 `dotenv/config` 只加载 `server/.env`

## 环境与服务依赖

- Nest 应用（`ConfigModule.forRoot({ envFilePath: '.env' })`）和 Prisma 都**只读 `server/.env`**；`.env.development.local` / `.env.production.local` 当前不被任何代码加载
- 本地跑后端需要外部服务：PostgreSQL（用到 `english` 和 `langchain` 两个库）、Redis（BullMQ 队列）、MinIO（头像/文件存储）；DeepSeek、博查搜索、支付宝沙箱、QQ 邮箱的 key 都在 `server/.env`
- `server/.env` 含真实密钥——不要泄露到提交或回复中

## 测试与 lint（现状有坑）

- server 配了 jest（testRegex `.*\.spec\.ts$`，roots `apps/` + `libs/`），**但仓库里没有任何 .spec.ts 文件**，`pnpm --filter @en/server test` 会报 "No tests found"；`test:e2e` 指向的 `apps/server/test/jest-e2e.json` 不存在，e2e 不可用
- 只有 server 有 eslint：`pnpm --filter @en/server lint`（eslint 9 flat config + prettier，自动 --fix）
- web 没有 eslint，只有 `pnpm --filter @en/web format`（prettier）
- 根目录无 lint/test 脚本，无 CI

## 约定

- `nest-cli.json` 设了 `generateOptions.spec: false`，`nest g` 不会生成测试文件；生成资源时在 `server/` 目录用 `nest g res xxx --project server`（或 `--project ai`）
- server 两个应用的响应都经 `libs/shared` 的 `InterceptorInterceptor` / `InterceptorExceptionFilter` 全局包装，前端按包装后的结构取数据
- README.md 是中文的搭建教程（含 nest 脚手架命令），不是运行文档；以上命令以本文件为准

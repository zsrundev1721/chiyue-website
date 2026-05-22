# 驰悦·专注德系改装 — PC端官网

基于 **Vue 3 + Vite + Vue Router + SCSS** 构建的品牌官网，与微信小程序共享同一套后端 API。

## 项目结构

```
chiyue-website/
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── main.js
    ├── App.vue
    ├── api/
    │   └── index.js          # API 接口层
    ├── components/
    │   ├── AppHeader.vue     # 顶部导航
    │   ├── AppFooter.vue     # 底部
    │   └── FloatBtn.vue      # 悬浮咨询按钮
    ├── router/
    │   └── index.js          # 路由配置
    ├── styles/
    │   ├── variables.scss    # SCSS 变量
    │   └── global.scss       # 全局样式
    ├── utils/
    │   └── request.js        # Axios 封装
    └── views/
        ├── Home.vue          # 首页
        ├── Product.vue       # 产品中心
        ├── ProductDetail.vue # 产品详情
        ├── Cases.vue         # 整车案例
        ├── CaseDetail.vue    # 案例详情
        └── Contact.vue       # 联系我们
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## API 代理

开发环境通过 Vite proxy 将 `/app/*` 请求代理到后端服务 `http://192.168.2.158:8080`。

## 设计风格

极简黑灰白配色体系，与微信小程序保持品牌一致性：
- 主色：`#212529`
- 背景：`#f8f9fa`
- 卡片：`#ffffff`
- 辅助文字：`#868e96`
- 渐变按钮：`linear-gradient(135deg, #212529, #495057)`

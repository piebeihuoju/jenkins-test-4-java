# Flowline 前端构建示例

在 Node.js 22 和 npm 10 中运行以下命令。

```sh
npm ci --ignore-scripts
npm run test:ci
npm run build
```

测试报告输出到 `junit.xml`。构建完成后打开 `dist/index.html`，可切换原始体积和压缩后的体积。页面使用演示数据，不请求外部资源。

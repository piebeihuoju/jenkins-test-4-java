# Spring Boot 多任务构建示例

这个分支使用 Spring Boot、Apache Commons Lang 和 JUnit Jupiter，演示依赖下载、三个单元测试和可执行 JAR 打包。程序在命令行打印问候语后退出，无需启动服务器。

使用 JDK 17 或 21 和 Maven 3.9 运行以下命令。

```sh
cd services/hello
mvn -B clean compile
mvn -B verify
java -jar target/dist/spring-boot-demo.jar Flowline
```

最后一行应为 `Hello, Flowline!`。测试报告在 `target/surefire-reports/`。在流水线中将两个任务的工作目录都设为 `services/hello`，上传节点选择 `tar.gz` 并填写 `services/hello/target/dist`。

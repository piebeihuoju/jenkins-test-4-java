# Hello World

用于验证 Flowline 从 GitHub 拉取 Java 项目并核对提交。项目使用 Java 17，且没有运行时依赖。

## 构建与运行

安装 JDK 17 或更新版本及 Maven 3.9 后，在项目根目录运行

```sh
mvn -B clean package
java -jar target/hello-world.jar
```

预期输出为 `Hello, World!`。

也可以仅用 JDK 直接运行源文件。

```sh
java src/main/java/example/HelloWorld.java
```

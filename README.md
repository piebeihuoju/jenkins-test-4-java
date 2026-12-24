# C++ 构建示例

在含 Bash、C++17 编译器、CMake、Ninja 的 Linux 环境中，从仓库根目录运行以下命令。

```bash
export BUILD_TYPE=Release
cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE="$BUILD_TYPE"
cmake --build build -j 2
bash ci/test.sh
cmake --install build --prefix "$PWD/stage"
./stage/bin/hello Jenkins
```

测试包含默认问候语和带参数的问候语。归档 `stage` 后，在兼容的 Linux x86-64 环境解压并运行 `./bin/hello Jenkins`，预期输出 `Hello, Jenkins!`。

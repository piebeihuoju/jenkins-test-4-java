#!/usr/bin/env bash
set -euo pipefail
echo "Testing ${BUILD_TYPE} binaries"
ctest --test-dir build --output-on-failure

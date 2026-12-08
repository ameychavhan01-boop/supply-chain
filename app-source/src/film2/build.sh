#!/bin/bash
# Bundle the Futuristic 2 film: needs node_modules with three@0.160.0 and esbuild (see README.md).
set -e
cd "$(dirname "$0")"
./node_modules/.bin/esbuild index.js --bundle --minify --format=iife --target=es2019 --legal-comments=none --log-level=warning --outfile=film2.min.js
echo "film2.min.js $(( $(wc -c < film2.min.js) / 1024 )) KB"

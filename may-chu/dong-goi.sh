#!/bin/bash
# bundle the server logic and the sign-in library; $1 = folder holding node_modules with esbuild, @netlify/blobs, @netlify/identity
cd "$(dirname "$0")"; export NODE_PATH="$1/node_modules"
"$1/node_modules/.bin/esbuild" goi.js --bundle --platform=node --format=esm --target=node20 --minify --outfile=../netlify/goi/goi.mjs --banner:js="import{createRequire}from'module';const require=createRequire(import.meta.url);"
echo "export { getUser, login, logout, handleAuthCallback, acceptInvite, requestPasswordRecovery, updateUser } from '@netlify/identity';" | "$1/node_modules/.bin/esbuild" --bundle --platform=browser --format=esm --target=es2022 --minify --outfile=../thu-vien/identity.js

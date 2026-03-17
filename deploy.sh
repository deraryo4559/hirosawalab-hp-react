#!/bin/bash
# deploy.sh — Vite ビルドをラボサーバーへ同期するスクリプト

set -e  # エラー時に即停止

# ===== 設定 =====
REMOTE_USER="hirosawalab"
REMOTE_HOST="133.34.8.52"
# サーバー上のウェブルートパス（実際のパスに合わせて変更してください）
REMOTE_PATH="/home/hirosawalab/public_html/"
LOCAL_BUILD_DIR="./dist/"
# ================

echo "==> ビルド開始..."
npm run build

echo "==> サーバーへ同期中: ${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_PATH}"
rsync -avz --progress --delete \
    "${LOCAL_BUILD_DIR}" \
    "${REMOTE_USER}@${REMOTE_HOST}:${REMOTE_PATH}"

echo "==> デプロイ完了！"

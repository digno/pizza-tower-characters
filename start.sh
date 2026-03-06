#!/bin/bash

echo "🍕 Pizza Tower Characters - Quick Start"
echo "========================================"
echo ""

# 检查是否在项目目录
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the pizza-tower-characters directory"
    exit 1
fi

# 检查依赖是否安装
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# 检查数据库是否存在
if [ ! -f "database/pizza-tower.db" ]; then
    echo "🗄️  Initializing database..."
    npm run init-db
    echo ""
fi

# 检查后端是否运行
if lsof -ti:3001 > /dev/null 2>&1; then
    echo "⚠️  Backend server already running on port 3001"
else
    echo "🚀 Starting backend server..."
    npm run server > /tmp/pizza-server.log 2>&1 &
    sleep 2
fi

# 检查前端是否运行
if lsof -ti:5173 > /dev/null 2>&1; then
    echo "⚠️  Frontend server already running on port 5173"
else
    echo "🎨 Starting frontend server..."
    npm run client > /tmp/pizza-client.log 2>&1 &
    sleep 2
fi

echo ""
echo "✅ All servers started successfully!"
echo ""
echo "📱 Frontend: http://localhost:5173/pizza-tower-characters/"
echo "🔧 Backend API: http://localhost:3001"
echo "🎬 Admin Panel: http://localhost:5173/pizza-tower-characters/admin"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# 等待用户中断
trap "echo ''; echo 'Stopping servers...'; lsof -ti:3001 | xargs kill -9 2>/dev/null; lsof -ti:5173 | xargs kill -9 2>/dev/null; echo 'Servers stopped.'; exit 0" INT

# 保持脚本运行
while true; do
    sleep 1
done

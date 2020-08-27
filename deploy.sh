# 确保脚本抛出遇到的错误
set -e

# 生成静态文件
npm run build

# 将当前整个文件推送到git master分支
git add .
git commit -m 'update blog'
git push -f https://gitee.com/pantong/pantong.git master

# 进入生成的文件夹,将打包后的文件推送的pages分支
cd public
git init
git add .
git commit -m 'pages update'
git push -f https://gitee.com/pantong/pantong.git master:pages

cd -

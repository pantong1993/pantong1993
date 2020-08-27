---
title: Electron
date: 2020-08-27
---

## 1.入门

**资源参考**

- [Electron官网](https://www.electronjs.org/)
- [W3C Electron中文文档](https://www.w3cschool.cn/electronmanual/)
- [菜鸟Electron教程](https://www.bootwiki.com/electron/electron-intro.html)
- [github-Electron-vue](https://github.com/SimulatedGREG/electron-vue)
- [Electron-vue中文文档](https://simulatedgreg.gitbooks.io/electron-vue/content/cn/)

### 1.1.介绍

Electron 可以让你使用纯 JavaScript 调用丰富的原生 APIs 来创造桌面应用。你可以把它看作是专注于桌面应用而不是 web 服务器的，node.js 的一个变体。Electron 使用 web 页面作为它的 GUI，所以你能把它看作成一个被 JavaScript 控制的，精简版的 Chromium 浏览器,并且可以与底层操作系统交互。

> Electron = Chromium + Node.js + Native API

- Chromium : 为Electron提供了强大的UI能力，可以不考虑兼容性的情况下，利用强大的Web生态来开发界面。
- Node.js ：让Electron有了底层的操作能力，比如文件的读写，甚至是集成C++等等操作，并可以使用大量开源的`npm`包来完成开发需求。
- Native API ： Native API (操作系统接口) 让Electron有了跨平台和桌面端的原生能力，比如说它有统一的原生界面，窗口、托盘这些。

**可以理解为跨平台桌面应用开发工具**

### 1.2.环境搭建

- 先安装node.js

```shell
# 全局安装electron
# npm慢,使用cnpm 淘宝源
npm install -g cnpm
# 全局安装指定版本,使用稳定版本,避免有bug
cnpm install -g electron@9.2.1
electron -v
> v9.2.1
# 表示安装成功
electron
# 会弹出electron窗口
```

```shell
# 在当前项目安装
cnpm install -s electron@9.2.1
npx electron -v
> v9.2.1
# 表示安装成功
npx electron
# 会弹出electron窗口
```

### 1.3.简单示例

```shell
# 创建文件夹 electron_demo
# 1.当前文件夹,npm初始化
npm init -y
# 2.安装electron
cnpm install -s electron@9.2.1
# 3.创建对应文件,目录结构如下
electron_demo
├── node_modules
│   └── 包文件
├── index.html  # 主页面
├── index.js  # 主进程js
├── package.json  # 包管理文件
```

```html
<-- index.html -->
...
<h2>
    hello world
</h2>	
...
```

```javascript
// index.js
// 导入electron包
let electron = require("electron")
// 获取app对象(可以理解为主进程对象)
let app = electron.app
// 获取浏览器窗口对象
let BrowserWindow = electron.BrowserWindow
// 设置新浏览器对象
let newWindow = null

// 监听事件
app.on("ready",()=>{
    // 创建浏览器对象窗口,并设置属性
    newWindow = new BrowserWindow({
        width: 1200,
        height: 1200,
    })
    // 载入html文件
    newWindow.loadFile("index.html")
    // 监听窗口关闭事件,设值为null,释放资源
    newWindow.on("close", () => {
        newWindow = null
    })
})
```

```shell
# 执行
npx electron .
# 看到第一个electron应用创建完成
```

## 2.执行node.js

**通过node.js读取文件示例**

- 设值允许执行node

```javascript
// 允许执行node.js
newWindow = new BrowserWindow({
    width: 1200,
    height: 1200,
    // 创建对象时,允许执行node.js
    webPreferences: { nodeIntegration: true }
})
```

- html书写代码

```html
<h1>hello world</h1>
<button id="btn">载入文件</button>
<div id="content"></div>
<script src="render/index.js"></script>
```

- js代码

```javascript
// 创建render文件夹及文件index.js
// node操作文件模块
let fs = require("fs")

window.onload = () => {
    // 获取元素
    let btn = document.querySelector("#btn")
    let content = document.querySelector("#content")

    // 绑定点击事件
    btn.onclick = () => {
        // 读取文件,设置到div中
        fs.readFile("stu.txt", "utf8", (error, data) => {
            console.log(data)
            // 设值到页面
            content.innerHTML = data
        })
    }
}
```

- 注意需要在项目根目录创建`stu.txt`文件

```shell
npx electron .
# 执行,点击按钮发现文本内容被读取到页面中了
```

## 3.remote使用

### 3.1.electron进程相关概念 

**主进程**

在 Electron 里，运行 `package.json` 里 `main` 脚本的进程被称为**主进程**(也就是index.js文件的内容)。在主进程运行的脚本可以以创建 web 页面的形式展示 GUI。

**渲染进程**

由于 Electron 使用 Chromium 来展示页面，所以 Chromium 的多进程结构也被充分利用。每个 Electron 的页面都在运行着自己的进程，这样的进程我们称之为**渲染进程**。

**主进程与渲染进程的区别**

主进程使用 BrowserWindow 实例创建网页。每个 BrowserWindow 实例都在自己的渲染进程里运行着一个网页。当一个 BrowserWindow 实例被销毁后，相应的渲染进程也会被终止。

主进程管理所有页面和与之对应的渲染进程。每个渲染进程都是相互独立的，并且只关心他们自己的网页。

由于在网页里管理原生 GUI 资源是非常危险而且容易造成资源泄露，所以在网页面调用 GUI 相关的 APIs 是不被允许的。如果你想在网页里使用 GUI 操作，其对应的渲染进程必须与主进程进行通讯，请求主进程进行相关的 GUI 操作。

在 Electron，我们提供用于在主进程与渲染进程之间通讯的 ipc模块。并且也有一个远程进程调用风格的通讯模块 remote。

### 3.2.打开新页面

```html
<-- index.html -->
...
<button id="openWin">打开新窗口</button>
<script src="render/index.js"></script>
...
```

```javascript
// render/index.js
let electron = require("electron")

// 渲染进程必须通过remote模块
const BrowserWindow = electron.remote.BrowserWindow

window.onload = () => {
    // 打开新窗口
    let openWin = document.querySelector("#openWin")
    openWin.onclick = () => {
        let newWin = new BrowserWindow({
            width: 600,
            height: 600
        })
        // 打开网址
        newWin.loadURL("https://www.bilibili.com/")
        // 打开文件
        // newWin.loadFile("new_index.html")
        newWin.on("closed", () => {
            newWin = null
        })
    }
}
```

```shell
npx electron .
# 执行点击,可以打开新窗口
```

## 4.菜单

`menu` 类可以用来创建原生菜单，它可用作应用菜单和右键菜单,这个模块是一个主进程的模块，并且可以通过 `remote` 模块给渲染进程调用.

### 4.1.应用菜单(导航菜单)

- 在主进程中使用

```javascript
// 项目根目录 menu.js
// 导入模块
let Menu = require("electron").Menu

// 构建菜单文本
let template = [
    {
        label: "文件",
        submenu: [
            {
                label: "打开百度",
            },
            {
                label: "打开文件"
            },
        ]
    },
    {
        label: "编辑",
        submenu: [
            {label: "前进"},
            {label: "后退"},
        ]
    }
]
// 创建菜单
let m = Menu.buildFromTemplate(template)
// 设值为应用菜单
Menu.setApplicationMenu(m)
```

```javascript
// index.js
app.on("ready", () => {
    // 导入menu文件即可,相当于代码写在这个地方
    require("./menu.js")
	......
}
```

- 启动引用发现默认菜单已经被替换

### 4.2.菜单绑定事件

```javascript
let Menu = require("electron").Menu
let BrowserWindow = require("electron").BrowserWindow

let template = [
    {
        label: "文件",
        submenu: [
            {
                label: "打开百度",
                // 菜单绑定点击事件
                click:()=>{
                    let win = new BrowserWindow({
                        width:750,
                        height:750,
                        webPreferences:{nodeIntegration:true}
                    })
                    win.loadURL("https://www.baidu.com")
                    win.on("closed", ()=>{
                        win = null
                    })
                }
            },
            {
                label: "打开控制台",
                click:(item, focusedWindow)=>{
                    console.log(item)
                    if (focusedWindow){
                        focusedWindow.webContents.openDevTools()
                    }
                }
            },
        ]
    },
    {
        label: "编辑",
        submenu: [
            {label: "前进"},
            {label: "后退"},
        ]
    }
]

let m = Menu.buildFromTemplate(template)

Menu.setApplicationMenu(m)
```

- 通过绑定`click`,设置点击事件
- 以上因为在主进程,所以使用`require("electron").BrowserWindow`
- `click`有参数`item`,`focusedWindow`
  - `item`为当前菜单对象
  - `focusedWindow`为当前窗口对象
- `newWin.webContents.openDevTools()`打开控制台,可以绑定当前窗口`focusedWindow.webContents.openDevTools()`通过菜单打开控制台

### 4.3右键菜单

```javascript
// render/index.js
// 菜单模版
var rightTemplate = [
    { label: "粘贴" },
    { label: "复制" },
]
// 渲染菜单模版获取菜单对象
var m = electron.remote.Menu.buildFromTemplate(rightTemplate)

// 绑定右键事件
window.addEventListener('contextmenu', (e) => {
    // 阻止当前窗口默认事件
    e.preventDefault()

    // 将菜单模版渲染到右键菜单
    // electron.remote.getCurrentWindow()获取当前window窗口
    m.popup({ window: electron.remote.getCurrentWindow() })
})
```

- 同理重新绑定`click`事件即可.

## 5.子窗口

- **相当于是`html5`事件**

### 5.1打开子窗口

```html
<button id="btn2">打开子窗口</button>
<br>
<!-- 父窗口获取消息 -->
<div id="msg"></div>
<br>
```

```javascript
window.onload = () => {
    let btn2 = document.querySelector("#btn2")
        btn2.onclick = (e) => {
            // 打开url
            // window.open("https://www.qq.com")
            // 打开本地文件
            window.open("./popup_page.html")
    }
}
```

### 5.2子->父窗口通信

- 子窗口 popup_page.html

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>

<body>
    <h2>我是弹出的子窗口</h2>
    <button id="popBtn">向窗口发送信息</button>
</body>
<script>
    let btn = document.querySelector("#popBtn")
    btn.onclick = () => {
        // 向父窗口发送消息
        window.opener.postMessage("我是子窗口的消息")
    }
</script>

</html>
```

- 父窗口

```javascript
// 绑定message事件即可
window.addEventListener("message", (event)=>{
    let msgDiv = document.querySelector("#msg")
    // 父窗口获取子窗口数据事件,可以查看event其他属性
    console.log(event)
    // data就是发送的数据
    msgDiv.innerHTML = event.data
})
```

## 6.对话框

### 6.1打开文件

```html
<!-- 打开文件 -->
<button id="openFile">打开文件窗口</button>
<br>
<img src="" alt="" id="img" style="height: 200px; width: auto;">
<br>
```

```javascript
app.on("ready",()=>{
    ......
    // 打开文件对话框
    let openFile = document.querySelector("#openFile")
    let img = document.querySelector("#img")
    openFile.onclick = () => {
        dialog.showOpenDialog({
            title: "请选择照片",
            // 默认填充选择框的内容
            defaultPath: "sylm.jpg",
            // 对话框的button文本内容
            buttonLabel: '请选择照片',
            // 文件选择过滤
            filters: [{ name: "img", extensions: ["jpg", "png"] }]
        }).then(res => {
            // 获取图片路径
            console.log(res)
            // 设值dom属性,图片会显示在页面上
            img.setAttribute("src", res.filePaths[0])
        })
    }
    ......
})
```

- `filePaths`为一个数组,选择一个文件时,为数组第一项;

### 6.2保存文件

```html
<!-- 保存文件对话框 -->
<button id="saveFile">保存文件</button>
<br>
```

```javascript
// render/index.js

// 保存文件
let saveFile = document.querySelector("#saveFile")
saveFile.onclick = () => {
    dialog.showSaveDialog({
        title: '保存文件',
        defaultPath: '美女.txt'
    }).then(res => {
        console.log(res)
        // 可以通过node.js往文件写内容(sync为同步)
        fs.writeFileSync(res.filePath, "石原里美,新垣结衣")
        // 内容被写到文件中了
    })
}
```

### 6.3消息对话框

```html
<!-- 确认对话框 -->
<button id="messageBtn">对话框</button>
<br>
```

```javascript
// render/index.js
// 确认信息对话框
let messageBtn = document.querySelector("#messageBtn")
messageBtn.onclick = ()=>{
    dialog.showMessageBox({
        // type类型为:none、info、error、question和warning
        type: "question",
        title: "看不看美女?",
        message: "都是小姐姐,看不看美女",
        buttons: ["看","不看"]
    }).then(res=>{
        console.log(res)
        // 返回button索引,根据索引再去执行相应操作
        if (res.response == 0) {
            img.setAttribute("src", "sylm.jpg")
        } else {
            dialog.showMessageBoxSync({
                type: 'info',
                title: "确认",
                message: "恭喜你抵制了诱惑"
            })
        }
    })
}
```

## 7.html5 API

### 7.1.网络监控事件

- 其实是`html5` API接口

```html
<-- index.js -->

<script>
    // 监听联网事件(必须先断网再联网才能触发)
    window.addEventListener("online", (event)=>{
        console.log(event)
        alert("网来了")
    })
	// 监听断网事件
    window.addEventListener("offline", (event)=>{
        console.log(event)
        alert("网断了")
    })
</script>
```

### 7.2.底部通知消息

```html
<!-- 底部消息栏 -->
<button id="notifyBtn">消息框</button>
<br>
```

```javascript
// 底部消息框
let notifyBtn = document.querySelector("#notifyBtn")
// 详细请查看 H5的NotificationAPI
let option = {
    tile:"订单信息",
    body: "注意有订单来了,请注意查看!"
}
notifyBtn.onclick = ()=>{
    new window.Notification(option.tile, option)
}
```

- 通知栏`API`详细可查询`html`

## 8.快捷键

```javascript
// 全局注册快捷键,尽量写在主进程
let globalShortcut = electron.globalShortcut

app.on("ready",()=>{
    // 注册快捷键
    globalShortcut.register("ctrl+a", () => {
        // 主进程的console会打印在控制台
        console.log("111")
        newWindow.loadURL("https://www.baidu.com")
    })
    // 校验快捷键是否注册成功
    let isRegister = globalShortcut.isRegistered("ctrl+a")
    console.log(isRegister)  
})

// 程序退出前
// 注销快捷键
app.on("will-quit", ()=>{
    // 注销单个快捷键
    globalShortcut.unregister("ctrl+a")
    // 注销所有快捷键
    globalShortcut.unregisterAll()
})
```

- 主进程的`console`会打印在控制台

## 9.打开视图

```javascript
// 在主进程中
app.on("ready",()=>{
    // 载入网页到应用中
    var Browser = electron.BrowserView
    let view = new Browser()
    // 设置主窗口可用
    newWindow.setBrowserView(view)
    // 设值样式
    view.setBounds({
        x: 300,
        y: 0,
        width: 300,
        height: 300
    })
    // 载入url
    view.webContents.loadURL("https://www.bilibili.com")  
})
```

## 9.剪贴板

```html
<!-- 剪贴板事件 -->
<div>
    激活码: <span id="code">hjdsauencaldkjauiepodjsda</span>
    <button id="copy">复制</button>
</div>
<input type="text">
```

```javascript
// 剪贴板事件
let code = document.querySelector("#code")
let copy = document.querySelector("#copy")
copy.onclick = ()=>{
    clipboard.writeText(code.innerHTML)
    dialog.showMessageBoxSync({
        title: "提示",
        message: "复制成功"
    })
}
```

## 10.打包 

- `electron-package`打包

```shell
# 安装
npm install electron-packager --save-dev

electron-packager <location of project> <name of project> <platform> <architecture> <electron version> <optional options>
```

```shell
# 写入npm包管理脚本

"packager": "electron-packager ./ HelloWorld --all --out ./outApp  --overwrite --icon=./app/img/icon/icon.ico"
```


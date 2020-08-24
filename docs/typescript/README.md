---
title: 介绍入门
date: 2020-08-24
---

## 1.typescript介绍

TypeScript 是 JavaScript 的一个超集，支持 ECMAScript 6 标准。

TypeScript 由微软开发的自由和开源的编程语言。

TypeScript 设计目标是开发大型应用，它可以编译成纯 JavaScript，编译出来的 JavaScript 可以运行在任何浏览器上。

## 2.环境安装

```shell
# 1.node.js安装

# 2.typescript安装(全局安装)
npm install typescript -g

# 表示安装成功
E:\work_learn\6.typescript>tsc -v
Version 4.0.2
```

## 3.简单示例

```typescript
// demo1.ts
function test() {
    let s: string = "hello world";
    console.log(s)
}

test();
```

```shell
tsc demo1.ts
# 生成demo1.js
node demo1.js
> hello world
```

```javascript
// demo1.js
function test() {
    var s = "hello world";
    console.log(s);
}
test();
```

- 安装ts-node

```shell
npm install ts-node -g

# 直接执行
ts-node demo1.ts
>hello world

# 用于学习测试环境,会自己编译,然后执行
```


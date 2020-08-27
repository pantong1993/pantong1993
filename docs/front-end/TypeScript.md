---
title: TypeScript
date: 2020-08-26
---

## 1.入门

### 1.1.typescript介绍

TypeScript 是 JavaScript 的一个超集，支持 ECMAScript 6 标准。

TypeScript 由微软开发的自由和开源的编程语言。

TypeScript 设计目标是开发大型应用，它可以编译成纯 JavaScript，编译出来的 JavaScript 可以运行在任何浏览器上。

### 1.2.环境安装

```shell
# 1.node.js安装

# 2.typescript安装(全局安装)
npm install typescript -g

# 表示安装成功
E:\work_learn\6.typescript>tsc -v
Version 4.0.2
```

### 1.3.简单示例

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

## 2.数据类型

### 2.1.静态类型

```typescript
let count: number = 1;
let nameStr: string = 'xiaohong';
let money: null = null;

let school: undefined = undefined;
let isAdult: boolean = false;

function go(): undefined {
    console.log("上学");
    console.log(count);
    console.log(nameStr);
    console.log(money);
    console.log(school);
    console.log(isAdult);
    return null
}

go()
```

- 一旦定义了变量数据类型,在修改变量时,数据类型不一致就会报错;
- undefined和null不会报错,属于同一类型;
- 函数返回null, undefined 返回值设置为void,null, undefined不会报错
- **函数无return,只能设置为 void**

### 2.2.对象类型

```typescript
let student: {
    nameStr: string,
    age: number,
    hobby: string[],
    school?: string,
    [propname: string]: any
} = {
    nameStr: "小明",
    age: 18,
    hobby: ["篮球", "足球"],
    school: "三年一班",
    teacher: ["小白", 11],
    subject: ["语文", "数学"],
}
console.log(student)
```

- 定义对象之前先定义所有属性名的数据类型;
- 固定的属性名必须保证对象有一样的属性名;
- `?:`表示该属性可有可无,没有也不会报错;
- `[propname:string]:any` 表示可以有多个任意属性,属性为字符串, any表示为任意属性类型;

## 3.类型注释/类型推断

### 3.1.类型注释

```typescript
//注释
// 告诉程序 count为number类型
let count: number
count = 12.3

// 推断
// 程序自己能推断为number类型
let age = 18
// 赋值为其他类型就会报错
age = 20
```

### 3.2.类型推断

- 如果 TS 能够自动分析变量类型， 我们就什么也不需要做了
- 如果 TS 无法分析变量类型的话， 我们就需要使用类型注解

```typescript
function sum(a, b) {
    return a + b
}

const total = sum('1',3)
console.log(total)

// 以上如果a,b不设置变量类型,ts会解析为any,想要设置为number,必须手动设置
function sum1(a:number, b:number) {
    return a + b
}

const total1 = sum1(1,3)
console.log(total1)
```

```typescript
// 对象的类型推断
let student = {
    name: "小明",
    age: 18
}
// ts可以分析出name为string, age为nuber
console.log(student)

// 下面重新赋值时必须有name和age属性,且name为string, age为number,否则报错
student = {
    name: "小白",
    age: 20
}
console.log(student)
```

## 4.函数注释

### 4.1.基本写法

```typescript
// 1.写法
function sum(a: number, b: number) {
    return a + b + ''
}

let total = sum(1, 2)
console.log(total)
```

- sum本意是想返回值为number,如果是return,ts会自动推断出为number;
- 当return + '', 返回值就会被推断为字符串
- 我们需要设置返回值的类型;
- 当返回值加 '' 就会报错

```typescript
function sum1(a: number, b: number): number {
    return a + b
}

let total1 = sum(1, 2)
console.log(total)
```

### 4.2.无返回值

```typescript
function sayHello(): void {
    console.log("hello world")
}

sayHello()
```

- 当有return,或return null undefined时void也不会报错

### 4.3.never

```typescript
function errorFun(): never {
    throw new Error("error")
}

function forNever(): never {
    while (true) {
    }
    console.log("111")
}

errorFun()
forNever()
```

- 抛出异常
- 死循环

### 4.4.参数为结构体

```typescript
// 4.函数参数为结构时
function add({one, two}:{one:number, two:number}):number {
  return one + two
}

let total2 = add({one:11, two:22})
console.log(total2)

// 注意只有一个参数的写法,
function getNum({one}:{one:number}):number {
    return one
}

let n = getNum({one:345})
console.log(n)
```

## 5.数组类型

### 5.1.基本写法

```typescript
// 类型注释
let nums: number[] = [1, 2, 3]
// 类型推断
let nums1 = [1, 2, 34]
```

### 5.2.多种数据类型

```typescript
// 多种数据类型
let arr: (number | string | null)[] = [1, 2, 3, "234", null]
```

### 5.3.对象数组

```typescript
let stuArr: { name: string, age: number }[] = [
    {name: "小白", age: 18},
    {name: "小红", age: 20},
]
```

### 5.4.类型别名

```typescript
// 以上根据类型别名简写
type student = { name: string, age: number }
let stuArr1: student[] = [
    {name: "小明", age: 21},
    {name: "小黑", age: 22},
]
```

### 5.5.类定义数据

```typescript
// 用类定义数据类型
class Stu {
    name: string;
    age: number
}

let stuArr2: Stu[] = [
    {name: "小黄", age: 23},
    {name: "小绿", age: 24},
]
```

### 5.6.元祖约束

- 当元祖有顺序[name,age,teacher]=> [string， number, string],对元素有要求时


```typescript
// 固定元祖类型,位置,顺序
let student1: [string, number, string] = ["小明", 18, "白老师"]

let students: [string, number, string][] = [
    ["小明", 18, "白老师"],
    ["小黑", 18, "白老师"]
]
```

## 6.接口

### 6.1.简单示例

- 有2个函数用到学生类型

```typescript
// 过滤学生,大于18岁才能入学
let filterStu = (name: string, age: number) => {
    age > 18 && console.log(name + "允许入学")
    age <= 18 && console.log(name + "不允许入学")
}
afterStu("小明", 23)

// 获取学生信息
let getStu = (name: string, age: number) => {
    console.log("学生姓名为:" + name, "学生年龄为:" + age)
}
getStu("小明", 23)
```

- 以上对学生属性的判断有重复代码 `name: string, age: number`

```typescript
// 可以使用类型别名或接口
type Stu = { 
    name: string,
    age: number
}

// 还可以使用接口
interface StuInterface {
    name: string,
    age: number
}

// 使用
let getStu2 = (stu: StuInterface) => {
    console.log("学生姓名为:" + stu.name, "学生年龄为:" + stu.age)
}
const s1: StuInterface = {name: "小黑", age: 25}
getStu2(s1)
```

### 6.2.类型别名和接口的区别

- 接口必须代表对象,

- 类型别名可以直接给出类型

  ```typescript
  type myString = string
  let ss: myString = "123"
  ```

### 6.3.接口为可选和任意类型

- 可选 `?:`，表示属性可有可无
- 任意类型: `[propname: string]: any`，属性的名字是字符串类型，属性的值可以是任何类型

```typescript
interface StuInterface1 {
    name: string,
    age: number,
    // 可选,teacher属性可有可无,不会报错
    teacher?: string,

    // 接口可以设置方法
    say(): string

    // 属性的名字是字符串类型，属性的值可以是任何类型。
    [propname: string]: any
}

let s2: StuInterface1 = {
    name: "小白",
    age: 25,
    teacher: "黑老师",
    say(): string {
        return "我是" + this.name + "我的年龄是" + this.age
    }
}

console.log(s2)
console.log(s2.say())
```

### 6.4.接口和类的约束

```typescript
class myStu1 implements StuInterface1 {
    name = "大学生";
    age = 20;

    say() {
        return "我是大学生"
    }
}

console.log(new myStu1)
// myStu1必须实现StuInterface1的属性和方法,否则报错
```

### 6.5.接口的继承

```typescript
interface myStuInterface extends StuInterface {
    eat(): string
}

let myStu2: myStuInterface = {
    name: "小小",
    age: 25,
    eat(): string {
        return this.name + "正在吃东西"
    }
}

console.log(myStu2)
```

- 必须实现`StuInterface`的属性和方法;
- 必须实现新增的属性和方法;
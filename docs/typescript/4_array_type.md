---
title: 数组类型
date: 2020-08-24
---

## 1.基本写法

```typescript
// 类型注释
let nums: number[] = [1, 2, 3]
// 类型推断
let nums1 = [1, 2, 34]
```

## 2.多种数据类型

```typescript
// 多种数据类型
let arr: (number | string | null)[] = [1, 2, 3, "234", null]
```

## 3.对象数组

```typescript
let stuArr: { name: string, age: number }[] = [
    {name: "小白", age: 18},
    {name: "小红", age: 20},
]
```

## 4.类型别名

```typescript
// 以上根据类型别名简写
type student = { name: string, age: number }
let stuArr1: student[] = [
    {name: "小明", age: 21},
    {name: "小黑", age: 22},
]
```

## 5.类定义数据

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

## 6.元祖约束

- 当元祖有顺序[name,age,teacher]=> [string， number, string],对元素有要求时


```typescript
// 固定元祖类型,位置,顺序
let student1: [string, number, string] = ["小明", 18, "白老师"]

let students: [string, number, string][] = [
    ["小明", 18, "白老师"],
    ["小黑", 18, "白老师"]
]
```


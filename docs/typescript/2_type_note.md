---
title: 类型注释-推断
date: 2020-08-24
---

## 1.类型注释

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

## 2.类型推断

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


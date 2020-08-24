---
title: 函数类型
date: 2020-08-24
---

## 1.基本写法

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

## 2.无返回值

```typescript
function sayHello(): void {
    console.log("hello world")
}

sayHello()
```

- 当有return,或return null undefined时void也不会报错

## 3.never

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

## 4.参数为结构体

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
---
title: 数据类型
date: 2020-08-24
---

## 1.静态类型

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

## 2.对象类型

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


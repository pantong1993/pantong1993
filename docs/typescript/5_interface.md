---
title: 接口类型
date: 2020-08-24
---

## 1.简单示例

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

## 2.类型别名和接口的区别

- 接口必须代表对象,

- 类型别名可以直接给出类型

  ```typescript
  type myString = string
  let ss: myString = "123"
  ```

## 3.接口为可选和任意类型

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

## 4.接口和类的约束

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

## 5.接口的继承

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
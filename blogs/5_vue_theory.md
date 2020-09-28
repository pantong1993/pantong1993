---
title: vue原理梳理
date: 2020-08-18
tags:
 - vue
categories: 
 - 前端
---

## 1.mvvm

- 通过ES6 defineProperty拦截get,set数据;
- 当设置obj数据时,调用set方法设置div的数据;
- 监听input输入事件,同步修改div数据;

```html
<div id="mvvm">
    <label>
        <input type="text" id="test">
    </label>
    <div id="test1"></div>
</div>
<script>
    var obj = {};
    Object.defineProperty(obj, "hello", {
        get() {
            console.log("get被调用")
        },
        set(v) {
            console.log("set被调用");
            // 拦截hello设置的值,给test1设置
            console.log(v)
            document.querySelector("#test1").innerHTML = v
        }
    })
    obj.hello;  // get被调用
    obj.hello = "hello world"  // set被调用
    document.querySelector("#test").addEventListener("input",(e)=>{
        obj.hello = e.target.value
    })
</script>
```

## 2.自定义vue
```html
<div id="app">
    <input type="text" id="test" v-model="test">
    <div>{{d}}</div><div>{{test}}</div>
</div>
<script>
    // vue虚拟容器节点
    function nodeContainer(node, vm, flag) {
        // flag就是节点容器
        // 初始化没有的时候,创建虚拟节点容器
        var flag = flag || document.createDocumentFragment();
        var child;
        // 如果node到底了,则firstChild为未定义,则跳出while循环
        while (child = node.firstChild) {
            compile(child, vm);
            flag.appendChild(child);
            // 相当于递归遍历所有节点
            if (child.firstChild) {
                nodeContainer(child, vm, flag)
            }
        }
        return flag
    }

    function compile(node, vm) {  // 编译
        var reg = /\{\{(.*)\}\}/g  // 匹配 {{}} 2个大括号
        // 1:代表元素; 2:代表属性; 3:代表元素或属性中的文本内容
        if (node.nodeType === 1) {
            var attr = node.attributes  // 节点属性
            console.log(attr)
            for (var i = 0; i < attr.length; i++) {

                if (attr[i].nodeName == "v-model") {
                    var name = attr[i].nodeValue;
                    node.value = vm.data[name]
                }
            }
        }
        if (node.nodeType === 3) {
            if (reg.test(node.nodeValue)) {  // 匹配 {{}}
                var name = RegExp.$1;   // 获取匹配的字符串 {{name}} 就是name
                name = name.trim()
                node.nodeValue = vm.data[name]
            }
        }
    }

    function Vue(options) {
        this.data = options.data;  // 数据
        var id = options.el;  // dom id
        // 创建vue dom对象
        var dom = nodeContainer(document.getElementById(id), this);
        // 在页面中的 dom对象新增 vue dom对象
        document.getElementById(id).appendChild(dom)
    }

    // 使用
    var vue = new Vue({
        el: "app",
        data: {
            test: 'HelloWorld',
            d: '12322'
        }
    })
</script>
```
## 3.响应式vue

```html
<div id="app">
    <input type="text" id="test" v-model="test">
    <div>{{d}}</div><div>{{test}}</div>
</div>
<script>
    // vue虚拟容器节点
    function nodeContainer(node, vm, flag) {
        // flag就是节点容器
        // 初始化没有的时候,创建虚拟节点容器
        var flag = flag || document.createDocumentFragment();
        var child;
        // 如果node到底了,则firstChild为未定义,则跳出while循环
        while (child = node.firstChild) {
            compile(child, vm);
            flag.appendChild(child);
            // 相当于递归遍历所有节点
            if (child.firstChild) {
                nodeContainer(child, vm, flag)
            }
        }
        return flag
    }

    function compile(node, vm) {  // 编译
        var reg = /\{\{(.*)\}\}/g  // 匹配 {{}} 2个大括号
        // 1:代表元素; 2:代表属性; 3:代表元素或属性中的文本内容
        if (node.nodeType === 1) {
            var attr = node.attributes  // 节点属性
            console.log(attr)
            for (var i = 0; i < attr.length; i++) {

                if (attr[i].nodeName == "v-model") {
                    var name = attr[i].nodeValue;

                    // ---------- 监听input的数据,并改变实例vue data的值
                    node.addEventListener("input",(e)=>{
                        console.log(vm[name]);
                        vm[name] = e.target.value
                        vm.data[name] = e.target.value
                    })
                    node.value = vm[name]

                }
            }
        }
        if (node.nodeType === 3) {
            if (reg.test(node.nodeValue)) {  // 匹配 {{}}
                var name = RegExp.$1;   // 获取匹配的字符串 {{name}} 就是name
                name = name.trim()
                node.nodeValue = vm.data[name]
            }
        }
    }

    function Vue(options) {
        this.data = options.data;  // 数据
        var id = options.el;  // dom id
        // 创建vue dom对象

        // ------------
        observe(this.data, this)
        // ------------
        var dom = nodeContainer(document.getElementById(id), this);
        // 在页面中的 dom对象新增 vue dom对象
        document.getElementById(id).appendChild(dom)
    }

    // 定义vue中data的响应式属性
    function defineReactive(obj, key, value) {
        Object.defineProperty(obj,key,{
            get() {
                console.log("vue get触发");
                return value
            },
            set(v) {
                console.log("vue set触发");
                if (v === value){
                    return  // 值不变化不触发
                }
                value = v  // 改变值
            }
        })
    }

    // 循环调用响应式
    function observe(obj, vm) {
        Object.keys(obj).forEach((key)=>{
            defineReactive(vm, key, obj[key])
        })
    }

    // 使用
    var vue = new Vue({
        el: "app",
        data: {
            test: 'HelloWorld',
            d: '12322'
        }
    })
</script>
```

## 4.发布订阅

```html
<div id="app">
    <input type="text" id="test" v-model="test">
    <div>{{d}}</div>
    <div>{{test}}</div>
</div>
<script>
    // vue虚拟容器节点
    function nodeContainer(node, vm, flag) {
        // flag就是节点容器
        // 初始化没有的时候,创建虚拟节点容器
        var flag = flag || document.createDocumentFragment();
        var child;
        // 如果node到底了,则firstChild为未定义,则跳出while循环
        while (child = node.firstChild) {
            compile(child, vm);
            flag.appendChild(child);
            // 相当于递归遍历所有节点
            if (child.firstChild) {
                nodeContainer(child, vm, flag)
            }
        }
        return flag
    }

    function compile(node, vm) {  // 编译
        var reg = /\{\{(.*)\}\}/g  // 匹配 {{}} 2个大括号
        // 1:代表元素; 2:代表属性; 3:代表元素或属性中的文本内容
        if (node.nodeType === 1) {
            var attr = node.attributes  // 节点属性
            console.log(attr)
            for (var i = 0; i < attr.length; i++) {

                if (attr[i].nodeName == "v-model") {
                    var name = attr[i].nodeValue;

                    // ---------- 监听input的数据,并改变实例vue data的值
                    node.addEventListener("input", (e) => {
                        console.log(vm[name]);
                        vm[name] = e.target.value
                        vm.data[name] = e.target.value
                    })
                    node.value = vm[name]

                }
            }
        }
        if (node.nodeType === 3) {
            if (reg.test(node.nodeValue)) {  // 匹配 {{}}
                var name = RegExp.$1;   // 获取匹配的字符串 {{name}} 就是name
                name = name.trim()
                node.nodeValue = vm.data[name]
            }
        }
    }

    function Vue(options) {
        this.data = options.data;  // 数据
        var id = options.el;  // dom id
        // 创建vue dom对象

        // ------------
        observe(this.data, this)
        // ------------
        var dom = nodeContainer(document.getElementById(id), this);
        // 在页面中的 dom对象新增 vue dom对象
        document.getElementById(id).appendChild(dom)
    }

    // 定义vue中data的响应式属性
    function defineReactive(obj, key, value) {
        Object.defineProperty(obj, key, {
            get() {
                console.log("vue get触发");
                return value
            },
            set(v) {
                console.log("vue set触发");
                if (v === value) {
                    return  // 值不变化不触发
                }
                value = v  // 改变值
            }
        })
    }

    // 循环调用响应式
    function observe(obj, vm) {
        Object.keys(obj).forEach((key) => {
            defineReactive(vm, key, obj[key])
        })
    }

    // 订阅者
    var sub1 = {
        update: () => {
            console.log(1)
        }
    }

    var sub2 = {
        update: () => {
            console.log(2)
        }
    }
    var sub3 = {
        update: () => {
            console.log(3)
        }
    }

    // 发布者
    function Dep() {
        this.subs = [sub1, sub2, sub3]
    }

    Dep.prototype.notify = function () {  // 声明发布消息方法
        this.subs.forEach((sub) => {
            sub.update()  //  触发订阅者函数
        })
    }

    var dep = new Dep()
    dep.notify()

    // 使用
    var vue = new Vue({
        el: "app",
        data: {
            test: 'HelloWorld',
            d: '12322'
        }
    })
</script>
```

## 5.观察者模式

```html
<div id="app">
    <input type="text" id="test" v-model="test">
    <div>{{d}}</div>
    <div>{{test}}</div>
</div>
<script>
    // vue虚拟容器节点
    function nodeContainer(node, vm, flag) {
        // flag就是节点容器
        // 初始化没有的时候,创建虚拟节点容器
        var flag = flag || document.createDocumentFragment();
        var child;
        // 如果node到底了,则firstChild为未定义,则跳出while循环
        while (child = node.firstChild) {
            compile(child, vm);
            flag.appendChild(child);
            // 相当于递归遍历所有节点
            if (child.firstChild) {
                nodeContainer(child, vm, flag)
            }
        }
        return flag
    }

    function compile(node, vm) {  // 编译
        var reg = /\{\{(.*)\}\}/g  // 匹配 {{}} 2个大括号
        // 1:代表元素; 2:代表属性; 3:代表元素或属性中的文本内容
        if (node.nodeType === 1) {

            var attr = node.attributes  // 节点属性
            console.log(attr)
            for (var i = 0; i < attr.length; i++) {

                if (attr[i].nodeName == "v-model") {
                    var name = attr[i].nodeValue;
                    new Watcher(vm, node, name)
                    // ---------- 监听input的数据,并改变实例vue data的值
                    node.addEventListener("input", (e) => {
                        console.log(vm[name]);
                        vm[name] = e.target.value
                        vm.data[name] = e.target.value
                    })
                    node.value = vm[name]

                }
            }
        }
        if (node.nodeType === 3) {
            if (reg.test(node.nodeValue)) {  // 匹配 {{}}
                var name = RegExp.$1;   // 获取匹配的字符串 {{name}} 就是name
                name = name.trim()
                // node.nodeValue = vm.data[name]
                new Watcher(vm, node, name)
            }
        }
    }

    function Vue(options) {
        this.data = options.data;  // 数据
        var id = options.el;  // dom id
        // 创建vue dom对象

        // ------------
        observe(this.data, this)
        // ------------
        var dom = nodeContainer(document.getElementById(id), this);
        // 在页面中的 dom对象新增 vue dom对象
        document.getElementById(id).appendChild(dom)
    }

    // 定义vue中data的响应式属性
    function defineReactive(obj, key, value) {
        var dep = new Dep()  // 每一个vm的data属性都声明一个新的订阅者
        Object.defineProperty(obj, key, {
            get() {
                console.log(Dep.global)
                // 第一次new Watcher时往dep添加对象,后面就不用添加
                if (Dep.global) {
                    dep.add(Dep.global)
                }
                return value
            },
            set(v) {
                console.log("vue set触发");
                if (v === value) {
                    return  // 值不变化不触发
                }
                value = v  // 改变值
                dep.notify()  // 触发update方法
            }
        })
    }

    // 循环调用响应式
    function observe(obj, vm) {
        Object.keys(obj).forEach((key) => {
            defineReactive(vm, key, obj[key])
        })
    }

    // 定义发布者
    function Dep() {
        this.subs = [];
    }

    Dep.prototype = {
        add: function (sub) {
            this.subs.push(sub)  // 增加订阅者
        },
        notify: function () {
            this.subs.forEach((sub) => {
                console.log(sub)
                sub.update()  // 发布者更新操作
            })
        }
    }

    // 定义订阅者(发布者)
    function Watcher(vm, node, name) {
        Dep.global = this  // 把自己赋值给Dep全局变量
        this.name = name
        this.node = node
        this.vm = vm
        this.update();
        Dep.global = null  // 清空Dep全局变量
    }

    Watcher.prototype.update = function () {  // 定义update方法
        this.get()  // 获取值,后面定义
        switch (this.node.nodeType) {
            case 1:
                this.node.value = this.value
                break;
            case 3:
                this.node.nodeValue = this.value
                break
            default:
                break;
        }
    }
    Watcher.prototype.get = function () {
        this.value = this.vm[this.name]
    }

    // 使用
    var vue = new Vue({
        el: "app",
        data: {
            test: 'HelloWorld',
            d: '12322'
        }
    })
</script>
```


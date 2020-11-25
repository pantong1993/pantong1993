---
title: React-router
date: 2020-11-25
---

## 1.安装

```shell
npm install --save react-router-dom
```

- Router：所有路由组件的根组件（底层组件），包裹路由规则的最外层容器。
  属性：basename->设置跟此路由根路径，router可以在1个组件中写多个。
- Route:路由规则匹配组件，显示当前规则对应的组件
- Link:路由跳转的组件

## 2.简单使用

```jsx
import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';

import {BrowserRouter as Router, Route, Link, Switch, Redirect } from "react-router-dom"

function Home() {
    return (
        <div>我是首页</div>
    )
}

function About(props) {
    console.log(props)
    return (
        // <div>关于页面</div>
        <Redirect to="/users/redirect"/>
    )
}

function Users(props) {
    console.log(props)
    return (
        <div>个人中心: name: {props.match.params.name}</div>
    )
}

function App() {
    // Link to属性可以为一个对象
    const pathObj = {
        pathname: "/about",  // 跳转的路径
        search: "?name=123",  // url参数
        hash: "#qwe",  // hash锚点
        state: {msg: 'hello'}  // 传入组件的数据
    }
    return (
        <Router basename="/admin">
            <div>
                <li><Link to="/">Home</Link></li>
                <li><Link to={pathObj}>About</Link></li>
                <li><Link to="/users/xiaoming">Users</Link></li>
                <li><Link to="/users/小白">Users</Link></li>
            </div>
            <Switch>
                <Route path="/about" component={About}/>
                <Route path="/users/:name" component={Users}/>
                <Route path="/users/:name" component={Users}/>
                <Route path="/" exact component={Home}/>
            </Switch>

        </Router>
    )
}

ReactDOM.render(
    <App/>,
    document.getElementById('root')
);
```

**说明:**

- `exact`标识精确匹配；
- `Link`可以传一个对象,对象可以传递各种数据, 可以通过组件`props.location`获取;
- `search`参数(url拼接的参数)可以直接拼接或通过 `Link` `to`对象传递;
- `url`匹配参数, 通过 `/:id`匹配, 组件通过 `props.match.params`获取;
- `Switch`标识匹配到之后就不会继续往下匹配, 上面的例子,不用 `Switch`页面则有2个个人中心页面,使用之后就只有1个
- 重定向 `Redirect`在组件`render`函数中使用即可; 或在构造函数中使用` this.props.history.push("/home/"); `
- `<Router basename="/admin">` 里面的 `Link`都会加上 `/admin`

## 3.嵌套路由

- 在`Route`匹配到的组件中继续使用 `Router`进行下一级匹配;
- 子组件`Router`可以指定 `basename="/admin"`二级路由全部会加上 `/admin`，也可以手动在所有匹配路径前加 `/admin`；
---
title: React入门
date: 2020-11-25
---

## 1.介绍

React 是一个用于构建用户界面的 JAVASCRIPT 库。

React 主要用于构建UI，很多人认为 React 是 MVC 中的 V（视图）。

React 起源于 Facebook 的内部项目，用来架设 Instagram 的网站，并于 2013 年 5 月开源。

React 拥有较高的性能，代码逻辑非常简单，越来越多的人已开始关注和使用它。

特点:

- **1.声明式设计** −React采用声明范式，可以轻松描述应用。
- **2.高效** −React通过对DOM的模拟，最大限度地减少与DOM的交互。
- **3.灵活** −React可以与已知的库或框架很好地配合。
- **4.JSX** − JSX 是 JavaScript 语法的扩展。React 开发不一定使用 JSX ，但我们建议使用它。
- **5.组件** − 通过 React 构建组件，使得代码更加容易得到复用，能够很好的应用在大项目的开发中。
- **6.单向响应的数据流** − React 实现了单向响应的数据流，从而减少了重复代码，这也是它为什么比传统数据绑定更简单。

## 2.hello world

### 2.1.通过script导入

```html
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Hello React!</title>
<script src="https://cdn.staticfile.org/react/16.4.0/umd/react.development.js"></script>
<script src="https://cdn.staticfile.org/react-dom/16.4.0/umd/react-dom.development.js"></script>
<script src="https://cdn.staticfile.org/babel-standalone/6.26.0/babel.min.js"></script>
</head>
<body>
 
<div id="example"></div>
<script type="text/babel">
ReactDOM.render(
    <h1>Hello, world!</h1>,
    document.getElementById('example')
);
</script>
 
</body>
</html>
```

**注意: jsx依赖与babel,注意需要导入babel.js，script标签注意type类型**

### 2.2.通过create-react-app

**安装**

```shell
# create-react-app 是来自于 Facebook，通过该命令我们无需配置就能快速构建 React 开发环境。
# create-react-app 自动创建的项目是基于 Webpack + ES6 。

# 安装
npm install create-react-app -g
create-react-app my-app
# 或 npx create-react-app my-app

cd my-app
npm run start
# 启动程序
```

**修改**

```js
// src/index.js为项目主文件入口
// 修改

ReactDOM.render(
  <h1>hello world</h1>,
  document.getElementById('root')
);
// 刷新页面即可看见hello world
```

## 3.JSX

### 3.1.基本使用

**介绍**

```jsx
ReactDOM.render(
  <h1>hello world</h1>,
  document.getElementById('root')
);
```

- 只能有一个根节点;
- 子元素可以嵌套, 标签无内容是可以用 `/>`来闭合标签;
- 可以嵌套表达式;
- 可以多层嵌套;
- 相当于一个对象

**表达式**

```jsx
let name = "小白"
let age = 19
let school = '清华'
ReactDOM.render(
    <h1>
        hello,{name}
        <h2>{name} is {age > 18 ? "成人" : "未成年"}</h2>
        <h2>学校是:{((school) => {
            if (school === "清华") {
                return "超级名校"
            } else {
                return "普通大学"
            }
        })(school)}</h2>
    </h1>,
    document.getElementById('root')
);
```

- 用 `{}`包裹;
- 可以是变量;
- 可以为三元表达式;
- 可以是函数;

**jsx表示对象**

```jsx
const element = (
  <h1 className="greeting">
    Hello, world!
  </h1>
);

// 等价于
const element = React.createElement(
  'h1',
  {className: 'greeting'},
  'Hello, world!'
);
```

**注释**

```jsx
// 在jsx中的注释
ReactDOM.render(
    // <div className='content redbg'>hello world</div>,
    <div className={classStr + 'redbg'}>
        {/*这里是注释*/}
        hello world
    </div>,
    document.getElementById('root')
);
```

- `{/* 这里是注释 */}`

### 3.2.样式

**导入**

```javascript
import './index.css';
// 即可导入index.css中的所有样式
```

**使用**

```jsx
let classStr = "content "

ReactDOM.render(
    // <div className='content redbg'>hello world</div>,
    <div className={classStr + 'redbg'}>hello world</div>,
    document.getElementById('root')
);
```

**注意:**

- 因`class`是关键字, 需要使用`className`，虽然使用`class`也可以正常显示(有警告);
- 注意类名字符串拼接的问题, 字符串拼接需要有空格;

## 4.元素渲染

```jsx
function tick() {
    ReactDOM.render(
        <div>
            <h1>hello world</h1>
            <h1>time: {new Date().toLocaleTimeString()}</h1>
        </div>,
        document.getElementById('root')
    );
}

setInterval(tick,1000)
```

- 设值一个定时器,每秒钟渲染一次元素;
- 打开控制台观察,实际每次渲染并不是整个组件进行了渲染;
- React DOM 会将元素和它的子元素与它们之前的状态进行比较，并只会进行必要的更新来使 DOM 达到预期的状态。

## 5.组件

### 5.1.组件示例

```jsx
// 函数式组件
function Hello(props) {
    return (
        <h1>hello world, {props.name}</h1>
    )
}

// class组件
class NiHao extends React.Component {
    render() {
        return (
            <h1>hello,{this.props.name},你好!!!</h1>
        )
    }
}

ReactDOM.render(
    <div>
        <Hello name="小白"/>
        <hr/>
        <NiHao name="小黑"/>
    </div>,
    document.getElementById('root')
);
```

- 函数式组件可以叫静态组件, 直接返回`jsx`对象;
- class组件需要有`render`方法, 返回 `jsx`对象;
- 组件名首字母必须大写;这样`react`才会当成组件渲染;
- 组件可以组合,嵌套;
- 返回的`jsx`为了可读性建议用 `()`包裹;

### 5.2.props

**示例:**

```jsx
class Hello extends React.Component {
    render() {
        return (
            <div>
                <div>name: {this.props.name}</div>
                <div>age: {this.props.age}</div>
                <div>name1:{this.props.info.name}</div>
                <div>age1:{this.props.info.age}</div>
            </div>
        )
    }
}

let info ={
    name:'小白',
    age: 20
}
ReactDOM.render(
  <Hello data='小明' age={18} info={info}/>,
  document.getElementById('root')
);
```

- `props`可以传字符串,对象，甚至是函数(后续子组件调用函数改变父组件内容)
- 一次可以传多个参数;
- JSX值应为表达式或带引号的JSX文本; 因此直接传整数会报错，可以用`{}`包裹;

**注意**

**所有 React 组件都必须像纯函数一样保护它们的 props 不被更改。**

### 5.3.state

**示例**

```jsx
// 实现一个时钟的例子
class Clock extends React.Component {
    constructor(props) {
        super(props);
        this.state = {date: new Date()}
    }

    componentDidMount() {
        // 组件挂载的时候执行
        this.timeID = setInterval(() => {
            this.setState({date: new Date()})
        }, 1000)
    }
    
    componentWillUnmount() {
        // 组件被销毁之前
        clearInterval(this.timeID)
    }

    render() {
        return (
            <div>
                time: {this.state.date.toLocaleTimeString()}
            </div>
        );
    }
}

ReactDOM.render(
    <Clock/>,
    document.getElementById('root')
);

```

**注意:**

- State 与 props 类似，但是 state 是私有的，并且完全受控于当前组件。

- 组件初始化时初始化 `State`;

- Class 组件应该始终使用 `props` 参数来调用父类的构造函数。固定写法:

  ```javascript
  constructor(props) {
      super(props);
      this.state = {date: new Date()}
  }
  ```
  
- 不要直接修改`State`,直接修改`State`并不会重新渲染,只有使用 `setState`修改值才会重新渲染(相当于是响应式的);
  
- 构造函数是唯一可以给 `this.state` 赋值的地方;
  
- `State`的更新是异步的;
  
- `State`的数据是向下的, 父子组件传值后面会介绍;

**`State`异步更新示例**

```jsx
// State异步更新示例一
class Hello extends React.Component {
    constructor(props) {
        super(props);
        this.state = {num: 10}
    }

    componentDidMount() {
        console.log("before", this.state.num)
        this.setState({num: 100}, () => {
            console.log("回调的after", this.state.num)
        })
        console.log("外部的after", this.state.num)
    }

    render() {
        return (
            <div>{this.state.num}</div>
        )
    }
}

// State异步更新示例二: 计数器
class Counter extends React.Component {
    constructor(props) {
        super(props);
        this.state = {total: 100}
    }

    componentDidMount() {
        this.setState({total: 200})
        // wrong
        // this.setState({total: this.state.total + this.props.count})
        
        // correct
        this.setState((state, props) => ({
            total: state.total + props.count
        }))
    }

    render() {
        return (
            <div>
                {this.state.total}
            </div>
        )
    }
}

ReactDOM.render(
    <div>
        <Hello/>
        <Counter count={111}/>
    </div>,
    document.getElementById('root')
);


```

```javascript
// 结果分析
// 示例一:
// 控制台打印:
before 10
index.js:16 外部的after 10
index.js:14 回调的after 100

//示例二:
使用错误写法页面是 211;
正确写法页面是 311;
```

- `State`调用是异步,在回调函数中使用的才是最新数据;
- 因为 `this.props` 和 `this.state` 可能会异步更新，所以你不要依赖他们的值来更新下一个状态。示例二中 `this.state`使用的是旧数据；
- 当`setState`需要使用 `state`和`props`数据时,需要将对象传进去,使用对象就是最新的数据;

### 5.4.生命周期

**挂载调用顺序:**

- constructor()
- static getDerivedStateFromProps()
- render()
- componentDidMount()

**更新调用顺序():**

- static getDerivedStateFromProps()
- shouldComponentUpdate()
- render()
- getSnapshotBeforeUpdate()
- componentDidUpdate()

**卸载**

- componentWillUnmount()

### 5.5.事件

```jsx
// 通过点击2个不同按钮显示不同内容
class Content extends React.Component {
    constructor(props) {
        super(props);
        this.state = {classStr1: "content active", classStr2: "content"}
    }

    changeStr(id) {
        if (id === 1) {
            this.setState({classStr1: "content active", classStr2: "content"})
        } else {
            this.setState({classStr1: "content", classStr2: "content active"})
        }
    }


    render() {
        return (
            <div>
                <div>
                    <button onClick={() => this.changeStr(1)}>显示内容1</button>
                    <button onClick={() => this.changeStr(2)}>显示内容2</button>
                </div>
                <div>
                    <div className={this.state.classStr1}>内容1</div>
                    <div className={this.state.classStr2}>内容2</div>
                </div>

            </div>
        )
    }
}

class Toggle extends React.Component {
  constructor(props) {
    super(props);
    this.state = {isToggleOn: true};

    // 为了在回调中使用 `this`，这个绑定是必不可少的
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    this.setState(state => ({
      isToggleOn: !state.isToggleOn
    }));
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        {this.state.isToggleOn ? 'ON' : 'OFF'}
      </button>
    );
  }
}

ReactDOM.render(
    <div>
        <Content/>
        <Toggle/>
    </div>,
    document.getElementById('root')
);
```

- React 事件的命名采用小驼峰式（camelCase），而不是纯小写。

- 在 React 中另一个不同点是你不能通过返回 `false` 的方式阻止默认行为。你必须显式的使用 `preventDefault` 

  ```jsx
  function ActionLink() {
    function handleClick(e) {
      e.preventDefault();
      console.log('The link was clicked.');
    }
  
    return (
      <a href="#" onClick={handleClick}>
        Click me
      </a>
    );
  }
  ```

- `this`绑定问题:

  - 在构造函数中绑定 `this`, `this.handleClick = this.handleClick.bind(this);`
  - 函数使用箭头函数 `handleClick = ()=>{...}`
  - 在`onClink`使用箭头函数 `onClick={() => this.handleClick()}`
    - 问题: 在每次渲染 `button`时均会创建不同的回调函数,如果该回调函数作为 prop 传入子组件时，这些组件可能会进行额外的重新渲染。

- 函数传参:

  ```jsx
  <button onClick={(e) => this.deleteRow(id, e)}>Delete Row</button>
  <button onClick={this.deleteRow.bind(this, id)}>Delete Row</button>
  ```

### 5.6.父子组件传值

**示例:**

```jsx
class ChildComp extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            parentMsg: null
        }
    }

    render() {
        return (
            <div>
                <div className='content active'>
                    我是子组件,父组件信息:{this.props.parentMsg}
                </div>
                <button onClick={() => this.props.showMsg('我是子组件信息')}>给父组件传值</button>
            </div>
        )
    }
}

class ParentComp extends React.Component {
    constructor(props) {
        super(props);
        this.state = {msg: null}
        this.showMsg = this.showMsg.bind(this)
    }

    showMsg(msg) {
        this.setState({msg: msg})
    }

    render() {
        return (
            <div>
                <div>我是父组件,子组件信息:{this.state.msg}</div>
                <ChildComp parentMsg='我是父组件的信息' showMsg={this.showMsg}/>
            </div>
        )
    }
}

ReactDOM.render(
    <ParentComp/>,
    document.getElementById('root')
);
```

- 因为`props`是单向流,父组件向子组件传值直接通过 `props`传值即可;
- 子组件可以通过调用父组件的函数,通过参数的形式向父组件传值, 其中函数通过 `props`从父组件传递到子组件;

## 6.渲染

### 6.1.条件渲染

```jsx
// 条件渲染
function HasLogin() {
    return (
        <h1>欢迎光临</h1>
    )
}

function UnLogin() {
    return (
        <h1>未登陆,请先登陆</h1>
    )
}

class Hello extends React.Component {
    // 通过条件判断返回对应的组件
    render() {
        if (this.props.isLogin) {
            return (
                <HasLogin/>
            )
        } else {
            return (
                <UnLogin/>
            )
        }
    }
}

class Hello1 extends React.Component {
    // 通过运算法或三目运算符都可实现
    render() {
        return (
            this.props.isLogin?<HasLogin/>:<UnLogin/>
        )
    }
}


ReactDOM.render(
    <div>
        <Hello isLogin={false}/>
        <Hello isLogin={true}/>
        <Hello1 isLogin={true}/>
    </div>,
    document.getElementById('root')
);
```

- 通过`if`判断返回对应的`jsx`对象;
- 通过运算符(`&&`)进行条件判断;
- 通过三目运算符进行条件判断;

### 6.2.列表渲染

```json
// 列表渲染
class News extends React.Component {
    render() {
        return (
            <div>
                <h2>{this.props.news.title}</h2>
                <p>{this.props.news.content}</p>
            </div>
        )
    }
}

class Page extends React.Component {

    render() {
        let newsData = [{title: "大新闻", "content": "我是大新闻"}, {title: "小新闻", "content": "我是小新闻"}]
        let ele = newsData.map((item,index) => {
            return <News news={item} key={index}/>
        })
        return ele
    }
}


ReactDOM.render(
    <Page/>,
    document.getElementById('root')
);
```

- 可以通过 `for`循环或`forEach`等手动创建 `jsx`对象;
- 可以通过 `map`循环创建`jsx`对象;
- 注意每个循环组件需要有唯一`key`，

## 7.表单

- 表单主要是需要双向绑定,而设值表单数据只能通过 `setState`,以`input`为例需要绑定`onChange`事件

```jsx
class FormDemo extends React.Component {
    constructor(props) {
        super(props);
        this.state = {msg:''}
    }

    setMsg(e){
        console.log(e)
        this.setState({msg:e.target.value})
    }

    render() {
        return (
            <div>
                <input type="text" value={this.state.msg} onChange={(e)=>{this.setMsg(e)}}/>
                <div>{this.state.msg}</div>
            </div>

        )
    }
}

ReactDOM.render(
  <FormDemo/>,
  document.getElementById('root')
);
```

- 注意`this`的绑定问题;
- `onChange`默认传入事件对象;通过事件对象的 `e.target.value`获取输入值,通过 `setState`实现双向绑定;

## 8.插槽

```jsx
// 插槽
class ChildCom extends React.Component {
    render() {
        return (
            <div>{this.props.content}</div>
        )
    }
}

class RootCom extends React.Component {
    render() {
        console.log(this.props.children)
        let header,main,footer
        this.props.children.forEach((item, index) => {
            if (item.props.name === "header") {
                header = item
            }else if (item.props.name === "main") {
                main = item
            } else {
                footer = item
            }
        })
        return (
            <div>
                <div className="header">
                    {header}
                </div>
                <div className="main">
                    {main}
                </div>
                <div className="footer">
                    {footer}
                </div>
            </div>
        )
    }
}

ReactDOM.render(
  <RootCom>
      <ChildCom name="header" content="我是头部内容"/>
      <ChildCom name="main" content="我是主要内容"/>
      <ChildCom name="footer" content="我是尾部内容"/>
  </RootCom>,
  document.getElementById('root')
);
```

- 组件插槽的内容在 `this.props.children`里，以数组的形式展示;
- 可以通过组件 `props`传值进行具体判断处理,相当于`具名插槽`;

## 9.状态提升

- 当子组件公用数据时,可以将数据提升到最近的父组件,通过父组件数据的变化同步修改子组件

**示例:**

```jsx
// 状态提升

class Celsius extends React.Component {
    render() {
        return (
            <div>
                <h2>摄氏度</h2>
                <input type="text" value={this.props.celsiusValue} onChange={(e) => {
                    this.props.toFahrenheit(e)
                }}/>
            </div>
        )
    }
}

class Fahrenheit extends React.Component {
    render() {
        return (
            <div>
                <h2>华氏温度</h2>
                <input type="text" value={this.props.fahrenheitValue} onChange={(e) => {
                    this.props.toCelsius(e)
                }}/>
            </div>
        )
    }
}

class Root extends React.Component {
    constructor(props) {
        super(props);
        this.state = {value: 0, celsiusValue: 0, fahrenheitValue: 0}
    }

    toCelsius = (e) => {
        // 华氏温度转摄氏度
        let v = (e.target.value - 32) * 5 / 9;
        this.setState({celsiusValue: v, fahrenheitValue: e.target.value})
    }

    toFahrenheit = (e) => {
        // 摄氏度转华氏温度
        let v = (e.target.value * 9 / 5) + 32;
        this.setState({celsiusValue: e.target.value, fahrenheitValue: v})
    }

    render() {
        return (
            <div>
                <Celsius celsiusValue={this.state.celsiusValue} toFahrenheit={this.toFahrenheit}/>
                <Fahrenheit fahrenheitValue={this.state.fahrenheitValue} toCelsius={this.toCelsius}/>
            </div>
        )
    }
}


ReactDOM.render(
    <Root/>,
    document.getElementById('root')
);
```

- 子组件数据存放在父组件中, 通过绑定数据及方法，将数据传入子组件;
- 子组件通过调用父组件方法将数据传入父组件,父组件同步修改数据,进而子组件数据也对应变化;
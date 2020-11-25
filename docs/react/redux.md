---
title: redux
date: 2020-11-25
---

## 1.redux介绍

![6548744-df461a22f59ef7da](./redux.assets/6548744-df461a22f59ef7da.jpg)

> - What：想干什么 --- dispatch(action)
>
> - How：怎么干，干的结果 --- reducer(oldState, action) => newState
>
> -  Then?：重新执行订阅函数（比如重新渲染UI等）

## 2.基本使用

**安装**

```shell
npm install --save redux
```

### 2.1.展示数据

**流程**

- 创建store

```javascript
// store/index.js
import {createStore} from 'redux'
import reducer from "./reducer";

// 创建仓库,用于存储数据(所有数据均存在store中)
const store = createStore(reducer)
// 导出
export default store
```

- 创建reducer

```javascript
// store/reducer.js
const defaultState = {
    todoData: [
        "早上吃早餐",
        "中午吃午餐",
        "晚上吃晚餐",
    ],
    finishData: [
        "做早操",
        "午睡",
        "散步",
    ]
}

const reducer = (state = defaultState, action) => {
    return state
}
export default reducer
```

- 导入使用

```javascript
// index.js
import store from "./store"

// 获取store中的数据
console.log(store.getState())
```

**总结:**

- 所有数据均在`store`中;
- 数据的管理通过 `reducer`；

### 2.2.修改数据

```jsx
// index.js中
constructor(props) {
    super(props);
    console.log(store.getState())
    this.state = store.getState()
    store.subscribe(this.storeChange)
}

<Input
    placeholder={this.state.value}
    style={{width: '250px', marginRight: "10px"}}
    onChange={this.changeValue}
    value={this.state.value}
/>

changeValue = (e) => {
    console.log(e.target.value)
    // 通过action改变store数据
    // 固定写法,2个值,然后 store将action传递给reducer
    const action = {
        type: "changeValue",
        value: e.target.value
    }
    // 通过dispatch触发action
    store.dispatch(action)
}

storeChange=()=>{
    this.setState(store.getState())
}
```

```javascript
// store.reducer.js
const reducer = (state = defaultState, action) => {
    console.log(state, action)
    // state为只可读,这里需要深拷贝
    let copyState = JSON.parse(JSON.stringify(state))
    switch (action.type) {
        case "changeValue":
            copyState.value = action.value
            break
        default:
            break
    }
    return copyState
}
```

**流程说明**

- `input`绑定`onChange`事件;
- `onChange`函数通过 `store.dispatch`触发`action`;
- `redux` 中 `store`将`action`传递给 `reducer`;
- `reducer`通过判断 `action`类型及参数进行修改 `state`(注意state为只可读对象,这里必须深拷贝),然后返回 新`state`,相当于修改了仓库数据;
- 组件中因为数据在组件`state中`,在组件初始化时 `store.subscribe(this.storeChange)`订阅 `redux state`数据变化, 当数据变化时触发 `this.storeChange`函数;
- `this.storeChange`中通过组件`setState`修改 组件 `state`,从而同步数据;

## 3.react-redux

### 3.1.计数器示例

```jsx
import React from 'react';
import ReactDOM from 'react-dom';
import "antd/dist/antd.css"
import {Button} from "antd";
import "./todo.css"
import {createStore} from "redux"
import {Provider, connect} from "react-redux"

// react-redux 实现计数器
class Counter extends React.Component {
    render() {
        const {value, onIncreaseClick} = this.props
        return (
            <div>
                <span>{value}</span>
                <Button onClick={onIncreaseClick}>+1</Button>
            </div>
        )
    }
}

const increaseAction = {type: "increase"}

function mapStateToProps(state) {
    return {
        value: state.count
    }
}

function mapDispatchToProps(dispatch) {
    return {
        onIncreaseClick: () => dispatch(increaseAction)
    }
}


const App = connect(
    mapStateToProps,
    mapDispatchToProps
)(Counter)

function counter(state = {count: 0}, action) {
    const count = state.count
    switch (action.type) {
        case "increase":
            return {count: count + 1}
        default:
            return state
    }
}

// Store
const store = createStore(counter)


ReactDOM.render(
    <Provider store={store}>
        <App/>
    </Provider>,
    document.getElementById('root')
);
```

### 3.2.原理

> 把store直接集成到React应用的顶层props里面，各个子组件能访问到顶层props;通过高阶组件把store.getState()、store.dispatch、store.subscribe封装起来

> 通过一个闭包生成一个数据中心store，然后把这个store绑定到React的顶层props里面，子组件通过HOC建立与顶层props.store的联系，进而获取数据、修改数据、更新UI。

### 3.3.流程

- 组件需要的`store`中的数据及`dispatch action`,通过`props`获取;
- 定义 `mapStateToProps`将 `store`中的 `state`数据映射到`props`(返回一个对象,相当于是`state`深拷贝的对象);
- 定义`mapDispatchToProps`将 `store dispatch`方法映射到 `props`(返回一个对象, 可以执行对应的`dispatch`方法);
- 定义 `App`组件, 连接 `mapStateToProps`,`mapDispatchToProps`及组件;
- `reducer` 和 `store`和 `redux`一致;
- 在`react`顶层使用 `Provider`封装 `store`；

### 4.注意事项

- 全局只能有一个 `store`;
- `reducer`不能修改`store`中 `state`值, `reducer`是深拷贝的 `state`返回的是修改之后新的 `state`值;
- `reducer`只能是一次纯函数;

## 5.扩展进阶

### 5.1.组件逻辑和UI拆分

- UI作为子组件专注于写样式;
- UI所有的数据通过父组件 `props`传入;

### 5.2.UI组件改写成无状态组件

- UI无业务逻辑,可以全部改成函数式组件(无状态组件);
- 函数式组件(无状态组件)无数据，生命周期等,性能比 `class`组件高;

### 5.3.axios

- 在组件声明周期发送`axios`请求;
- 定义 `action`方法将获取的数据修改存入 `store` `state`中即可;
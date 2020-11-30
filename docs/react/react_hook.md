---
title: React Hook
date: 2020-11-29
---

## 1.介绍

**开发环境**

```shell
create-react-app react-hook-demo
```

- `react`版本大于16.8默认支持`Hook`

**作用**

- Hook 使你在无需修改组件结构的情况下复用状态逻辑;
- 相当于是在函数式组件中使用生命周期函数;

## 2.State Hook

**示例**

```jsx
import React, {Component, useState, useEffect} from "react"

class CounterClass extends Component {
    constructor(props) {
        super(props);
        this.state = {count: 1}
    }

    addCount = () => {
        this.setState({count: this.state.count + 1})
    }

    render() {
        return (
            <div>
                <h3>点击数: {this.state.count}</h3>
                <button onClick={this.addCount}>+1</button>
            </div>
        )
    }
}

function Counter() {
    // 声明一个叫count的state变量
    // 初始化值为0, 下面相当于数组结构
    const [count, setCount] = useState(0)

    // 可以声明多个值
    const [name, setName] = useState("小明")
    const [age, setAge] = useState(18)

    const changeCount = ()=>{
        setCount(count + 1)
    }
    return (
        <div>
            <h3>点击数: {count}</h3>
            <button onClick={changeCount}>+1
            </button>
            <li>name:{name}</li>
            <li>age:{age}</li>
        </div>
    )
}

export {CounterClass, Counter}
```

- 以上为函数式组件和class组件对比;
- 使用`useState`声明变量,需要用2个值来接收(一个数组可以用数组结构接收), 一个为变量,一个为修改变量值;参数为变量初始化值;
- 可以使用多个 `useState`生成多个变量;

## 3.Effect Hook

### 3.1.基本示例

```jsx
import React, {Component, useState, useEffect} from "react"

// 1.和class组件对比
class EffectClassDemo extends Component {
    constructor(props) {
        super(props);
        this.state = {count: 0}
    }

    componentDidMount() {
        console.log("类组件挂载执行,当前点击数:", this.state.count)
    }

    componentDidUpdate(prevProps, prevState, snapshot) {
        console.log("类组件更新执行,当前点击数:", this.state.count)
    }

    addCount = () => {
        this.setState({count: this.state.count + 1})
    }

    render() {
        return (
            <div>
                <h3>点击数: {this.state.count}</h3>
                <button onClick={this.addCount}>+1</button>
            </div>
        )
    }
}

function EffectDemo() {
    // 声明一个叫count的state变量
    // 初始化值为0, 下面相当于数组结构
    const [count, setCount] = useState(0)

    const [num, setNum] = useState(100)

    useEffect(() => {
        console.log("effect 函数组件执行,当前点击数:", count)
    })

    const changeCount = () => {
        setCount(count + 1)
    }
    return (
        <div>
            <h3>点击数: {count}</h3>
            <button onClick={changeCount}>+1</button>
            <h3>num: {num}</h3>
            <button onClick={() => {
                setNum(num + 100)
            }}>+100
            </button>
        </div>
    )
}

export {EffectClassDemo, EffectDemo}
```

- 单纯的`useEffect`(只传一个函数),相当于是 `componentDidMount`，`componentDidUpdate`的组合,类组件这2个生命周期执行的函数在 `useEffect`中执行;

### 3.2.需要清除的状态

```jsx
useEffect(() => {
    console.log("effect 函数组件执行,当前点击数:", count)
    return () => {
        // 每次执行effect都会执行该清除函数
        // 执行顺序为下次执行effect会先执行清除函数,再执行effect函数,当组件销毁时会执行清除函数
        console.log("清除effect函数执行")
    }
},)
```

- 当`useEffect`第一个参数(为函数)返回一个函数时,则每次执行`useEffect`之前都会执行清除函数；
- 执行顺序为下次执行effect会先执行清除函数,再执行effect函数,当组件销毁时会执行清除函数

### 3.3.使用多个Effect

```jsx
useEffect(() => {
    console.log("第一个effect 函数组件执行,当前点击数:", count)
    return () => {
        // 每次执行effect都会执行该清除函数
        // 执行顺序为下次执行effect会先执行清除函数,再执行effect函数,当组件销毁时会执行清除函数
        console.log("第一个清除effect函数执行")
    }
})

useEffect(() => {
    console.log("第二个effect 函数组件执行,当前点击数:", count)
    return () => {
        // 每次执行effect都会执行该清除函数
        // 执行顺序为下次执行effect会先执行清除函数,再执行effect函数,当组件销毁时会执行清除函数
        console.log("第二个清除effect函数执行")
    }
})
```

- class组件中 所有逻辑只能写在一个生命周期里, hook可以写多个 useEffect,相关的逻辑代码整合在一起
- 多个useEffect都会执行;

### 3.4.跳过Effect性能优化

```jsx
useEffect(() => {
    console.log("第一个effect 函数组件执行,当前点击数:", count)
    return () => {
        // 每次执行effect都会执行该清除函数
        // 执行顺序为下次执行effect会先执行清除函数,再执行effect函数,当组件销毁时会执行清除函数
        console.log("第一个清除effect函数执行")
    }
}, [count])
```

- 以上表示监听 count参数,只有count变化时才执行该 `useEffect`，
- 在class组件中实现以上功能需要监听`prevProps, prevState`和当前进行比较判断;

### 3.5.只运行一次Effect

```jsx
useEffect(() => {
    console.log("第二个effect 函数组件执行,当前点击数:", count)
    return () => {
        // 每次执行effect都会执行该清除函数
        // 执行顺序为下次执行effect会先执行清除函数,再执行effect函数,当组件销毁时会执行清除函数
        console.log("第二个清除effect函数执行")
    }
}, [])
```

- 如果你传入了一个空数组（`[]`），effect 内部的 props 和 state 就会一直拥有其初始值。
- 以上只会在挂载组件和卸载组件时执行;

## 4.Hook规则

- 只在最顶层使用 Hook,不要在循环，条件或嵌套函数中调用 Hook;
- 只在 React 函数中调用 Hook；

- Hook 的调用顺序在多次渲染之间保持一致，React 就能正确地将内部 state 和对应的 Hook 进行关联。
- 如果我们想要有条件地执行一个 effect，可以将判断放到 Hook 的内部；

## 5.自定义Hook

**示例:**

```jsx
import React, {useState, useCallback, useEffect} from "react"

// 自定义Hook

function useWinSize() {
    // 初始化数据,
    const [size, setSize] = useState({
        height: document.documentElement.clientHeight,
        width: document.documentElement.clientWidth
    })


    const resetSize = useCallback(() => {
            setSize({
                height: document.documentElement.clientHeight,
                width: document.documentElement.clientWidth
            })
        }, [size]
    )


    useEffect(() => {
        window.addEventListener("resize", resetSize)
        return () => {
            window.removeEventListener("resize", resetSize)
        }
    }, [])
    return size
}

function CustomHook() {
    const size = useWinSize()

    return (
        <div>
            当前窗口大小为: {size.width}X{size.height}
        </div>
    )
}

export {CustomHook}
```

提取公用的`Hook`部分逻辑, 

- 自定义 Hook 是一个函数，其名称以 “`use`” 开头，函数内部可以调用其他的 Hook

## 6.其他Hook API

### 6.1.useContext

- Context 设计目的是为了共享那些对于一个组件树而言是“全局”的数据；
- 使用 context, 我们可以避免通过中间元素传递 props；

```javascript
const value = useContext(MyContext);
```

> 接收一个 context 对象（`React.createContext` 的返回值）并返回该 context 的当前值。当前的 context 值由上层组件中距离当前组件最近的 `<MyContext.Provider>` 的 `value` prop 决定。

### 6.2.useReducer

```jsx
import React, {useReducer} from "react"

const initState = {count: 0}

function reducer(state, action) {
    switch (action.type) {
        case "add":
            return {count: state.count + 1}
        case "sub":
            return {count: state.count - 1}
        default:
            return state
    }
}

function ReducerDemo() {
    const [state, dispatch] = useReducer(reducer,initState)
    return (
        <div>
            Count: {state.count}
            <div>
                <button onClick={()=>{dispatch({type:"add"})}}>+1</button>
                <button onClick={()=>{dispatch({type:"sub"})}}>-1</button>
            </div>
        </div>
    )
}

export {ReducerDemo}
```

- `reducer`函数和`redux`一致;
- `useReducer`接受2个参数, `reducer`函数和初始化`initState`，返回 `state`(数据管理中心),`dispatch`（修改数据接口）,其余使用与 `redux`一致.

### 6.3.useCallback

```jsx
useCallback(fn, deps) 相当于 useMemo(() => fn, deps)。
```

- 把内联回调函数及依赖项数组作为参数传入 `useCallback`，它将返回该回调函数的 memoized 版本，该回调函数仅在某个依赖项改变时才会更新。

### 6.4.`useMemo`

```jsx
import React, {useState, useMemo} from "react"


function ParentComp() {
    const [xiaohong, setXiaohong] = useState("小红")
    const [xiaobai, setXiaobai] = useState("小白")

    return (
        <>
            <button onClick={() => {
                setXiaohong(new Date().toLocaleTimeString() + ",修改小红值")
            }}>小红
            </button>
            <button onClick={() => {
                setXiaobai(new Date().toLocaleTimeString() + ",修改小白值")
            }}>小白
            </button>
            <ChildrenComp name={xiaohong}>{xiaobai}</ChildrenComp>
        </>
    )
}

// 这里用到了数组的解构, 结构了 props
function ChildrenComp({name, children}) {
    function changeXiaohong() {
        console.log(new Date().toLocaleTimeString(), "子组件小红值被修改")
        return name
    }

    // const actionXiaohong = (()=>changeXiaohong())()
    const actionXiaohong = useMemo(()=>changeXiaohong(),[name])

    return (
        <div>
            <div>{actionXiaohong}</div>
            <div>{children}</div>
        </div>
    )
}

export {ParentComp}
```

- 每当父组件的值(传入的props有变化时),子组件均会重新渲染;
- 使用 `useMemo`,只有传入的 `name`发生变化时对应的函数才会执行;
- 传入 `useMemo` 的函数会在渲染期间执行。请不要在这个函数内部执行与渲染无关的操作，诸如副作用这类的操作属于 `useEffect` 的适用范畴，而不是 `useMemo`。
- 如果没有提供依赖项数组，`useMemo` 在每次渲染时都会计算新的值。

### 6.5.`useRef`

```jsx
import React, {useRef, useState} from "react"

// ref基本使用
class MyComponent extends React.Component {
    constructor(props) {
        super(props);
        this.myRef = React.createRef();
    }

    getRef = () => {
        console.log("获取ref值", this.myRef.current.value)
    }

    render() {
        return (
            <div>
                <input ref={this.myRef}/>
                <button onClick={this.getRef}>获取ref</button>
            </div>
        )
    }
}

// 函数式组件使用ref, useRef
function UseRefDemo() {
    const inputEl = useRef(null)
    const getRef = () => {
        console.log("获取ref值", inputEl.current.value)
        // 设值input
        inputEl.current.value = "被设值的ref默认值"
    }

    // useRef可以用来储存值
    const stateEl = useRef(null)
    const [val, selVal] = useState("默认值")
    const setRefVal = () => {
        console.log("执行保存ref current函数, 保存之前的数据为:", stateEl.current)
        stateEl.current = val
        console.log("ref保存之后的函数为:", stateEl.current)
    }

    return (
        <div>
            <input type="text" ref={inputEl}/>
            <button onClick={getRef}>获取ref</button>
            <br/>
            <input value={val} onChange={(e) => {
                selVal(e.target.value)
            }}/>
            <button onClick={setRefVal}>储存值</button>
        </div>
    )
}

export {MyComponent, UseRefDemo}
```

**ref的使用**

- 创建`ref`对象;
- `DOM`绑定 `ref`属性;
- 通过定义的 `ref`对象获取 `DOM`元素;

**useRef的使用**

- `const refContainer = useRef(initialValue);`其 `.current` 属性被初始化为传入的参数（`initialValue`）
- `DOM`绑定 `ref`属性;
- 通过定义的 `ref`对象获取 `DOM`元素;

**注意:**

- `useRef()` 比 `ref` 属性更有用。它可以很方便地保存任何可变值其类似于在 class 中使用实例字段的方式。
- 使用`current`字段保存变量;

### 6.6.`useImperativeHandle`



### 6.7.`useLayoutEffect`



### 6.8.`useDebugValue`
---
title: 答题项目
date: 2020-11-26
---

## 0.项目地址

[gitee项目地址](https://gitee.com/pantong/react-learning)

**项目说明:**

- 本项目为基于react写的一个简单答题页面;

- quizzes.json为题目数据源,导入数据库即可;

- web文件夹为 flask写的简单的后端接口;

- 剩下的文件为 react项目;

## 1.构建项目

```shell
npm install create-react-app -g

create-react-app question-demo
```

```shell
# src下
|--api  # 存放axios请求的文件
|--assets  # 存放静态资源相关
|--components  # 组件
|--store  # redux store
|--styles  # 样式
|--views  # 页面
|--utils  # 工具类
index.js  # 主文件
```

## 2.安装包

```shell
cnpm install antd-mobile --save

cnpm install axios --save

cnpm install redux --save

cnpm install react-redux --save

cnpm install react-router-dom --save
```

## 3.项目流程

### 3.1.启动js文件

- `redux`创建对应文件, 初始化 `store`；
- 通过`react-redux`初始化`index.js`总父组件;
- 初始化`Router`，保证对应路径可以匹配到组件;

```jsx
// index.js

import React from 'react';
import ReactDOM from 'react-dom';
import {App} from "./views/App"
import store from "./store";
import 'antd-mobile/dist/antd-mobile.css'

import {BrowserRouter as Router, Route, Switch} from "react-router-dom"

import {Provider} from "react-redux"
import {ConnQuestion} from "./views/Question";
import {ConnScore} from "./views/Score";


ReactDOM.render(
    <Provider store={store}>
        <Router>
            <Switch>
                <Route path="/" exact component={App}/>
                <Route path="/question" component={ConnQuestion}/>
                <Route path="/score" component={ConnScore}/>
            </Switch>
        </Router>
    </Provider>,
    document.getElementById('root')
);
```

### 3.2.首页

```jsx
import {Button, WhiteSpace, WingBlank} from 'antd-mobile';
import React from "react";

class App extends React.Component {
    goToQuestion = () => {
        this.props.history.push("/question/")
    }

    render() {
        return (
            <WingBlank>
                <WhiteSpace/>
                <Button onClick={this.goToQuestion}>开始答题</Button>
                <WhiteSpace/>
                <Button>闯关答题</Button>
                <WhiteSpace/>
                <Button>奖励答题</Button>
                <WhiteSpace/>
            </WingBlank>
        )
    }
}

export {App}
```

- 提供跳转功能

### 3.3.答题页

```jsx
import React from 'react';
import {connect} from "react-redux"

import {dataList} from "../api/index"

import {Icon} from 'antd-mobile';
import "../styles/style.css"

class Question extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            // 当前题目的索引
            currentIndex: 0,
            optionClass: ["", "", "", ""],
            isChoose: false,
            score: 0
        }

    }

    componentDidMount() {
        // 从后台获取数据,初始化redux中的数据
        dataList().then(res => {
            this.props.initQuestion(res.data)
        })
    }

    componentWillUnmount() {
        this.setState = (state, callback) => {
        }
    }


    selectOption = (index) => {
        if (this.state.isChoose) {
            return
        }

        // 根据索引判断选择项目,然后添加样式
        let data = this.props.questionList
        let i = this.state.currentIndex
        let correctIndex = Number(data[i].answer) - 1
        let classList = this.state.optionClass

        if (index === correctIndex) {
            // 回答正确
            classList[index] = "correct"
            this.setState({
                score: this.state.score + 10
            })
        } else {
            // 回答错误
            classList[index] = "error"
            classList[correctIndex] = "correct"
        }
        this.setState({
            optionClass: classList,
            isChoose: true
        })

        // 2s后跳转下一题
        setTimeout(() => {
            // 如果答题完成,跳转到结果页,统计得分
            if (i === 9) {
                console.log("答题完成")
                // 先跳转到首页
                this.props.setScore(this.state.score)
                this.props.history.push("/score")
            }

            this.setState({
                currentIndex: i + 1,
                optionClass: ["", "", "", ""],
                isChoose: false
            })
        }, 1000)

    }

    render() {
        let data = this.props.questionList
        let i = this.state.currentIndex
        if (data.length > 0) {
            return (
                <div>
                    <h3>{i + 1}:{data[i].quiz}</h3>
                    <div className="options">
                        {JSON.parse(data[i].options).map((item, index) => {
                            return (
                                <div className={"option " + this.state.optionClass[index]} key={index} onClick={() => {
                                    this.selectOption(index)
                                }}>{item}</div>
                            )
                        })}
                    </div>
                </div>
            )
        } else {
            return (
                <Icon type="loading"/>
            )
        }
    }
}

function mapStateToProps(state) {
    return {questionList: state.questionList}
}

function mapDispatchToProps(dispatch) {
    return {
        initQuestion: (data) => {
            dispatch({type: "initQuestion", data})
        },
        setScore: (score) => {
            dispatch({type: "setScore", score})
        }
    }
}

let ConnQuestion = connect(mapStateToProps, mapDispatchToProps)(Question)

export {ConnQuestion}
```

### 3.4.结果页

```jsx
import react from "react"
import {Button, WhiteSpace} from 'antd-mobile';
import {connect} from "react-redux"

class Score extends react.Component {
    goToQuestion = () => {
        this.props.history.push("/question/")
    }

    goToIndex = () => {
        this.props.history.push("/")
    }

    render() {
        return (
            <div>
                <h2>恭喜您获得{this.props.score}分</h2>
                <WhiteSpace/>
                <Button type="primary" inline style={{marginRight: '4px'}} onClick={this.goToIndex}>回到首页</Button>
                <Button type="ghost" inline style={{marginRight: '4px'}} className="am-button-borderfix"
                        onClick={this.goToQuestion}>继续答题</Button>
            </div>
        )
    }
}

function mapStateToProps(state) {
    return {score: state.score}
}

let ConnScore = connect(mapStateToProps, (dispatch) => {
    return {
        setScore: (score) => {
            dispatch({type: "setScore", score})
        }
    }
})(Score)

export {ConnScore}
```


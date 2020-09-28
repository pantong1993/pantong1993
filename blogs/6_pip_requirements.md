---
title: python依赖
date: 2020-08-19
tags:
 - python
categories: 
 - 运维
---

## 1.pipreqs
```
pip3 install pipreqs
```

项目目录下执行

```
1.在项目根目录下执行命令
	pipreqs ./  # 报错就执行下面这条
	pipreqs ./ --encoding=utf-8
2.可以看到生成了requirements.txt文件
3.执行下面代码就会把项目用到的所有组件装上
	pip3 install -r requirements.txt
```

- 生成的是与当前项目相关的依赖包;
- 不是特别智能,可能有部分包无法获取;启动项目失败,如果没有对应的包就按需求安装;

## 2.pip

```shell
pip3 freeze > requirements.txt
```

- 会在当前目录生成requirements.txt文件;
- pip导出的是当前python环境所有包,相当于`pip list`的执行结果;

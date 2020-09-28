---
title: linux安装python
date: 2020-09-07
tags:
 - python
 - linux
categories: 
 - 运维
---

## 1.升级环境

```shell
yum install gcc patch libffi-devel python-devel  zlib-devel bzip2-devel openssl-devel ncurses-devel sqlite-devel readline-devel tk-devel gdbm-devel db4-devel libpcap-devel xz-devel -y
```

## 2.下载解压

```shell
wget https://www.python.org/ftp/python/3.7.9/Python-3.7.9.tgz

tar -zxvf Python-3.7.9.tgz
```

## 3.安装

```shell
cd Python-3.7.9

# 设置编译安装目录
./configure --prefix=/opt/python3

make && make install
```

## 4.环境变量

```shell
# vim ~/.bashrc或 /etc/profile

# 增加环境变量python3 bin文件夹 /opt/python3/bin
...
export PATH=$PATH:/opt/python3/bin
...

# 重新加载即可全局使用
source ~/.bashrc 
```

> 这里也可以建立软连接等形式

- 软链接

```shell
# 新增
ln -s [源目录] [软链接地址](快捷方式)
# 删除
rm -rf [软链接地址]
# 修改
ln -snf [新目标目录] [软链接地址]

ln -s /opt/python3/bin/python3 /usr/bin/python3
ln -s /opt/python3/bin/pip3 /usr/bin/pip3
```

## 5.虚拟环境管理

### 5.1.安装配置

- 安装

```shell
pip3 install virtualenvwrapper
```

- 配置

```shell
# vim ~/.bashrc
export WORKON_HOME=/opt/ENV   #设置virtualenv的统一管理目录,先建目录
export VIRTUALENVWRAPPER_PYTHON=/opt/python3/bin/python3     #指定python解释器
source /opt/python3/bin/virtualenvwrapper.sh # 执行virtualenvwrapper安装脚本
```

> `export VIRTUALENVWRAPPER_VIRTUALENV_ARGS='--no-site-packages'` 
>
> #添加`virtualenvwrapper`的参数，生成干净隔绝的环境，注意新版本不需要这个设值

- 重新加载

```shell
source ~/.bashrc
```

### 5.2.基本使用

```shell
# 创建一个虚拟环境：
$ mkvirtualenv env1
这会在 /opt/ENV 中创建 env1 文件夹,创建env1。

在虚拟环境上工作：激活虚拟环境env1
$ workon env1

再创建一个新的虚拟环境
$ mkvirtualenv env2

virtualenvwrapper 提供环境名字的tab补全功能。
当有很多环境， 并且很难记住它们的名字时，这就显得很有用。

workon还可以任意停止你当前的环境，可以在多个虚拟环境中来回切换
workon env1

workon env2

也可以手动停止虚拟环境
deactivate

删除虚拟环境，需要先退出虚拟环境
rmvirtualenv env1
```

### 5.3.命令汇总

[virtualenvwrapper官网](https://virtualenvwrapper.readthedocs.io/en/latest/command_ref.html)

```shell
# 新增
mkvirtualenv env1
# 进入/切换
workon env1
# 停止
deactivate
# 删除(需要先退出虚拟环境)
rmvirtualenv env1
# 列举所有的环境
lsvirtualenv
# 导航到当前激活的虚拟环境的目录中
cdvirtualenv
# 直接切换到当前虚拟环境site-packages目录
cdsitepackages
# 显示 site-packages 目录中的内容
lssitepackages
```

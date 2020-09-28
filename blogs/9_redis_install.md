---
title: linux安装redis
date: 2020-09-04
tags:
 - redis
 - linux
categories: 
 - 运维
---

## 1.下载解压安装

- [redis官网下载页面](https://redis.io/download)

```shell
# 下载
wget http://download.redis.io/releases/redis-5.0.9.tar.gz
# 解压
tar -xzvf redis-5.0.9.tar.gz
# 重命名
mv redis-5.0.9 redis
# 切换目录
cd redis
# 安装
make
# 安装在当前目录下,脚本文件在 src下
# 启动
./src/redis-server 
```

## 2.配置启动

### 2.1.配置文件

```shell
[root@VM-0-16-centos redis]# cat redis.conf |grep -v ^#|grep -v ^$
```

> `grep` -v: 过滤非,  ^#:以#开头注释行,   ^$: 空行

### 2.2.重新配置

```shell
# 当前目录默认redis.conf
# vim redis.conf

# 69行,绑定ip,可以外网访问
bind 0.0.0.0

# 136行,后台启动
daemonize yes

# 507行,验证密码
requirepass root1234
```

> vim小技巧: 
>
> - 命令行 :set nu 可以设置行号;
>
>  - /bind 可以搜索 bind字符串, n下一个,`Shift+n`上一个

### 2.3.启停

- **启动**

```shell
# 配置文件启动
src/redis-server redis.conf

# 测试
[root@VM-0-16-centos redis]# src/redis-cli 
127.0.0.1:6379> auth root1234
OK
127.0.0.1:6379> keys *
```

- **停止命令**

```shell
redis-cli -a root1234 shutdown
# -a 输入密码
```

## 3.环境变量

- 目的:使`redis-server`,`redis-cli`等可以在任意路径使用

```shell
# vim ~/.bashrc

# 增加环境变量redis src文件夹 /opt/redis/src
...
export PATH=$PATH:/opt/python3/bin:/opt/redis/src
...

# 重新加载即可全局使用
source ~/.bashrc 
```

## 4.yum安装

```shell
yum install redis
```


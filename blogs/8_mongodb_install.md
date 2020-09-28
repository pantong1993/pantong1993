---
title: mongodb安装
date: 2020-09-04
tags:
 - mongodb
 - linux
categories: 
 - 运维
---

## 1.下载解压

[linux官网资源下载列表](https://www.mongodb.org/dl/linux)

- 可以下载之后文件传输到`linux`

```shell
# 下载压缩包
wget http://downloads.mongodb.org/linux/mongodb-linux-x86_64-rhel70-v4.2-latest.tgz
# 解压压缩包 
tar -zxvf mongodb-linux-x86_64-rhel70-v4.2-latest.tgz
# 重命名
mv mongodb-linux-x86_64-rhel70-4.2.9-31-g5dad351/ mongodb
```

## 2.安装

- 相当于是绿色版,不用`make`和`make install`

## 3.配置

- 创建文件夹

```shell
# 在mongodb项目中创建 data 和log文件,用于存放数据和日志
> pwd
/opt/mongodb
> mkdir data
> mkdir log
```

- 创建配置文件

```shell
# vim mongodb.conf
dbpath = /opt/mongodb/data  # 存放数据
logpath = /opt/mongodb/log/mongodb.log  # 存放日志
port=27017  # 端口
fork=true  # 后台运行
# auth=true  # 开启认证(在后面创建用户之后在配置,第一次先不配置)
bind_ip=0.0.0.0  # 绑定ip
```

## 4.启动

```shell
# 配置文件启动 -f
./bin/mongod -f mongodb.conf

# 进入mongodb
./bin/mongo
```

## 5.配置权限

- 配置权限

```shell
# 进入mongodb
./bin/mongo
# 进入admin库
use admin
# 创建账户
db.createUser({user: "admin",pwd: "MT5YRiSvH0admin",roles: [ { role: "userAdminAnyDatabase", db: "admin"}]});
```

- 停止`mongodb`服务

```shell
./bin/mongod --shutdown -f mongodb.conf 
```

- 重启测试

1.修改`mongodb`配置

```shell
# vim mongodb.conf
dbpath = /opt/mongodb/data  # 存放数据
logpath = /opt/mongodb/log/mongodb.log  # 存放日志
port=27017  # 端口
fork=true  # 后台运行
auth=true  # 开启认证
bind_ip=0.0.0.0  # 绑定ip
```

2.启动

```shell
./bin/mongod -f mongodb.conf
```

3.测试

```shell
# 进入mongo
./bin/mongo
# 切换admin'库
use admin
# 验证账户
db.auth("admin", "MT5YRiSvH0admin")
```

## 6.配置环境变量

- 目的:使`mongod`,`mongo`等可以在任意路径使用

```shell
# vim ~/.bashrc

# 增加环境变量mongodb bin文件夹 /opt/mongodb/bin
...
export PATH=$PATH:/opt/python3/bin:/opt/redis/src:/opt/mongodb/bin
...

# 重新加载即可全局使用
source ~/.bashrc 
```

## 7.yum安装

[官网安装教程](https://docs.mongodb.com/manual/tutorial/install-mongodb-on-red-hat/)

### 7.1.配置安装源

```shell
# vim /etc/yum.repos.d/mongodb-org-4.4.repo

[mongodb-org-4.4]
name=MongoDB Repository
baseurl=https://repo.mongodb.org/yum/redhat/$releasever/mongodb-org/4.4/x86_64/
gpgcheck=1
enabled=1
gpgkey=https://www.mongodb.org/static/pgp/server-4.4.asc
```

### 7.2.yum安装

```shell
sudo yum install -y mongodb-org
```

### 7.3.常用命令

```shell
# 开机启动
systemctl ennable mongod

# 启动mongo
systemctl start mongod
# 停止
systemctl stop mongod
# 重启
systemctl restart mongod
# 查看运行状态
systemctl status mongod
```

### 7.4.配置文件

```shell
# 配置文件地址
vim /etc/mongod.conf

# 默认数据库
dbPath: /var/lib/mongo
# 默认日志位置
path: /var/log/mongodb/mongod.log

# 修改IP绑定
net:
  port: 27017
  bindIp: 127.0.0.1
  
# 开启认证
# 先在数据库创建用户(同上面安装操作一致)
#security:
security:
  authorization: enabled
# 开启认证重启 systemctl restart mongod 即可
```


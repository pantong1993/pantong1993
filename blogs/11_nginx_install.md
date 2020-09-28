---
title: linux安装nginx
date: 2020-09-07
tags:
 - nginx
 - linux
categories: 
 - 运维
---

## 1.`yum`安装

[nginx Centos官网安装教程](http://nginx.org/en/linux_packages.html#RHEL-CentOS)

### 1.1.安装工具

```
sudo yum install yum-utils
```

### 1.2.设置yum源

`vim /etc/yum.repos.d/nginx.repo` 

```shell
[nginx-stable]
name=nginx stable repo
baseurl=http://nginx.org/packages/centos/$releasever/$basearch/
gpgcheck=1
enabled=1
gpgkey=https://nginx.org/keys/nginx_signing.key
module_hotfixes=true

[nginx-mainline]
name=nginx mainline repo
baseurl=http://nginx.org/packages/mainline/centos/$releasever/$basearch/
gpgcheck=1
enabled=0
gpgkey=https://nginx.org/keys/nginx_signing.key
module_hotfixes=true
```

> ```shell
> #这个链接是centos7的 最新稳定版。如果需要别的版本可以去链接上级目录下x86_64下查看
> sudo rpm -Uvh http://nginx.org/packages/centos/7/noarch/RPMS/nginx-release-centos-7-0.el7.ngx.noarch.rpm
> 
> # 以上等同于设置nginx yum源
> ```

### 1.3.安装

```
sudo yum install nginx
```

### 1.4.命令

```shell
# 启动nginx
systemctl start nginx
# 加入开机启动
systemctl enable nginx
# 查看nginx的状态
systemctl status nginx
# 停止
systemctl stop nginx

# 查看版本
nginx -V 
```

> **腾讯云有yum源,直接yum安装即可**

### 1.5.文件目录

```shell
[root@VM-0-16-centos ~]# whereis nginx
nginx: /usr/sbin/nginx /usr/lib64/nginx /etc/nginx /usr/share/nginx /usr/share/man/man3/nginx.3pm.gz /usr/share/man/man8/nginx.8.gz

# 配置文件目录
/etc/nginx
# 默认 html目录
/usr/share/nginx/html
```

## 2.编译安装

### 2.1.安装

[官网下载地址](http://nginx.org/en/download.html)

[官方英文文档](http://nginx.org/en/docs/)

[中文文档](https://www.nginx.cn/doc/)

```shell
# 1.下载源码包
wget https://nginx.org/download/nginx-1.18.0.tar.gz
# 2.解压缩源码
tar -zxvf nginx-1.12.0.tar.gz
# 3.配置,开启nginx状态监测功能
./configure --prefix=/opt/nginx1-12/ --with-http_ssl_module --with-http_stub_status_module
# 4.编译安装
make && make install 
# 5.启动
cd sbin
./nginx # 启动
./nginx -s stop #关闭
./nginx -s reload #重新加载

# 6.加环境变量,可全局使用nginx
vim ~/.bashrc

...
export PATH=$PATH:/opt/nginx/sbin
...

# 重新载入
source ~/.bashrc
```

### 2.2.常用命令

```shell
# 1.启动 Nginx
# 路径可以通过 # whereis nginx 命令看
/usr/sbin/nginx
nginx

# 2. 停止 Nginx
nginx -s stop

# 3. 查看 Nginx 进程
ps -ef|grep nginx

# 4. 平滑启动nginx
nginx -s reload
kill -HUP `cat /var/run/nginx.pid`
# 其中进程文件路径在配置文件nginx.conf中可以找到。
# 平滑启动的意思是在不停止nginx的情况下，重启nginx，重新加载配置文件，启动新的工作线程，完美停止旧的工作线程。

# 5. 强制停止nginx
pkill -9 nginx

# 6. 检查对nginx.conf文件的修改是否正确
nginx -t -c /etc/nginx/nginx.conf
nginx -t

# 7. 查看nginx的版本信息
nginx -v
nginx -V
```
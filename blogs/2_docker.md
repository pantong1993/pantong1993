---
title: docker相关知识
date: 2020-08-17
tags:
 - docker
categories: 
 - 运维
---

## 1.安装docker

- 1.卸载老版本

  ```shell
  sudo yum remove docker \
                    docker-client \
                    docker-client-latest \
                    docker-common \
                    docker-latest \
                    docker-latest-logrotate \
                    docker-logrotate \
                    docker-engine
  ```

- 2.安装所需要的包

  ```she
  sudo yum install -y yum-utils \
    device-mapper-persistent-data \
    lvm2
  ```

- 3.设置稳定的存储库/设置阿里云镜像源

  ```shell
  sudo yum-config-manager --add-repo https://mirrors.aliyun.com/docker-ce/linux/centos/docker-ce.repo 
  ```

- 4.安装最新的社区版docker

  ```shell
  sudo yum install docker-ce docker-ce-cli containerd.io
  ```

- 5.启动docker服务

  ```shell
  # 开机自启
  sudo systemctl enable docker 
  # 启动docker服务  
  sudo systemctl start docker
  # 查看版本
  docker version
  ```

- 6.设置镜像加速

  ```
  vi /etc/docker/daemon.json
  {
    "registry-mirrors": ["https://registry.docker-cn.com"]
  }
  ```

## 2.启动第一个容器

### 2.1.示例

```shell
docker run -d -p 80:80 nginx
# run :创建并运行一个容器,如果没有则回去服务器拉取
# -d  : 后台运行
# -p  ：端口映射
# nginx ： 镜像名称
```

### 2.2.docker流程示意图

![](./081702.assets/docker.png)

## 3.镜像相关

```shell
docker search centos  # 搜索镜像
docker pull centos  # 拉取镜像
docker images/docker image list  # 查看镜像列表
docker pull index.tenxcloud.com/tenxcloud/httpd  # 拉取第三方镜像

docker image save centos > docker-centos.tar.gz  # 导出镜像
docker image rm centos:latest  # 删除镜像
docker rmi centos:latest  # 删除镜像

docker image load -i docker-centos.tar.gz  # 导入镜像
docker image inspect centos  # 查看镜像详情
```

## 4.容器相关

```shell
docker run centos  # 启动容器(根据镜像启动)
docker start centos/c922fbaa0122  # 根据容器启动(centos为自定义容器名)
docker stop centos/c922fbaa0122  # 停止容器

docker -d run centos /usr/bin/sleep 20
# 容器的进程必须一直运行,否则容器就推出, -d 表示后台运行

docker ps  # 查看正在运行的容器 (-a 查看所有容器)
docker container  inspect  容器名称/id  # 查看容器详情

docker run -it centos /bin/bash  # 启动时进入容器; -it 可交互终端
exit  # 退出容器
docker exec -it centos /bin/bash  # 容器启动后进入容器的方法

docker run --name centos centos  # 启动容器时命名

docker rm centos/c922fbaa0122  # 删除容器
docker rm -f  `docker ps -a -q`  # 删除所有容器 (-f:强制删除; -q:显示容器id)

# 端口
-p 81:80 -p 443:443
```

- 容器启动时会随机命名,容器不能有相同的名称;
- 可以根据镜像启动，可以根据容器启动;

## 5.Docker数据卷

### 5.1启动时挂载卷

```
docker run -d -p 80:80 -v /data:/usr/share/nginx/html nginx:latest
```

- -v  宿主机目录:容器目录
- 相当于访问容器目录时去找到宿主机的目录

```shell
docker volume ls  # 查看卷列表
```

### 5.2创建卷后挂载

```shell
docker volume create nginx  # 创建名为ngixn的数据卷
docker volume inspect nginx  # 查看数据卷详情信息
#  "Mountpoint": "/var/lib/docker/volumes/nginx/_data",就是宿主机的目录
docker run -d -p 80:80 -v nginx:/usr/share/nginx/html nginx:latest  # 使用卷创建
# /var/lib/docker/volumes/nginx/_data会映射到容器中
```

### 5.3将容器保存成镜像

```shell
# 根据镜像启动容器,在容器中进行操作,重启安装软件等,再次通过镜像启动,容器修改无效;
# 修改容器后,可以将容器提交成新的镜像
docker commit [容器id] [新的容器名]
# 通过新的容器启动就是修改之后的容器
```

## 6.Dockerfile

```shell
# 常用命令
FROM 		（指定基础镜像）
MAINTAINER 	（指定维护者信息，可以没有）
RUN 		（在命令前面加上RUN即可）
	- RUN yum install httpd -y
ADD 		（COPY文件，会自动解压）
	- ADD index.html /var/www/html/index.html  # 复制当前目录下的index到镜像中
WORKDIR 	（设置当前工作目录）
VOLUME 		（设置卷，挂载主机目录）
EXPOSE 		（指定对外的端口）
ENV			（设置环境变量）
CMD 		（指定容器启动后的要干的事情）
```

## 7.容器互联

### 7.1确认是否相通

```shell
启动2个容器;
docker run -d --name nginx -p 2020:20 nignx
docker run -d --name centos6 centos6.8-ssh
查看容器详情,查看ip;
docker container inspect nginx
# 查看IPAddress 172.18.0.2
进入centos容器 ping 另一个容器ip,是通的
docker exec -it centos /bin/bash
ping 172.18.0.2  # 通的

# 可以启动容器时做link
docker run -d --name centos6 --link nginx:nignx centos6.8-ssh
# 在容器中
ping nginx即可
```

### 7.2容器的桥接网络

```shell
# 常用命令
docker network ls  # 查看现在的网络
docker network create -d bridge mybridge  # 创建自己的桥接网络

# 创建容器时指定桥接网络
docker run -d --name nginx --network mybridge nginx
docker run -d --name centos6 --network mybridge centos6.8-ssh
# 容器会默认link
# 在centos6中可以直接ping
ping nginx
curl nignx  # 相当于直接访问nginx80端口
```



- docker默认会将容器放到一个桥接网络中

## 8. docker-compose

### 8.1安装

```
yum install -y python3-pip
# 下载 docker-compose
pip3 install docker-compose -i https://mirrors.aliyun.com/pypi/simple/
```

### 8.2编写

```shell
# 创建文件夹,创建文件
mkdir compose_test
cd compose_test
vim vim docker-compose.yml

version: '3'
services:
   db:
     image: mysql:5.7
     volumes:
       - /data/db_data:/var/lib/mysql
     restart: always
     environment:
       MYSQL_ROOT_PASSWORD: somewordpress
       MYSQL_DATABASE: wordpress
       MYSQL_USER: wordpress
       MYSQL_PASSWORD: wordpress
   wordpress:
     depends_on:
       - db
     image: wordpress:latest
     volumes:
       - /data/web_data:/var/www/html
     ports: 
       - "8000:80"
     restart: always
     environment:
       WORDPRESS_DB_HOST: db:3306
       WORDPRESS_DB_USER: wordpress
       WORDPRESS_DB_PASSWORD: wordpress
```

### 8.3启动

```shell
[root@docker01 my_wordpress]# docker-compose up
　　#启动方法：docker-compose up
　　#后台启动方法：docker-compose up -d
```

---
title: vue开启gzip
date: 2020-08-17
tags:
 - vue
categories:
 - 运维
---

## 1.vue配置

### 1.1.安装插件

```shell
npm i -D compression-webpack-plugin
```

### 1.2.vue.config.js配置

```javascript
// 压缩gzip配置包(全局)
const CompressionWebpackPlugin = require('compression-webpack-plugin')


// 在module.exports中

module.exports = {
    
}
const CompressionPlugin = require("compression-webpack-plugin");
module.exports = {
    ......
    productionSourceMap: false,
    configureWebpack: config => {
        if (process.env.NODE_ENV === 'production') {
            // 为生产环境修改配置...
            config.plugins.push(
                new CompressionWebpackPlugin({
                    // 正在匹配需要压缩的文件后缀
                    test: /\.(js|css|svg|woff|ttf|json|html)$/,
                    // 大于10kb的会压缩
                    threshold: 10240
                    // 其余配置查看compression-webpack-plugin
                })
            )
        } else {
            // 为开发环境修改配置...
        }
    },
    ......
}
```

### 1.3.vue-element-admin配置文件

```javascript
// vue.config.js
...
const CompressionWebpackPlugin = require('compression-webpack-plugin')
...

module.exports = {
    ...
    configureWebpack: {
        ...
        plugins: [new CompressionWebpackPlugin({
            test: /\.(js|css|svg|woff|ttf|json|html)$/,
            threshold: 10240,
            deleteOriginalAssets: false
        })]
        ...
    },
    ...
}
```

- 打包之后文件会被压缩

## 2.nginx配置

### 2.1.配置

```nginx
http {
    include       mime.types;
    default_type  application/octet-stream;
    sendfile        on;
    
    # 开启gzip
    gzip on;
    # 开启静态资源gzip
    gzip_static on;
    # 设置gzip压缩针对的HTTP协议版本
    gzip_http_version  1.1;
    # gzip 压缩级别，1-9，数字越大压缩的越好，也越占用CPU时间
    gzip_comp_level 4;
    # 启用gzip压缩的最小文件，小于设置值的文件将不会压缩
    gzip_min_length 100;
    # 是否在http header中添加Vary: Accept-Encoding，建议开启
    gzip_vary on;
    # 压缩类型
    gzip_types *;
    # 指定哪些不需要gzip压缩的浏览器
    gzip_disable "MSIE [1-6]\.";
    
    server {
        ....
    }
}
```

### 2.2 报错

#### 2.2.1 报错信息

```she
unknown directive "gzip_static"
```

说明在nginx编译安装的过程中没有安装 **http-gzip-static-module**模块

#### 2.2.2 解决

重新安装模块

- 查看nignx版本

```
nginx -V

nginx version: nginx/1.13.7
built by gcc 4.4.7 20120313 (Red Hat 4.4.7-23) (GCC) 
configure arguments: --with-http_gzip_static_module
```

- 下载源码

```
wget http://nginx.org/download/nginx-1.13.7.tar.gz # 下载
tar -zxvf nginx-1.13.7.tar.gz
cd nginx-1.13.7
```

- 备份nginx原文件

```
cp /usr/local/nginx /usr/local/nginx.bak
```

- 重新编译

```
# 在nginx-1.13.7下

./configure --with-http_gzip_static_module

# 编译
make
```

**<font color=red size=4>注意:这里千万不要make install,否则相当于重新安装</font>**

- 替换原文件(需要关闭nginx)

```
# 在当前文件夹下会生成 objs文件
# 将objs/nginx替换原来的 nginx文件即可
# 注意需要nginx处于停止状态才能替换成功
cp objs/nginx /usr/local/nginx/sbin/nginx
```

- 修改配置文件,重启nginx

```
# 修改nginx上述配置即可
nginx -s reload
```
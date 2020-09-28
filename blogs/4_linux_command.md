---
title: Linux常用命令
date: 2020-08-17
tags:
 - linux
categories:
 - 运维
---

## 1.文件相关

### 1.1mkdir创建目录

```shell
make directory > mk dir > mkdir

# 递归创建a/b c/d
mkdir -p a/b c/d

# 递归创建test/a,b,c,d四个目录
mkdir -p test/{a,b,c,d}

# 递归创建文件夹a/b/c/d/e
mkdir -p a/b/c/d/e
```

### 1.2ls查看目录内容

```shell
 ls -- list directory contents 
 ls /oldboy
 # 查看详情
 ll
   -a  # 查看隐藏文件
   -h  # 查看文件大小
```

### 1.3cd改变目录位置

```
cd /home
cd ~  # 切换到当前用户目录
cd -  # 切换上一次目录
```

### 1.4.pwd打印工作目录位置

```
pwd -- return working directory namepwd
```

### 1.5touch创建文件

创建文本

```
touch  happy.txt
```

### 1.6cat文件内容

cat命令用于查看纯文本文件（常用于内容较少的）

```shell
#查看文件，显示行号
cat -n xxx.py
#查看文件
cat xxx.py

#在每一行的结尾加上$符
[root@master tmp]# cat -E 1.txt

#追加文字到文件cat >>/tmp/oldboy.txt << EOF
唧唧复唧唧
木兰开飞机
开的什么机
波音747
EOF
```

### 1.7more查看文件

1.more命令用于查看内容较多的文本，例如要看一个很长的配置文件，cat查看内容屏幕会快速翻滚到结尾。

2.more命令查看文本会以百分比形式告知已经看到了多少，使用回车键向下读取内容

```shell
more /etc/passwd
# 按下空格space是翻页
# 按下b键是上一页
# 回车键向下读取内容
```

### 1.8echo打印

echo命令用于在终端输出字符串或变量提取后的值，格式是“echo 【字符串|$变量】”

```shell
#默认吧内容显示到终端上 
echo "123" > /tmp/test.txt
echo $PATH #取出打印PATH的值
```

### 1.9Linux特殊符号

```shell
# 输入/输出 重定向符号
1.>>    追加重定向，把文字追加到文件的结尾
2.>     重定向符号，清空原文件所有内容，然后把文字覆盖到文件末尾
3.<     输入重定向
4.<<    将输入结果输入重定向
5.通配符  ls -l /etc/us*
```

### 1.10cp复制命令

```shell
复制 > copy > cp

cp -r # 递归,复制目录以及目录的子孙后代
cp -p # 复制文件，同时保持文件属性不变，可以用stat
cp -a # 相当于-pdr
```

### 1.11mv移动命令

mv命令可以移动文件，文件夹

mv命令可以重命名

### 1.12rm删除命令

```shell
删除  > remove > rm
参数  -i  需要删除确认　　　
	 -f  强制删除     
	 -r  递归删除目录和内容

```

## 2.日常命令

### 2.1find查找命令

```shell
# Linux里如何找到需要的文件 例如 oldboy.py
find 在哪里(目录) 什么类型（文件类型） 叫什么名字（文件名）
参数
-name 按照文件名查找文件
-type 查找某一类型的文件，诸如：
    b - 块设备文件。
    d - 目录。
    c - 字符设备文件。
    p - 管道文件。
    l - 符号链接文件。
    f - 普通文件。
    s - socket文件
    
find /tmp/ -type f  -name "redis.conf"

#找出/tmp所有以 .txt 结尾的文件
find /tmp/ -type f -name "*.txt"

#找到/etc下所有名字以host开头的文件
find /etc -name 'host*'

#找到/opt上一个名为settings.py
find /opt -name 'settings.py'
```

### 2.2管道符”|”

```shell
Linux提供的管道符“|”讲两条命令隔开，管道符左边命令的输出会作为管道符右边命令的输入。
常见用法：
#检查python程序是否启动
ps -ef|grep "python"
#找到/tmp目录下所有txt文件
ls /tmp|grep '.txt'
#检查nginx的端口是否存活
netstat -tunlp |grep nginx
```

命令格式： 命令A | 命令B

### 2.3grep搜索命令

(global search regular expression(RE) and print out the line,全面搜索正则表达式并把行打印出来)是一种强大的文本搜索工具，它能使用正则表达式搜索文本，并把匹配的行打印出来。

```shell
语法：
grep [参数] [--color=auto] [字符串] filename
参数详解:
    -i : 忽略大小写
    -n : 输出行号
    -v : 反向选择
	--color = auto : 给关键词部分添加颜色
	
grep "我要找什么" /tmp/test.txt
#排除 -v，排除我要找的东西

grep -v "我要找什么 /tmp/test.txt
```

例题，找出/etc/passwd下root用户所在行，以及行号，显示颜色

```shell
cat /etc/passwd |grep '^root' --color=auto -n
```

找出/etc/passwd所有不允许登录的用户

```shell
grep /sbin/nologin /etc/passwd
```

找到/etc/passwd的所有与mysql有关行，行号

```shell
cat /etc/passwd |grep 'mysql' -n
```

### 2.4head、tail查看文件

```shell
head显示文件前几行，默认前10行
tail显示文件后几行，默认后10行
#查看前两行
head -2 /tmp/oldboy.txt
#查看后两行
tail -2 /tmp/oldboy.txt
#持续刷新显示
tail -f xx.log
#显示文件10-30行
head -30 /tmp/oldboy.txt |tail -21
```

### 2.5alias别名命令

Linux在使用rm（删除）、cp（覆盖）、mv（搬家）等命令的时候，必须非常小心，因为这些命令都是“炸弹”，想必大家都听过“删库到跑路”，一言不合“rm -rf /”，假如你真的这么做了，那么。。。上帝保佑你

```shell
Linux如何提示你，在使用这些命令时候，提醒你小心呢？
#查看系统别名
alias
默认别名
alias cp='cp -i'
alias egrep='egrep --color=auto'
alias fgrep='fgrep --color=auto'
alias grep='grep --color=auto'
alias l.='ls -d .* --color=auto'
alias ll='ls -l --color=auto'
alias ls='ls --color=auto'
alias mv='mv -i'
alias rm='rm -i'
alias which='alias | /usr/bin/which --tty-only --read-alias --show-dot --show-tilde'
别名作用是：
我们在linux中使用cp时候相当于执行了cp -i
-i：删除已有文件或目录之前先询问用户；
#别名用比较危险的操作,防止你犯错
```

**rm设置别名**

```shell
#设置rm别名
alias rm='echo do not use rm'

#设置别名永久生效,写入到/etc/profile(针对登录用户的合同，设置环境变量)
vim /etc/profile #编辑文件
G　　快速到达最后一行
o　　当前行下一行，创建一个新行，进入编辑模式
alias rm='echo do not use rm'

source /etc/profile #读取文件（合同生效）
---------------

#取消别名
unalias rm
```

### 2.6which查找命令

```
which命令用于查找并显示给定命令的绝对路径，环境变量PATH中保存了查找命令时需要遍历的目录。
which指令会在环境变量$PATH设置的目录里查找符合条件的文件。
也就是说，使用which命令，就可以看到某个系统命令是否存在，以及执行的到底是哪一个位置的命令。
which pwd
which python
```

实例

```
which python       #python命令在哪/usr/bin/python    #命令文件绝对路径
```

### 2.7.whereis

```shell
whereis # 用于查找文件

whereis redis
>> redis: /etc/redis.conf
```



### 2.8scp远程传输命令

Linux scp命令用于Linux之间复制文件和目录。

scp是 secure copy的缩写, scp是linux系统下基于ssh登陆进行安全的远程文件拷贝命令。

```
语法
scp 【可选参数】 本地源文件 远程文件标记
```

参数

```
-r: 递归复制整个目录
-v: 详细方式输出
-q: 不显示传输进度条
-C: 允许压缩
```

实例

```shell
#传输本地文件到远程地址
scp 本地文件  远程用户名@远程ip:远程文件夹/
scp 本地文件  远程用户名@远程ip:远程文件夹/远程文件名
scp /tmp/test.py root@192.168.1.155:/home/
scp /tmp/test.py root@192.168.1.155:/home/test.py

scp -r  本地文件夹  远程用户名@远程ip:远程文件夹/
scp -r /tmp/test root@192.168.1.155:/home/test
#复制远程文件到本地
scp root@192.168.1.155:/home/test.txt /tmp/test.txt
scp -r root@192.168.1.155:/home/test /home/
```

### 2.9du统计文件大小

Linux du命令用于显示目录或文件的大小。

du会显示指定的目录或文件所占用的磁盘空间。

```
用法du 【参数】【文件或目录】-s 显示总计-h 以k，M,G为单位显示，可读性强
```

实例

```
显示目录或文件所占空间#什么都不跟，代表显示当前目录所有文件大小du   
#显示/home的总大小
du -h /home
du -h --max-depth=1
```

### 2.10top系统负载查看

top 命令用于动态地监视进程活动与系统负载等信息

![image-20200818101450429](./081704.assets/image-20200818101450429.png)

分析图片

```shell
第一行 (uptime)
系统时间 主机运行时间 用户连接数(who) 系统1，5，15分钟的平均负载
第二行:进程信息
进程总数 正在运行的进程数 睡眠的进程数 停止的进程数 僵尸进程数
第三行:cpu信息
0.2 us：用户空间所占CPU百分比
0.2 sy：内核空间占用CPU百分比
0.0 ni：用户进程空间内改变过优先级的进程占用CPU百分比
99.7 id：空闲CPU百分比
0.0 wa：等待输入输出的CPU时间百分比
0.0 hi：硬件CPU中断占用百分比
0.0 si：软中断占用百分比
0.0 st：虚拟机占用百分比
第四行：内存信息（与第五行的信息类似与free命令）
8053444 total：物理内存总量
7779224 used：已使用的内存总量
274220 free：空闲的内存总量（free+used=total）
359212 buffers：用作内核缓存的内存量
第五行：swap信息
8265724 total：交换分区总量
33840 used：已使用的交换分区总量
8231884 free：空闲交换区总量
4358088 cached Mem：缓冲的交换区总量，内存中的内容被换出到交换区，然后又被换入到内存，但是使用过的交换区没有被覆盖，交换区的这些内容已存在于内存中的交换区的大小，相应的内存再次被换出时可不必再对交换区写入。
```

### 2.11Linux时间同步

linux的date命令可以显示当前时间或者设置系统时间

查看当前时间

![image-20200818101703852](./081704.assets/image-20200818101703852.png)

格式化输出

```
-d    --date=string    显示指定的时间，而不是当前时间
以年-月-日显示当前时间
date +"%Y-%m-%d"
以年-月-日 时分秒 显示当前时间
date +"%Y-%m-%d %T"
在Linux下系统时间和硬件时间不会自动同步，在Linux运行过程中，系统时间和硬件时间以异步的方式运行，互不干扰。
硬件时间的运行，是靠Bios电池来运行，而系统时间是用CPU tick来维持的。
在系统开机时候，会从Bios中获取硬件时间，设置为系统时间
```

硬件始终的查看

```
[root@localhost ~]# hwclock 
2020年08月18日 星期二 10时17分46秒  -0.698672 秒
```

同步系统时间和硬件时间，可以用hwclock命令

```
//以系统时间为基准，修改硬件时间
[root@oldboy_python ~ 10:29:07]#hwclock -w
//以硬件时间为基准，修改系统时间
[root@oldboy_python ~ 10:29:21]#hwclock -s
```

**设置时区**

```shell
tzselect  # 根据提示进行即可
```

**注意:设值时区之后crontab需要修改对应时区**

```shell
# crontab不执行的bug,时区不一致,在/etc/crontab 文件添加:

CRON_TZ=Asia/Shanghai
TZ=Asia/Shanghai

# 注意查看日志:地址 ls /var/log/cron*
```

### 2.12Ntp时间服务器

```
时间对于人类来说是密不可少的，时间就是金钱。因此对于服务器时间的把控非常重要，如果系统的时间不对，那么对于每一个文件的操作都是错误的。
```

关于时间服务器的配置文件，有如下几种

```
/bin/date     用于 Linux 时间 (软件时钟) 的修改与显示的指令；
/sbin/hwclock　　用于 BIOS 时钟 (硬件时钟) 的修改与显示的指令。 这是一个 root 才能执行的指令，因为 Linux 系统上面 BIOS 时间与 Linux 系统时间是分开的，所以使用 date 这个指令调整了时间之后，还需要使用 hwclock 才能将修改过后的时间写入 BIOS 当中！
/usr/sbin/ntpd： 主要提供 NTP 服务的程序啰！配置文件为 /etc/ntp.conf
/usr/sbin/ntpdate： 用于客户端的时间校正，如果你没有要启用 NTP 而仅想要使用 NTP Client 功能的话，那么只会用到这个指令而已啦！
```

由于我们只需要用作客户端更新时间

```
ntpdate -u ntp.aliyun.com
```

### 2.13wget下载命令

```shell
wget命令用于在终端下载网络文件
参数是 wget [参数] 下载地址
wget https://www.python.org/ftp/python/3.7.0/Python-3.7.0.tgz
```

## 3.开发常用命令

### 3.1网络

Linux的网络功能相当强悍，一时之间我们无法了解所有的网络命令，在配置服务器基础环境时，先了解下网络参数设定命令。

- ifconfig　　查询、设置网卡和ip等参数
- ifup,ifdown 脚本命令，更简单的方式启动关闭网络
- ip　　符合指令，直接修改上述功能

```shell
在我们刚装好linux的时候，需要用xshell进行远程连接，那就得获取ip地址，有时候网卡默认是没启动的，Linux也就拿不到ip地址，因此我们得手动启动网卡
#编辑网卡配置文件
vim /etc/sysconfig/network-scripts/ifcfg-eth0 
#修改配置参数
ONBOOT=yes
然后重启systemctl restart network
```

- 网卡配置文件解析

```shell
网络接口配置文件：
/etc/sysconfig/network-scripts/ifcfg-INTERFACE_NAME
DEVICE=: 关联的设备名称，要与文件名的后半部“INTERFACE_NAME”保持一致; 
BOOTPROTO={static|none|dhcp|bootp}: 引导协议；要使用静态地址，使用static或none；dhcp表示使用DHCP服务器获取地址；
IPADDR=: IP地址
NETMASK=：子网掩码
GATEWAY=：设定默认网关；
ONBOOT=：开机时是否自动激活此网络接口；
HWADDR=： 硬件地址，要与硬件中的地址保持一致；可省；
USERCTL={yes|no}: 是否允许普通用户控制此接口；
PEERDNS={yes|no}: 是否在BOOTPROTO为dhcp时接受由DHCP服务器指定的DNS地址；
```

- 启停网络服务

```shell
启动/关闭一块网卡
ifup和ifdown是直接连接到/etc/sysconfig/network-scripts目录下搜索对应的网卡文件，例如ifcfg-eth0然后加以设置
ifup eth0
ifdown eth0
启停网络服务
/etc/init.d/network start/stop/restart
系统服务管理命令
systemctl restart/start/stop network
```

### 3.2查看系统版本信息

```
#查看系统版本信息
cat /etc/redhat-release 
CentOS Linux release 7.4.1708 (Core) 
#查看内核版本号
uname -r
3.10.0-693.el7.x86_64
#查看系统多少位
uname -m
x86_64
#查看内核所有信息
uname -a
```

### 3.3ln软连接

软连接也叫做符号链接，类似于windows的快捷方式。

常用于安装软件的快捷方式配置，如python，nginx等

```
ln -s 目标文件  软连接名

1.存在文件/tmp/test.txt
[root@master tmp]# ls -l
-rw-r--r-- 1 root root     10 10月 15 21:23 test.txt

2.在/home目录中建立软连接，指向/tmp/test.txt文件
ln -s /tmp/test.txt my_test

3.查看软连接信息
lrwxrwxrwx 1 root root 13 10月 15 21:35 my_test -> /tmp/test.txt

4.通过软连接查看文件
cat my_test
my_test只是/tmp/test.txt的一个别名，因此删除my_test不会影响/tmp/test.txt，但是删除了本尊，
快捷方式就无意义不存在了
```

### 3.4tar解压命令

人们发明了各种各样的包，无论是双肩包，或者是装在口袋，都是为了让“文件”更方便携带。linux的文件打包工具最出名的是tar。

```shell
tar(选项)(参数)
-A或--catenate：新增文件到以存在的备份文件；
-B：设置区块大小；
-c或--create：建立新的备份文件；
-C <目录>：这个选项用在解压缩，若要在特定目录解压缩，可以使用这个选项。
-d：记录文件的差别；
-x或--extract或--get：从备份文件中还原文件；
-t或--list：列出备份文件的内容；
-z或--gzip或--ungzip：通过gzip指令处理备份文件；
-Z或--compress或--uncompress：通过compress指令处理备份文件；
-f<备份文件>或--file=<备份文件>：指定备份文件；
-v或--verbose：显示指令执行过程；
-r：添加文件到已经压缩的文件；
-u：添加改变了和现有的文件到已经存在的压缩文件；
-j：支持bzip2解压文件；
-v：显示操作过程；
-l：文件系统边界设置；
-k：保留原有文件不覆盖；
-m：保留文件不被覆盖；
-w：确认压缩文件的正确性；
-p或--same-permissions：用原来的文件权限还原文件；
-P或--absolute-names：文件名使用绝对名称，不移除文件名称前的“/”号；
-N <日期格式> 或 --newer=<日期时间>：只将较指定日期更新的文件保存到备份文件里；
--exclude=<范本样式>：排除符合范本样式的文件。
```

实例

```shell
tar -zxvf Python-3.7.0b3.tgz #解压

tar -czvf web.tar.gz web #压缩web文件夹

上述命令等于 tar -cvf web.tar web
　　　　　　  gzip oldboy.tar
　　　　　　  
tar -cf all_pic.tar *.jpg #压缩当前目录所有jpg结尾的文件
tar -xjf xx.tar.bz2　　#解压缩bz2结尾的文件
```

### 3.5netstat命令

```
netstat命令用来打印Linux中网络系统的状态信息，可让你得知整个Linux系统的网络情况。
```

语法【选项】

```
netstat [选项]
-t或--tcp：显示TCP传输协议的连线状况；
-u或--udp：显示UDP传输协议的连线状况；
-n或--numeric：直接使用ip地址，而不通过域名服务器；
-l或--listening：显示监控中的服务器的Socket；
-p或--programs：显示正在使用Socket的程序识别码和程序名称；
-a或--all：显示所有连线中的Socket；
```

实例

![image-20200818104649884](./081704.assets/image-20200818104649884.png)

```
[root@localhost ~]# netstat -ntlp
Active Internet connections (only servers)
Proto Recv-Q Send-Q Local Address           Foreign Address         State       PID/Program name    
tcp        0      0 0.0.0.0:5555            0.0.0.0:*               LISTEN      2679/python3.6      
tcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN      1045/sshd           
tcp        0      0 127.0.0.1:25            0.0.0.0:*               LISTEN      1505/master         
tcp        0      0 0.0.0.0:8070            0.0.0.0:*               LISTEN      2707/python3.6      
tcp        0      0 127.0.0.1:5000          0.0.0.0:*               LISTEN      2130/docker-proxy   
tcp        0      0 0.0.0.0:3306            0.0.0.0:*               LISTEN      1417/mysqld         
tcp        0      0 0.0.0.0:6379            0.0.0.0:*               LISTEN      1047/redis-server 0 
tcp        0      0 0.0.0.0:8080            0.0.0.0:*               LISTEN      2610/python3.6      
tcp        0      0 127.0.0.1:8081          0.0.0.0:*               LISTEN      2167/docker-proxy   
tcp6       0      0 :::5555                 :::*                    LISTEN      2679/python3.6      
tcp6       0      0 :::22                   :::*                    LISTEN      1045/sshd           
tcp6       0      0 ::1:25                  :::*                    LISTEN      1505/master         
tcp6       0      0 :::7300                 :::*                    LISTEN      2156/docker-proxy   
tcp6       0      0 :::2222                 :::*                    LISTEN      2150/docker-proxy 
```

### 3.6ps命令

**ps命令**用于报告当前系统的进程状态。可以搭配[kill](http://man.linuxde.net/kill)指令随时中断、删除不必要的程序。ps命令是最基本同时也是非常强大的进程查看命令，使用该命令可以确定有哪些进程正在运行和运行的状态、进程是否结束、进程有没有僵死、哪些进程占用了过多的资源等等，总之大部分信息都是可以通过执行该命令得到的。

```
ps  (参数)
-e显示所有程序
-f 显示UID等详细信息
ps -ef|grep mysql
ps -ef|grep redis-server
```

### 3.7Kill命令

```
kill命令用来删除执行中的程序或工作。kill可将指定的信息送至程序。
```

选项

```
-a：当处理当前进程时，不限制命令名和进程号的对应关系；
-l <信息编号>：若不加<信息编号>选项，则-l参数会列出全部的信息名称；
-p：指定kill 命令只打印相关进程的进程号，而不发送任何信号；
-s <信息名称或编号>：指定要送出的信息；
-u：指定用户。
```

只有第9种信号(SIGKILL)才可以无条件终止进程，其他信号进程都有权利忽略，**下面是常用的信号：**

```
HUP     1    终端断线
INT     2    中断（同 Ctrl + C）
QUIT    3    退出（同 Ctrl + \）
TERM   15    终止
KILL    9    强制终止
CONT   18    继续（与STOP相反， fg/bg命令）
STOP   19    暂停（同 Ctrl + Z）
```

实例

```
先用ps查找进程，然后用kill杀掉：
ps -ef | grep vim
root      3268  2884  0 16:21 pts/1    00:00:00 vim install.log
root      3370  2822  0 16:21 pts/0    00:00:00 grep vim
kill 3268
```

### 3.8pkill杀死进程

pkill命令可以按照进程名杀死进程。pkill和killall应用方法差不多，也是直接杀死运行中的程序；如果您想杀掉单个进程，请用kill来杀掉。

```
pkill nginx
pkill uwsgi
```

### 3.9selinux防火墙

SELinux(Security-Enhanced Linux) 是美国国家安全局（NSA）对于强制访问控制的实现，这个功能管理员又爱又恨，大多数生产环境也是关闭的做法，安全手段使用其他方法。

```
大多数ssh连接不上虚拟机，都是因为防火墙和selinux阻挡了
```

永久关闭方式：

```
1.修改配置文件，永久生效关闭selinux
cp /etc/selinux/config /etc/selinux/config.bak #修改前备份
2.修改方式可以vim编辑,找到
# This file controls the state of SELinux on the system.
# SELINUX= can take one of these three values:
#     enforcing - SELinux security policy is enforced.
#     permissive - SELinux prints warnings instead of enforcing.
#     disabled - No SELinux policy is loaded.
SELINUX=disabled
3.用sed替换
sed -i 's/SELINUX=enforcing/SELINUX=disabled/' /etc/selinux/config
4.检查状态
grep "SELINUX=disabled" /etc/selinux/config
#出现结果即表示修改成功
```

临时关闭selinux(命令行修改，重启失效)：

```
getenforce #获取selinux状态
#修改selinux状态
setenforce 
usage:  setenforce [ Enforcing | Permissive | 1 | 0 ]
数字0 表示permissive，给出警告，不会阻止，等同disabled
数字1表示enforcing，表示开启
```

Tip:

```
修改selinux配置后，想要生效还得重启系统，技巧就是（修改配置文件+命令行修改，达到立即生效）生产环境的服务器是禁止随意重启的！！！！
```

### 3.10iptables防火墙

在学习阶段，关闭防火墙可以更方便的学习，在企业环境中，一般只有配置外网ip的linux服务器才会开启防火墙，但是对于高并发流量的业务服务器仍然是不能开启的，会有很大性能损失，因此需要更nb的硬件防火墙。

关闭防火墙具体操作如下：hostnamectl设置主机名

```
centos7默认已经使用firewall作为防火墙了
1.关闭防火墙
systemctl status firewalld #查看防火墙状态
systemctl stop firewalld    #关闭防火墙
systemctl disable firewalld#关闭防火墙开机启动
systemctl is-enabled firewalld.service#检查防火墙是否启动
```

**开放端口**

```shell
firewall-cmd --zone=public --add-port=8080/tcp --permanent

systemctl restart firewalld
```

### 3.11DNS

```
DNS（Domain Name System，域名系统），万维网上作为域名和IP地址相互映射的一个分布式数据库，能够使用户更方便的访问互联网，而不用去记住能够被机器直接读取的IP数串。
通过域名，最终得到该域名对应的IP地址的过程叫做域名解析（或主机名解析）。
```

- 配置文件

```
配置文件
cat /etc/resolv.conf
#dns服务器地址
nameserver 119.29.29.29
nameserver 223.5.5.5
```

- hosts

```
指定本地解析：
/etc/hosts
主机IP    主机名    主机别名
127.0.0.1        www.baidu.com
```

### 3.12nslookup命令

**nslookup命令**是常用域名查询工具，就是查DNS信息用的命令。

nslookup4有两种工作模式，即“交互模式”和“非交互模式”。在“交互模式”下，用户可以向域名服务器查询各类主机、域名的信息，或者输出域名中的主机列表。而在“非交互模式”下，用户可以针对一个主机或域名仅仅获取特定的名称或所需信息。

进入交互模式，直接输入nslookup命令，不加任何参数，则直接进入交互模式，此时nslookup会连接到默认的域名服务器（即`/etc/resolv.conf`的第一个dns地址）。或者输入`nslookup -nameserver/ip`。进入非交互模式，就直接输入`nslookup 域名`就可以了。

```
#解析
nslookup www.baidu.com

# 安装
yum  provides  */nslookup
yum install -y bind-utils
```

## 4.权限

### 4.1用户

#### 1.创建用户

```shell
#添加用户
useradd xiaoming
#设置密码       
passwd xiaoming
root用户可以修改其他所有人的密码，且不需要验证
```

#### 2.创建用户组

```shell
groupadd it_dep
```

#### 3.删除用户

```shell
-f     强制删除用户
-r     同时删除用户以及家目录
userdel -r xiaoming
```

#### 4.切换用户

```shell
su命令可以切换用户身份的需求，
su - username
su命令中间的-号很重要，意味着完全切换到新的用户，即环境变量信息也变更为新用户的信息
#先看下当前用户（我是谁）
whoami
#切换用户
su - oldboy
#退出用户登录
logout
ctrl + d
```

#### 5.sudo

```shell
sudo 【选项】【参数】
-b：在后台执行指令；
-h：显示帮助；
-H：将HOME环境变量设为新身份的HOME环境变量；
-k：结束密码的有效期限，也就是下次再执行sudo时便需要输入密码；。
-l：列出目前用户可执行与无法执行的指令；
-p：改变询问密码的提示符号；
-s<shell>：执行指定的shell；
-u<用户>：以指定的用户作为新的身份。若不加上此参数，则预设以root作为新的身份；
-v：延长密码有效期限5分钟；
-V ：显示版本信息。
```

- 赋予用户sudo权限

```shell
# visudo 编辑sudoers文件
写入
# Allow root to run any commands anywhere
root    ALL=(ALL)       ALL
xiaoming  ALL=(ALL)       ALL   #允许xiaoming在任何地方，执行任何命令

此时切换xiaoming用户
#su命令用于切换当前用户身份到其他用户身份，变更时须输入所要变更的用户帐号与密码。
su xiaoming
已经可以使用sudo ls /root 命令
```

### 4.2文件

#### 1.文件权限

Linux权限的目的是（保护账户的资料）

Linux权限主要依据三种身份来决定：

- user/owner 文件使用者,文件属于哪个用户
- group 属组,文件属于哪个组
- others 既不是user，也不再group，就是other，其他人

```
在Linux中，每个文件都有所属的所有者，和所有组，并且规定了文件的所有者，所有组以及其他人对文件的，可读，可写，可执行等权限。
对于目录的权限来说，可读是读取目录文件列表，可写是表示在目录内新增，修改，删除文件。可执行表示可以进入目录
```

#### 2.如何查看权限

使用一条命令查看权限

```
ls -l /var/log/mysqld.log
```

![image-20200818111606042](./081704.assets/image-20200818111606042.png)

解读上图：

1. 权限，第一个字母为文件类型，后续9个字母，每3个一组，是三种身份的权限(属主, 属组, 其他人)
2. 文件链接数
3. 文件拥有者-属主
4. 文件拥有组-属组
5. 文件大小
6. 最后一次被修改的时间日期
7. 文件名

先来分析一下文件的类型

```
-    一般文件
d    文件夹
l    软连接（快捷方式）
b    块设备，存储媒体文件为主
c    代表键盘,鼠标等设备
```

#### 3.权限解读

```shell
对于文件的权限
r    read可读，可以用cat等命令查看
w    write写入，可以编辑或者删除这个文件
x    executable    可以执行

对于文件夹的权限
r    可以对此目录执行ls列出所有文件
w    可以在这个目录创建文件
x    可以cd进入这个目录，或者查看详细信息

r    read        4
w    write       2
x    execute     1
```

#### 4.id命令查看用户信息

```
[root@localhost demo]# id xiaoming
uid=1000(xiaoming) gid=1000(xiaoming) 组=1000(xiaoming)
```

#### 5.修改文件属性

```shell
# chown 修改属主
[root@localhost /tmp 16:43:12]#chown root test.txt

# chgrp修改数组
[root@localhost /tmp 16:43:12]#chgrp root test.txt
```

#### 6.修改权限chmod

```shell
chmod  [身份]　　  [参数] 　　[文件]
　　　　u(user)　　 +(添加)　　
　　　　g(group)　  -(减去)
　　　　o(other)　　=(赋值)
　　　　a(all)
# -R 递归修改(修改文件夹)

减去属主的写权限
chmod u-w pyyu.txt

# 直接设置数字
chmod 766 test.txt
# 属主: 可读可写可执行
# 属组: 可读可写
# 其他人: 可读可写
```
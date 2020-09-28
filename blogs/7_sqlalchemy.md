---
title: sqlalchemy
date: 2020-08-24
tags:
 - python
 - sqlalchemy
categories: 
 - 后端
---

## 1.创建连接

```python
from contextlib import contextmanager

from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine

from dbs import models
from conf.settings import Setting as s


engine = create_engine(
    f"mysql+mysqldb://{s.MYSQL_USER}:{s.MYSQL_PASSWORD}@{s.MYSQL_HOST}:{s.MYSQL_PORT}/{s.MYSQL_DB}?charset=utf8",
    max_overflow=0,  # 超过连接池大小外最多创建的连接
    pool_size=10,  # 连接池大小
    pool_timeout=30,  # 池中没有线程最多等待的时间，否则报错
    pool_recycle=-1  # 多久之后对线程池中的线程进行一次连接的回收（重置）
)
DBSession = sessionmaker(bind=engine)
Session = DBSession()


@contextmanager
def db_scope():
    """Provide a transactional scope around a series of operations."""
    db = Session()
    try:
        yield db
        db.commit()
    except:
        db.rollback()
        raise
    finally:
        db.close()
        
# 使用
with db_scope() as db:
    obj = User(name="alex", depart_id=1)
    db.add(obj)

# 不用commit,退出代码块会自动提交
```

- sqlalchemy有数据缓存,避免数据缓存bug,每次使用连接之后需要commit和关闭;
- 基于python上下文管理,自动处理commit和close代码;

**models模型**

```python
# ForeignKey/Many2Many

from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import Column
from sqlalchemy import Integer, String, Text, Date, DateTime, ForeignKey, UniqueConstraint, Index
from sqlalchemy import create_engine
from sqlalchemy.orm import relationship

Base = declarative_base()  # DeclarativeMeta


class Depart(Base):
    __tablename__ = "depart"
    id = Column(Integer, primary_key=True)
    title = Column(String(32), index=True, nullable=False)
    num = Column(Integer)


class Users(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String(32), index=True, nullable=False)  # 建索引，不为空
    depart_id = Column(Integer, ForeignKey("depart.id"))

    # 用户查询，不会建立数据表
    dp = relationship("Depart", backref="pers")


class Student(Base):
    __tablename__ = 'student'
    id = Column(Integer, primary_key=True)
    name = Column(String(32), index=True, nullable=False)

    course_list = relationship("Course", secondary="student2course", backref="student_list")


class Course(Base):
    __tablename__ = 'course'
    id = Column(Integer, primary_key=True)
    title = Column(String(32), index=True, nullable=False)


class Student2Course(Base):
    __tablename__ = "student2course"
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("student.id"))
    course_id = Column(Integer, ForeignKey("course.id"))

    __table_args__ = (
        UniqueConstraint('student_id', 'course_id', name='uix_stu_cou'),  # 联合唯一索引
        # Index('ix_id_name', 'name', 'extra'),                          # 联合索引
    )


def create_all():
    engine = create_engine(
        "mysql+pymysql://root@127.0.0.1:3306/dbtest?charset=utf8",
        max_overflow=0,  # 超过连接池大小外最多创建的连接
        pool_size=5,  # 连接池大小
        pool_timeout=30,  # 池中没有线程最多等待的时间，否则报错
        pool_recycle=-1  # 多久之后对线程池中的线程进行一次连接的回收（重置）
    )
    Base.metadata.create_all(engine)


def drop_all():
    engine = create_engine(
        "mysql+pymysql://root@127.0.0.1:3306/sqlalchemytest?charset=utf8",
        max_overflow=0,  # 超过连接池大小外最多创建的连接
        pool_size=5,  # 连接池大小
        pool_timeout=30,  # 池中没有线程最多等待的时间，否则报错
        pool_recycle=-1  # 多久之后对线程池中的线程进行一次连接的回收（重置）
    )
    Base.metadata.drop_all(engine)


if __name__ == '__main__':
    create_all()
```



## 2.基本操作

### 2.1增/删/改/查

**增**

```python
# 增加一个
obj = User(name="alex", depart_id=1)
session.add(obj)
session.commit()

# 增加多个
session.add_all([
     User(name="东北"),
     User(name="江南")
])
session.commit()
```

**删**

```python
res = session.query(User).filter(User.id==2).delete()
print(res)
session.commit()
```

**改**

```python
session.query(User).filter(User.id==3).update({User.name:"浙江"})
session.query(User).filter(User.id==4).update({'name':"杭州"})

session.query(User).filter(User.id==4).update({'name':User.name+"ZZZ"},synchronize_session=False)
session.commit()
```

> synchronize_session= False 不同步更新当前session;
>
> synchronize_session= fetch 更新之前进行查询，获取最新的更新对象;

**查**

```python
result = session.query(User).all()
for row in result:
    print(row.id,row.name)

res = session.query(User).filter(User.id>=2)
for row in res:
    print(row.id,row.name)
```

- `.all()`获取所有, `.first()`获取第一个;
- 条件过滤,注意`filter`里是 `类.属性`,和django有所区别;

### 2.2其他操作

**指定列**

```python
# sql语句: select id,name as cname from users;
result = session.query(User.id,User.name.label('cname')).all()
for item in result:
    print(item[0],item.id,item.cname)
```

**条件and**

```python
res = session.query(User).filter(User.id > 1, User.name == '江南').first()
print(res)
```

**between**

```python
res = session.query(User).filter(User.id > 1, User.name == '江南').first()
print(res)
```

**in**

```python
# 注意条件是数组
print(session.query(User).filter(User.id.in_([1,3,4])).all())
# 非
session.query(Users).filter(~Users.id.in_([1,3,4])).all()
```

**子查询**

```python
session.query(Users).filter(Users.id.in_(session.query(Users.id).filter(Users.name=='eric'))).all()
```

**and\_和or\_**

```python
from sqlalchemy import and_, or_
session.query(Users).filter(Users.id > 3, Users.name == 'eric').all()

print(session.query(User).filter(and_(User.id > 2, User.name == '浙江')).all())
print(session.query(User).filter(or_(User.id >2, User.name == '浙江')).all())

# and和or合用
session.query(Users).filter(
    or_(
        Users.id < 2,
        and_(Users.name == 'eric', Users.id > 3),
        Users.extra != ""
    )).all()
```

**filter_by**

```python
res = session.query(User).filter_by(name='浙江').all()
ret = session.query(User).filter(User.name=='浙江').all()
```

**通配符**

```python
# % 替代一个或多个; _ 仅替代一个字符
ret = session.query(Users).filter(Users.name.like('e%')).all()  

ret = session.query(Users).filter(~Users.name.like('e%')).all()
```

**切片**

```python
result = session.query(Users)[1:2]
```

**排序**

```python
ret = session.query(Users).order_by(Users.name.desc()).all()
ret = session.query(Users).order_by(Users.name.desc(), Users.id.asc()).all()
```

- `desc`降序， `asc`升序

**group by**

```python
from sqlalchemy.sql import func

ret = session.query(
        User.depart_id,
        func.count(User.id),
).group_by(User.depart_id).all()
for item in ret:
    print(item)

from sqlalchemy.sql import func
ret = session.query(
        User.depart_id,
        func.count(User.id),
).group_by(User.depart_id).having(func.count(User.id) >= 2).all()
for item in ret:
    print(item)
```

**union/union all**

```python
# -------------------------------------------------------------------------#
# UNION 操作符用于合并两个或多个 SELECT 语句的结果集。                     
# 请注意，UNION 内部的 SELECT 语句必须拥有相同数量的列。                   
# 列也必须拥有相似的数据类型。同时，每条 SELECT 语句中的列的顺序必须相同。 
# 默认地，UNION 操作符选取不同的值。如果允许重复的值，请使用 UNION ALL。   
# ------------------------------------------------------------------------ #

select id,name from users UNION select id,name from users;

q1 = session.query(Users.name).filter(Users.id > 2)
q2 = session.query(Favor.caption).filter(Favor.nid < 2)
ret = q1.union(q2).all()

q1 = session.query(Users.name).filter(Users.id > 2)
q2 = session.query(Favor.caption).filter(Favor.nid < 2)
ret = q1.union_all(q2).all()
```

## 3.FK操作

**查询**

```python
# 1.查询所有用户
ret = session.query(Users).all()
for row in ret:
    print(row.id,row.name,row.depart_id)

# 2. 查询所有用户+所属部门名称
ret = session.query(Users.id,Users.name,Depart.title).join(Depart,Depart.id == Users.depart_id).all()
for i in ret:
    print(i)

# 3. relation字段:查询所有用户+所属部门名称
ret = session.query(Users).all()
for i in ret:
    print(i.name,i.depart_id,i.dp.title)

# 4. relation字段:查询销售部所有的人员
obj = session.query(Depart).filter(Depart.title=="销售").first()
for row in obj.pers:
    print(row.name)
```

**新增**

```python
# 5. 创建一个名称叫：IT部门，再在该部门中添加一个员工：小明
# 方式一(先建部门,再建用户):
d1 = Depart(title="IT")
session.add(d1)
session.commit()
u1 = Users(name="小明",depart_id=d1.id)
session.add(u1)
session.commit()

# 方式二(一步到位):
u1 = Users(name="小明",dp=Depart(title="IT"))
session.add(u1)
session.commit()

# 6.创建一个名称叫：王者荣耀的部门，再在该部门中添加一个员工：小红/小白/小绿
d1 = Depart(title="王者荣耀")
d1.pers = [Users(name="小红"),Users(name="小白"),Users(name="小绿")]
session.add(d1)
session.commit()
```

## 4.M2M操作

**增**

```python
# 逐步创建数据
session.add_all([
    Student(name='张三'),
    Student(name='李四'),
    Course(title='生物'),
    Course(title='体育'),
])
session.commit()

session.add_all([
    Student2Course(student_id=2,course_id=1)
])
session.commit()

# 一步到位创建数据
# 创建一个课程，创建2学生，两个学生选新创建的课程。
obj = Course(title="计算机")
obj.student_list = [Student(name="没头脑"),Student(name="不高兴")]
session.add(obj)
session.commit()
```

**查**

- 三张表通过join关联查询

```python
ret=session.query(Student2Course.id,Student.name,Course.title).join(
    Course,Student2Course.course_id==Course.id).join(
    Student,Student2Course.student_id==Student.id).all()

for i in ret:
    print(i)
```

查询示例

```python
# 1. "张三"选的所有课
# 方式一：
ret=session.query(Student2Course.id,Student.name,Course.title).join(
    Course,Student2Course.course_id==Course.id).join(
    Student,Student2Course.student_id==Student.id).filter(Student.name=="张三").all()
print([i for i in ret])
# 方式二
obj = session.query(Student).filter(Student.name=="张三").first()
for i in obj.course_list:
    print(i.title)

# 2. 选了“体育”的所有人
obj = session.query(Course).filter(Course.title=="体育").first()
for i in obj.student_list:
    print(i.name)
```

## 5.执行原生sql

方式一:

```python
# 查询
cursor = session.execute('select * from users')
ret = cursor.fetchall()

# 添加
cursor = session.execute('insert into users(name) values(:val)',params={"val":"小明"})
session.commit()
```

方式二:

```python
conn = engine.raw_connection()
cursor = conn.cursor()
cursor.execute('select * from users')
ret = cursor.fetchall()
print(ret)
cursor.close()
conn.close()
```

- 方式一使用的是 session连接;
- 方式二使用的是引擎创建连接;

## 6.pandas sql

- sqlalchemy对象转pandas DateFrame对象

```python
import pandas as pd
from sqlalchemy.orm.query import Query

with db_scope() as db_:
    # 注意这里不能使用 all(), first()等
    objs_: Query = db_.query(models.AccountSendOrderInfo.create_time, models.AccountSendOrderInfo.account_id)
    objs_ = db_.query().with_entities(models.AccountSendOrderInfo.create_time,models.AccountSendOrderInfo.account_id)
	
    # 表示sql语句
    print(objs_.statement)
    # db_.bind表示数据库链接
    df = pd.read_sql_query(objs_.statement, db_.bind)     
    print(df)
```




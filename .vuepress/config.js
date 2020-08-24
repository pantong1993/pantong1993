module.exports = {
  "title": "个人博客",
  "description": "个人博客",
  "dest": "public",
  "head": [
    [
      "link",
      {
        "rel": "icon",
        "href": "/favicon.ico"
      }
    ],
    [
      "meta",
      {
        "name": "viewport",
        "content": "width=device-width,initial-scale=1,user-scalable=no"
      }
    ]
  ],
  "theme": "reco",
  "themeConfig": {
    "nav": [
      {
        "text": "首页",
        "link": "/",
        "icon": "reco-home"
      },
      {
        "text": "时间线",
        "link": "/timeline/",
        "icon": "reco-date"
      },
      {
        "text": "文档",
        "icon": "reco-message",
        "items": [
          {
            "text": "前端",
            "link": "/docs/front-end/"
          },
          {
            "text": "TypeScript",
            "link": "/docs/typescript/"
          },
          {
            "text": "后端",
            "link": "/docs/back-end/"
          },
        ]
      },
      {
        "text": "外链",
        "icon": "reco-message",
        "items": [
          {
            "text": "GitHub",
            "link": "https://github.com/pantong1993",
            "icon": "reco-github"
          }
        ]
      }
    ],
    "sidebar": {
      "/docs/front-end/": [
        "",
        "HTML",
        "CSS",
        "JavaScript",
        "Jquery",
        "ES6",
        "node",
        "vue"
      ],
      "/docs/back-end/": [
        "",
        "python",
        "django",
        "flask"
      ],
      "/docs/typescript/": [
        "",
        "1_static_object_type",
        "2_type_note",
        "3_func_type",
        "4_array_type",
        "5_interface",
      ],
    },
    "type": "blog",
    "blogConfig": {
      "category": {
        "location": 2,
        "text": "分类"
      },
      "tag": {
        "location": 3,
        "text": "标签"
      }
    },
    "friendLink": [],
    "logo": "/logo.png",
    "search": true,
    "searchMaxSuggestions": 10,
    "lastUpdated": "Last Updated",
    "author": "pantong",
    "authorAvatar": "/avatar.png",
    "record": "",
    "startYear": "2018"
  },
  "markdown": {
    "lineNumbers": true
  },
  plugins: ['demo-container']
}
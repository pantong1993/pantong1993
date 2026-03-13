module.exports = {
  "title": "个人博客",
  "description": "个人博客",
  "dest": "public",
  "base": "/pantong1993/",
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
            "text": "React",
            "link": "/docs/react/"
          },
          {
            "text": "Python",
            "link": "/docs/Python/"
          },
          {
            "text": "Golang",
            "link": "/docs/Golang/"
          },
          {
            "text": "区块链",
            "link": "/docs/Blockchain/"
          }
        ]
      },
      {
        "text": "关于",
        "link": "/about/",
        "icon": "reco-account"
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
        "vue",
        "TypeScript",
        "Electron"
      ],
      "/docs/react/": [
        "",
        "react",
        "react-router",
        "redux",
        "demo",
        "react_hook"
      ],
      "/docs/Python/": [
        "",
        "python",
        "django",
        "flask"
      ],
      "/docs/Golang/": [
        "",
        "入门",
        "基础",
        "进阶",
        "高阶"
      ],
      "/docs/Blockchain/": [
        "",
        "BTC",
        "ETH"
      ]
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
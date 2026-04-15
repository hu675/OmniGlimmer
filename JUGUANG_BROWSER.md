# 聚光浏览器使用指南

## 简介

**聚光浏览器**是万象聚聚呀 3.0 内置的全功能网页浏览器，采用 iframe 技术实现，提供类似虫部落的流畅浏览体验。

## 核心特性

### 1. 完整的浏览器功能
- ✅ 前进/后退导航
- ✅ 页面刷新
- ✅ 地址栏输入跳转
- ✅ 智能搜索（自动识别网址/搜索关键词）
- ✅ 浏览历史记录
- ✅ 书签收藏功能

### 2. 防新窗口弹出
- 所有链接强制在 iframe 内打开
- 劫持 `window.open`，在当前页面内跳转
- 无新标签页/新窗口干扰

### 3. 美观的界面设计
- 渐变色顶部导航栏
- Sparkles 图标品牌标识
- 响应式设计，适配手机和桌面
- 加载动画和状态提示

### 4. 实用功能
- 📌 一键收藏当前页面
- 📋 复制链接到剪贴板
- 🔗 分享功能（支持原生分享API）
- 🏠 快速返回首页

## 访问方式

### 方法1：直接访问
```
/juguang-browser
```

### 方法2：带URL参数
```
/juguang-browser?url=https://www.example.com
```

### 方法3：从旧版浏览器重定向
```
/browser?url=https://www.example.com
```
（自动重定向到聚光浏览器）

## 使用示例

### 在代码中打开链接
```tsx
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

// 在聚光浏览器中打开链接
const openInBrowser = (url: string) => {
  navigate(`/juguang-browser?url=${encodeURIComponent(url)}`);
};

// 示例
<Button onClick={() => openInBrowser('https://www.baidu.com')}>
  在聚光浏览器中打开
</Button>
```

### 在工具卡片中集成
```tsx
<Card onClick={() => navigate(`/juguang-browser?url=${tool.url}`)}>
  <CardHeader>
    <CardTitle>{tool.name}</CardTitle>
    <CardDescription>{tool.description}</CardDescription>
  </CardHeader>
</Card>
```

## 技术实现

### iframe 配置
```tsx
<iframe
  src={currentUrl}
  sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-downloads allow-modals allow-top-navigation"
  onLoad={handleIframeLoad}
/>
```

### 防新窗口弹出
```javascript
// iframe加载完成后执行
const handleIframeLoad = () => {
  try {
    const iframeDoc = iframeRef.current?.contentDocument;
    const iframeWindow = iframeRef.current?.contentWindow;
    
    if (iframeDoc) {
      // 强制所有链接在iframe内打开
      const links = iframeDoc.querySelectorAll('a');
      links.forEach(link => {
        link.setAttribute('target', '_self');
      });
      
      // 劫持window.open
      if (iframeWindow) {
        iframeWindow.open = function(url) {
          if (url) {
            handleNavigate(url.toString());
          }
          return null;
        };
      }
    }
  } catch (e) {
    // 跨域限制，无法访问iframe内容
    console.log('Cannot access iframe content due to CORS');
  }
};
```

### 智能URL处理
```javascript
const handleNavigate = (url) => {
  let finalUrl = url.trim();
  
  // 如果不是完整URL，添加协议
  if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
    // 判断是否是搜索关键词
    if (finalUrl.includes(' ') || !finalUrl.includes('.')) {
      // 使用百度搜索
      finalUrl = `https://www.baidu.com/s?wd=${encodeURIComponent(finalUrl)}`;
    } else {
      finalUrl = `https://${finalUrl}`;
    }
  }
  
  setCurrentUrl(finalUrl);
};
```

## 书签管理

书签数据存储在 `localStorage` 中：

```javascript
// 读取书签
const bookmarks = JSON.parse(localStorage.getItem('jg-bookmarks') || '[]');

// 添加书签
const newBookmarks = [...bookmarks, currentUrl];
localStorage.setItem('jg-bookmarks', JSON.stringify(newBookmarks));

// 删除书签
const newBookmarks = bookmarks.filter(b => b !== currentUrl);
localStorage.setItem('jg-bookmarks', JSON.stringify(newBookmarks));
```

## 浏览历史

浏览历史使用 React state 管理，支持前进/后退：

```javascript
const [history, setHistory] = useState([initialUrl]);
const [historyIndex, setHistoryIndex] = useState(0);

// 添加到历史
const newHistory = history.slice(0, historyIndex + 1);
newHistory.push(finalUrl);
setHistory(newHistory);
setHistoryIndex(newHistory.length - 1);

// 后退
const handleBack = () => {
  if (historyIndex > 0) {
    const newIndex = historyIndex - 1;
    setHistoryIndex(newIndex);
    setCurrentUrl(history[newIndex]);
  }
};

// 前进
const handleForward = () => {
  if (historyIndex < history.length - 1) {
    const newIndex = historyIndex + 1;
    setHistoryIndex(newIndex);
    setCurrentUrl(history[newIndex]);
  }
};
```

## 跨域限制说明

由于浏览器的同源策略（CORS），聚光浏览器在访问跨域网站时有以下限制：

1. **无法访问iframe内容**：无法读取或修改跨域iframe的DOM
2. **无法劫持链接**：无法强制跨域页面的链接在iframe内打开
3. **部分网站禁止嵌入**：某些网站设置了 `X-Frame-Options` 禁止被iframe嵌入

### 解决方案

对于需要完全控制的场景，可以考虑：
- 使用代理服务器转发请求
- 使用浏览器扩展绕过限制
- 提示用户在新标签页打开

## 样式定制

聚光浏览器使用 Tailwind CSS 和 shadcn/ui 组件，可以轻松定制样式：

```tsx
// 修改顶部导航栏渐变色
<div className="bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10">

// 修改Logo背景色
<div className="bg-gradient-to-br from-primary to-purple-600">

// 修改加载动画
<Sparkles className="h-6 w-6 text-white animate-pulse" />
```

## 移动端适配

聚光浏览器完全响应式设计：

- 自动调整按钮大小
- 地址栏自适应宽度
- 触摸友好的交互
- 全屏显示，无滚动条

## 性能优化

1. **懒加载**：iframe 仅在需要时加载
2. **状态管理**：使用 React state 管理浏览状态
3. **本地存储**：书签数据存储在 localStorage，减少网络请求
4. **防抖处理**：地址栏输入使用 Enter 键触发，避免频繁请求

## 未来计划

- [ ] 多标签页支持
- [ ] 书签管理页面
- [ ] 浏览历史页面
- [ ] 下载管理
- [ ] 隐私模式
- [ ] 自定义搜索引擎
- [ ] 快捷键支持
- [ ] 页面截图功能

## 常见问题

### Q: 为什么有些网站无法打开？
A: 某些网站设置了 `X-Frame-Options` 禁止被iframe嵌入，这是安全限制。

### Q: 如何让所有工具链接都在聚光浏览器中打开？
A: 在工具卡片的点击事件中使用：
```tsx
onClick={() => navigate(`/juguang-browser?url=${tool.url}`)}
```

### Q: 书签数据会丢失吗？
A: 书签存储在浏览器的 localStorage 中，除非清除浏览器数据，否则不会丢失。

### Q: 可以同时打开多个页面吗？
A: 当前版本是单页面浏览器，多标签页功能将在未来版本中添加。

## 贡献

欢迎提交 Issue 和 Pull Request 来改进聚光浏览器！

# 万象聚聚光 2135C · UI/UX 设计规范文档

## 文档版本
- **版本**: v1.0
- **创建时间**: 2026-03-25
- **适用范围**: 万象聚聚光 2135C 全平台（Web、H5、移动端）

---

## 1. 品牌视觉体系

### 1.1 主色与辅色

#### 主色 - 科技蓝
- **颜色值**: `#165DFF`
- **HSL**: `221 100% 54%`
- **CSS变量**: `hsl(var(--primary))`
- **用途**: 
  - 导航栏
  - 主按钮
  - 强调色
  - 品牌主视觉
  - 链接文字

#### 辅色 - 赛博紫
- **颜色值**: `#722ED1`
- **HSL**: `266 64% 50%`
- **CSS变量**: `hsl(var(--secondary))`
- **用途**:
  - 功能标签
  - 高亮元素
  - AI功能区背景
  - 会员专属标识
  - 开源标签

#### 辅色 - 活力青
- **颜色值**: `#13C2C2`
- **HSL**: `180 81% 42%`
- **CSS变量**: `hsl(var(--accent))`
- **用途**:
  - 成功状态
  - 新功能提示
  - 免费标签
  - 积极反馈

### 1.2 中性色系统

| 名称 | 颜色值 | HSL | 用途 |
|------|--------|-----|------|
| 白色 | #FFFFFF | 0 0% 100% | 卡片背景、文字 |
| 浅灰 | #F5F7FA | 220 14% 96% | 页面背景、次要区域 |
| 中灰 | #D9D9D9 | 0 0% 85% | 边框、分割线 |
| 深灰 | #434343 | 0 0% 26% | 辅助文字 |
| 黑色 | #1F1F1F | 0 0% 12% | 主文字、深色模式背景 |

### 1.3 功能色系统

| 功能 | 颜色值 | HSL | CSS变量 | 用途 |
|------|--------|-----|---------|------|
| 危险 | #FF4D4F | 359 83% 65% | `hsl(var(--destructive))` | 删除、错误提示 |
| 成功 | #36CFC9 | 178 59% 51% | `hsl(var(--success))` | 成功提示、完成状态 |
| 信息 | #1677FF | 214 100% 54% | `hsl(var(--info))` | 信息提示、通知 |
| 警告 | #FF7A45 | 24 95% 53% | `hsl(var(--accent-paid))` | 警告、付费标签 |

### 1.4 标签颜色规范

| 标签类型 | 颜色 | HSL | CSS类名 |
|----------|------|-----|---------|
| 免费 | 活力青 #13C2C2 | 180 81% 42% | `bg-accent-free` |
| 付费 | 橙色 #FF7A45 | 24 95% 53% | `bg-accent-paid` |
| 开源 | 赛博紫 #722ED1 | 266 64% 50% | `bg-accent-oss` |

---

## 2. 字体规范

### 2.1 字体家族
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto',
  'Source Han Sans CN', 'Noto Sans CJK SC', 'Microsoft YaHei', sans-serif;
```

### 2.2 字体大小规范

#### 移动端（≤768px）
| 元素 | 大小 | 行高 | 字重 | Tailwind类 |
|------|------|------|------|------------|
| H1标题 | 24px | 32px | 700 | `text-mobile-h1` |
| H2标题 | 20px | 28px | 700 | `text-mobile-h2` |
| 正文 | 14px | 20px | 400 | `text-sm` |
| 小字 | 12px | 16px | 400 | `text-xs` |

#### PC端（>768px）
| 元素 | 大小 | 行高 | 字重 | Tailwind类 |
|------|------|------|------|------------|
| H1标题 | 32px | 40px | 700 | `text-desktop-h1` |
| H2标题 | 24px | 32px | 700 | `text-desktop-h2` |
| 正文 | 16px | 24px | 400 | `text-base` |
| 小字 | 12px | 16px | 400 | `text-xs` |

### 2.3 字重规范
- **Regular (400)**: 正文、描述文字
- **Bold (700)**: 标题、强调文字、按钮文字

---

## 3. 间距规范

### 3.1 模块间距
- **大间距**: 24px (`space-y-6`, `gap-6`)
- **中间距**: 16px (`space-y-4`, `gap-4`)
- **小间距**: 12px (`space-y-3`, `gap-3`)
- **微间距**: 8px (`space-y-2`, `gap-2`)

### 3.2 卡片内边距
- **大卡片**: 24px (`p-6`)
- **中卡片**: 16px (`p-4`)
- **小卡片**: 12px (`p-3`)

### 3.3 页面边距
- **移动端**: 16px (`px-4`)
- **平板**: 24px (`px-6`)
- **PC端**: 32px (`px-8`)

---

## 4. 圆角规范

| 元素类型 | 圆角大小 | Tailwind类 |
|----------|----------|------------|
| 大面积卡片 | 16px | `rounded-xl` |
| 标准卡片 | 12px | `rounded-lg` |
| 按钮/输入框 | 12px | `rounded-lg` |
| 小组件 | 8px | `rounded-md` |
| 标签 | 8px | `rounded-md` |
| 圆形按钮 | 50% | `rounded-full` |

---

## 5. 按钮规范

### 5.1 主按钮（Primary Button）
```tsx
<Button className="bg-primary text-primary-foreground rounded-lg h-11 md:h-12 px-6">
  主按钮
</Button>
```
- **背景**: 主色 #165DFF
- **文字**: 白色
- **圆角**: 12px
- **高度**: 44px（移动端）/ 48px（PC端）
- **内边距**: 24px 左右
- **悬浮**: 轻微放大 1.05倍 + 阴影加深

### 5.2 次按钮（Secondary Button）
```tsx
<Button variant="outline" className="border-primary text-primary rounded-lg h-11 md:h-12 px-6">
  次按钮
</Button>
```
- **边框**: 主色 1px
- **背景**: 透明
- **文字**: 主色
- **其他**: 同主按钮

### 5.3 功能按钮（Icon Button）
```tsx
<Button variant="ghost" size="icon" className="rounded-full">
  <Icon className="h-5 w-5" />
</Button>
```
- **尺寸**: 40px × 40px
- **圆形**: rounded-full
- **图标**: 20px × 20px

### 5.4 悬浮AI助手按钮
```tsx
<Button className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary shadow-float">
  <Sparkles className="h-6 w-6 text-white" />
</Button>
```
- **尺寸**: 56px × 56px
- **背景**: 蓝紫渐变
- **阴影**: `shadow-float`
- **位置**: 右下角固定

---

## 6. 卡片规范

### 6.1 标准卡片
```tsx
<Card className="rounded-xl border border-border bg-card shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
  <CardHeader>
    <CardTitle>标题</CardTitle>
    <CardDescription>描述</CardDescription>
  </CardHeader>
  <CardContent>
    内容
  </CardContent>
</Card>
```
- **圆角**: 16px
- **边框**: 1px #D9D9D9
- **阴影**: `0 4px 12px rgba(0, 0, 0, 0.06)`
- **悬浮阴影**: `0 12px 24px rgba(0, 0, 0, 0.12)`
- **悬浮效果**: 上移 4px

### 6.2 玻璃拟态卡片
```tsx
<div className="glass-card rounded-xl p-6">
  内容
</div>
```
- **背景**: 半透明白色 80%
- **模糊**: backdrop-blur-md
- **边框**: 半透明白色 10%
- **阴影**: `0 8px 16px rgba(0, 0, 0, 0.08)`

### 6.3 会员专属卡片
```tsx
<div className="member-exclusive-bg rounded-xl p-6">
  会员内容
</div>
```
- **背景**: 淡紫渐变 #F9F0FF
- **边框**: 赛博紫 30%透明度

---

## 7. 输入框规范

### 7.1 标准输入框
```tsx
<Input 
  className="rounded-lg border-border focus:border-primary focus:ring-2 focus:ring-primary/20 h-11"
  placeholder="请输入..."
/>
```
- **圆角**: 12px
- **边框**: #D9D9D9
- **聚焦边框**: 主色 #165DFF
- **聚焦环**: 主色 20%透明度
- **高度**: 44px

### 7.2 搜索框
```tsx
<div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
  <Search className="h-4 w-4 text-muted-foreground" />
  <Input 
    className="border-0 bg-transparent focus-visible:ring-0"
    placeholder="搜索..."
  />
</div>
```
- **背景**: 浅灰 #F5F7FA
- **无边框**: 透明背景
- **图标**: 16px × 16px

---

## 8. 阴影规范

| 名称 | 值 | Tailwind类 | 用途 |
|------|-----|------------|------|
| 卡片阴影 | 0 4px 12px rgba(0,0,0,0.06) | `shadow-card` | 默认卡片 |
| 悬浮阴影 | 0 12px 24px rgba(0,0,0,0.12) | `shadow-card-hover` | 卡片悬浮 |
| 玻璃阴影 | 0 8px 16px rgba(0,0,0,0.08) | `shadow-glass` | 玻璃拟态 |
| 霓虹阴影 | 0 0 20px primary/50% | `shadow-neon` | 霓虹发光 |
| 悬浮按钮 | 0 8px 24px rgba(0,0,0,0.12) | `shadow-float` | 悬浮元素 |

---

## 9. 动效规范

### 9.1 过渡时长
- **快速**: 200ms - 按钮点击、小元素
- **标准**: 300ms - 卡片悬浮、页面切换
- **缓慢**: 500ms - 大面积动画

### 9.2 常用动效

#### 淡入淡出
```tsx
<div className="animate-fade-in">
  内容
</div>
```
- **时长**: 300ms
- **效果**: 透明度 0→1 + 向上移动 10px

#### 卡片悬浮
```tsx
<Card className="card-hover">
  内容
</Card>
```
- **时长**: 300ms
- **效果**: 上移 4px + 阴影加深

#### 按钮波纹
```tsx
<Button className="btn-ripple">
  点击
</Button>
```
- **时长**: 300ms
- **效果**: 波纹扩散

#### 声波动效
```tsx
<div className="voice-wave">
  <div className="h-8 w-1 bg-primary"></div>
</div>
```
- **时长**: 1s
- **效果**: 垂直缩放 1→1.5→1
- **循环**: 无限

---

## 10. 响应式断点

| 断点 | 宽度 | Tailwind前缀 | 设备 |
|------|------|--------------|------|
| 移动端 | <768px | 默认 | 手机 |
| 平板 | ≥768px | `md:` | 平板 |
| 桌面 | ≥1024px | `lg:` | 笔记本 |
| 大屏 | ≥1280px | `xl:` | 台式机 |
| 超大屏 | ≥1536px | `2xl:` | 大显示器 |

### 10.1 布局适配

#### 移动端
- 导航: 汉堡菜单
- 卡片: 单列布局
- 字体: 14-16px
- 间距: 16px

#### 平板
- 导航: 横向展开
- 卡片: 双列布局
- 字体: 16px
- 间距: 24px

#### PC端
- 导航: 完整展开
- 卡片: 3-4列布局
- 字体: 16px
- 间距: 32px

---

## 11. 特殊效果

### 11.1 渐变文字
```tsx
<h1 className="gradient-text">
  万象聚聚光 2135C
</h1>
```
- **渐变**: 科技蓝 → 赛博紫
- **角度**: 135deg

### 11.2 霓虹发光
```tsx
<Button className="neon-glow">
  霓虹按钮
</Button>
```
- **发光色**: 主色
- **层次**: 3层递减

### 11.3 科技光流背景
```tsx
<div className="tech-flow-bg">
  内容
</div>
```
- **背景**: 蓝紫渐变
- **动效**: 光流旋转 3s

### 11.4 Logo发光
```tsx
<div className="logo-glow">
  <Logo />
</div>
```
- **发光**: 主色 + 辅色
- **强度**: 中等

---

## 12. 页面布局规范

### 12.1 栅格系统
- **移动端**: 自适应 375-430px
- **平板**: 768px 双列
- **PC**: 1200-1920px 12列

### 12.2 容器宽度
```tsx
<div className="container mx-auto px-4 md:px-6 lg:px-8">
  内容
</div>
```
- **最大宽度**: 1400px
- **居中**: mx-auto
- **响应式边距**: 16px / 24px / 32px

---

## 13. 品牌Logo规范

### 13.1 主Logo
- **文字**: 万象聚聚光 2135C
- **字形**: 现代无衬线
- **效果**: 科技发光描边
- **配色**: 主色 #165DFF + 渐变光晕 #722ED1

### 13.2 副Logo（移动版）
- **文字**: 万象聚聚光
- **副文**: 2135C（小字）
- **图标**: 圆形底 + 核心光效

---

## 14. 会员体系视觉

### 14.1 普通用户
- **卡片**: 白色
- **边框**: 中灰 #D9D9D9
- **图标**: 灰色

### 14.2 正式会员
- **卡片**: 白色
- **边框**: 科技蓝 #165DFF
- **图标**: 蓝色
- **标识**: 蓝色徽章

### 14.3 内测会员
- **卡片**: 淡紫底
- **边框**: 赛博紫 #722ED1 + 霓虹发光
- **图标**: 紫色
- **标识**: 紫色皇冠 + 发光效果

---

## 15. 使用示例

### 15.1 完整卡片示例
```tsx
<Card className="rounded-xl border border-border bg-card shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
  <CardHeader className="pb-3">
    <div className="flex items-center justify-between">
      <CardTitle className="text-lg font-bold">教程标题</CardTitle>
      <Badge className="bg-accent-free/10 text-accent-free border-accent-free/20">
        免费
      </Badge>
    </div>
    <CardDescription className="text-sm text-muted-foreground mt-2">
      这是一段简短的描述文字，介绍教程的主要内容。
    </CardDescription>
  </CardHeader>
  <CardContent>
    <Button className="w-full bg-primary text-primary-foreground rounded-lg h-11">
      立即学习
    </Button>
  </CardContent>
</Card>
```

### 15.2 会员专属功能卡片
```tsx
<div className="member-exclusive-bg rounded-xl p-6">
  <div className="flex items-center gap-3 mb-4">
    <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
      <Sparkles className="h-6 w-6 text-secondary" />
    </div>
    <div>
      <h3 className="font-bold text-lg">AI图片生成</h3>
      <p className="text-xs text-muted-foreground">会员专属</p>
    </div>
  </div>
  <p className="text-sm text-muted-foreground mb-4">
    使用AI技术生成各类风格的创意图片
  </p>
  <Button className="w-full bg-secondary text-secondary-foreground rounded-lg h-11">
    立即使用
  </Button>
</div>
```

---

## 16. CSS变量速查表

```css
/* 颜色 */
--primary: 221 100% 54%;           /* 主色 #165DFF */
--secondary: 266 64% 50%;          /* 辅色 #722ED1 */
--accent: 180 81% 42%;             /* 活力青 #13C2C2 */
--destructive: 359 83% 65%;        /* 危险 #FF4D4F */
--success: 178 59% 51%;            /* 成功 #36CFC9 */
--info: 214 100% 54%;              /* 信息 #1677FF */

/* 中性色 */
--background: 0 0% 100%;           /* 白色 */
--foreground: 0 0% 12%;            /* 黑色 */
--muted: 220 14% 96%;              /* 浅灰 */
--border: 0 0% 85%;                /* 中灰 */

/* 功能色 */
--accent-free: 180 81% 42%;        /* 免费标签 */
--accent-paid: 24 95% 53%;         /* 付费标签 */
--accent-oss: 266 64% 50%;         /* 开源标签 */

/* 会员 */
--member-bg: 266 100% 97%;         /* 会员背景 */
--member-border: 266 64% 50%;      /* 会员边框 */

/* 圆角 */
--radius: 0.75rem;                 /* 12px */
```

---

## 17. Tailwind类名速查表

### 颜色类
```
bg-primary              主色背景
text-primary            主色文字
border-primary          主色边框
bg-secondary            辅色背景
bg-accent-free          免费标签
bg-accent-paid          付费标签
bg-accent-oss           开源标签
bg-member-bg            会员背景
```

### 圆角类
```
rounded-xl              16px 大卡片
rounded-lg              12px 标准卡片/按钮
rounded-md              8px 小组件
rounded-full            圆形
```

### 阴影类
```
shadow-card             卡片阴影
shadow-card-hover       悬浮阴影
shadow-glass            玻璃阴影
shadow-neon             霓虹发光
shadow-float            悬浮按钮
```

### 动画类
```
animate-fade-in         淡入
animate-slide-in        滑入
animate-wave            声波
card-hover              卡片悬浮
btn-ripple              按钮波纹
```

### 特效类
```
gradient-text           渐变文字
glass-card              玻璃拟态
neon-glow               霓虹发光
tech-flow-bg            科技光流
logo-glow               Logo发光
member-exclusive-bg     会员专属背景
```

---

## 18. 开发注意事项

### 18.1 颜色使用
- ✅ 使用语义化颜色变量（`bg-primary`）
- ❌ 禁止使用直接颜色值（`bg-blue-500`）
- ✅ 使用HSL格式
- ❌ 禁止使用RGB或HEX

### 18.2 间距使用
- ✅ 使用Tailwind间距类（`p-4`, `gap-6`）
- ❌ 禁止使用自定义像素值
- ✅ 保持间距一致性

### 18.3 响应式设计
- ✅ 移动优先（默认样式）
- ✅ 使用断点前缀（`md:`, `lg:`）
- ✅ 测试所有断点

### 18.4 动效使用
- ✅ 使用预定义动画类
- ✅ 保持动效时长一致
- ❌ 避免过度动画

---

## 19. 设计资源

### 19.1 字体资源
- Inter: https://fonts.google.com/specimen/Inter
- 思源黑体: https://source.typekit.com/source-han-sans/

### 19.2 图标资源
- Lucide Icons: https://lucide.dev/
- 使用线性风格图标
- 统一图标大小（16px, 20px, 24px）

### 19.3 设计工具
- Figma: 设计稿制作
- Tailwind CSS: 样式实现
- shadcn/ui: 组件库

---

## 20. 更新日志

### v1.0 (2026-03-25)
- ✅ 初始版本发布
- ✅ 完整品牌视觉体系
- ✅ 全局交互规范
- ✅ 响应式设计规范
- ✅ 动效系统
- ✅ 会员体系视觉

---

**文档维护**: 前端开发团队  
**最后更新**: 2026-03-25  
**适用版本**: 万象聚聚光 2135C v3.0

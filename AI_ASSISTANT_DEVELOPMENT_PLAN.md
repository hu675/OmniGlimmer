# AI助手会员功能开发计划

## 项目概述
为万象聚聚呀 3.0 开发全面的AI助手会员专属功能体系，涵盖效率提升、内容创作、学习办公、数据管理等多个维度。

---

## 一、会员账号信息

### 新建会员账号
- **会员账号**: yyds
- **绑定邮箱**: yyds@mediaoda.com
- **会员等级**: 内测会员（最高权限）
- **状态**: 待创建

### 创建步骤
1. 通过Supabase Auth创建用户账号
2. 在profiles表中设置username为"yyds"
3. 在memberships表中设置为内测会员
4. 开通所有会员专属功能权限

---

## 二、功能开发优先级分级

### P0 - 核心基础功能（必须优先实现）
1. **会员权限系统升级**
   - 扩展会员功能权限表
   - 实现功能权限检查中间件
   - 会员功能使用统计

2. **AI语音交互核心**
   - 语音对话接口（集成豆包/讯飞等）
   - 音色切换功能
   - 语音转文字/文字转语音

3. **文档处理功能**
   - PDF/Word/Excel上传解析
   - 文档总结和重点提取
   - 文档格式转换

4. **数据导出功能**
   - 对话记录导出
   - AI生成内容导出
   - 支持PDF/Excel/CSV格式

### P1 - 重要功能（第二阶段）
1. **AI图片生成**
   - 集成Stable Diffusion/通义万相等
   - 多风格图片生成
   - 图片编辑和优化

2. **批量内容处理**
   - 批量图片生成
   - 批量文案改写
   - Excel批量导入处理

3. **快捷指令库**
   - 预置常用指令模板
   - 用户自定义指令
   - 指令分类和搜索

4. **创作资产库**
   - 统一素材管理
   - 分类、标签、搜索
   - 素材二次编辑

5. **夜间模式/护眼模式**
   - 界面主题切换
   - 亮度和字体调节
   - 用户偏好保存

### P2 - 增强功能（第三阶段）
1. **AI实时字幕/转写**
   - 音视频上传转写
   - 实时语音转文字
   - 多语言字幕生成
   - 字幕编辑和导出

2. **书籍朗读和播客生成**
   - 书籍文件上传
   - 章节朗读功能
   - 每日自动生成播客

3. **多风格排版生成**
   - 公众号/小红书/知乎排版
   - 智能配色和配图
   - 一键复制使用

4. **AI错题本**
   - 拍照识别题目
   - 错题归类和解析
   - 变式题生成

5. **使用数据可视化**
   - 功能使用统计
   - 图表展示
   - 使用习惯分析

### P3 - 高级功能（第四阶段）
1. **AI视频剪辑辅助**
   - 视频脚本分镜设计
   - 视频字幕自动生成
   - 背景音乐推荐
   - 简易视频片段生成

2. **原创度检测+优化**
   - 文案原创度检测
   - 重复内容标注
   - 优化建议生成

3. **AI思维导图/流程图**
   - 结构化内容生成
   - 节点编辑
   - 导出为图片/PDF

4. **邮件/公文智能撰写**
   - 多场景模板库
   - 智能文案生成
   - 多风格切换

5. **个性化推荐引擎**
   - 用户行为分析
   - 智能功能推荐
   - 千人千面体验

### P4 - 社交和商业功能（第五阶段）
1. **直播互动功能**
   - 基础直播模块
   - 实时观看
   - 互动功能

2. **社区基础功能**
   - 内容评论和点赞
   - 热门榜单（预留）
   - 智能推荐（预留）

3. **付费定制服务**
   - 海报设计定制
   - 网站搭建定制
   - 脚本开发定制
   - 订单管理系统

4. **广告联盟框架**
   - 广告位展示
   - 后台配置管理
   - SDK对接（预留）

5. **家庭共享会员**
   - 子账号创建
   - 权限设置
   - 数据隔离

### P5 - 辅助功能（持续优化）
1. **多语言国际化**
   - 多语言切换
   - 界面文案翻译
   - 内容本地化

2. **云端同步备份**
   - 多设备同步
   - 自动备份
   - 一键恢复

3. **任务规划与提醒**
   - 待办任务创建
   - 时间提醒
   - 规划表导出

4. **AI陪练功能**
   - 英语口语陪练
   - 职场沟通陪练
   - 实时纠错指导

5. **关键词提取+标签生成**
   - 自动关键词提取
   - 分类标签生成
   - 快速检索

6. **语音唤醒功能**
   - 自定义唤醒词
   - 语音对话
   - 手机/平板适配

7. **桌面端快捷悬浮窗**
   - 悬浮窗设置
   - 快速唤起
   - 快捷操作

---

## 三、数据库设计

### 3.1 会员功能权限表
```sql
CREATE TABLE member_features (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  feature_key TEXT NOT NULL UNIQUE,
  feature_name TEXT NOT NULL,
  feature_category TEXT NOT NULL,
  description TEXT,
  required_tier TEXT NOT NULL, -- 'free', 'paid', 'beta'
  is_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.2 用户功能使用记录表
```sql
CREATE TABLE feature_usage_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  feature_key TEXT NOT NULL,
  usage_count INTEGER DEFAULT 1,
  last_used_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.3 AI生成内容资产库表
```sql
CREATE TABLE ai_assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  asset_type TEXT NOT NULL, -- 'image', 'text', 'audio', 'video'
  title TEXT,
  content TEXT,
  file_url TEXT,
  tags TEXT[],
  metadata JSONB,
  is_favorited BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.4 快捷指令表
```sql
CREATE TABLE quick_commands (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  command_name TEXT NOT NULL,
  command_content TEXT NOT NULL,
  category TEXT,
  is_preset BOOLEAN DEFAULT false,
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.5 AI错题本表
```sql
CREATE TABLE mistake_questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  question_text TEXT NOT NULL,
  question_image_url TEXT,
  answer TEXT,
  explanation TEXT,
  knowledge_points TEXT[],
  difficulty TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.6 书籍朗读记录表
```sql
CREATE TABLE book_readings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  book_title TEXT NOT NULL,
  book_file_url TEXT,
  current_chapter INTEGER DEFAULT 1,
  total_chapters INTEGER,
  reading_progress FLOAT DEFAULT 0,
  voice_type TEXT DEFAULT 'default',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.7 播客生成记录表
```sql
CREATE TABLE podcast_episodes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  book_id UUID REFERENCES book_readings(id) ON DELETE CASCADE,
  episode_title TEXT NOT NULL,
  audio_url TEXT NOT NULL,
  duration INTEGER,
  generated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.8 付费定制订单表
```sql
CREATE TABLE custom_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  service_type TEXT NOT NULL, -- 'poster', 'website', 'script'
  order_title TEXT NOT NULL,
  requirements TEXT NOT NULL,
  budget DECIMAL(10,2),
  status TEXT DEFAULT 'pending', -- 'pending', 'in_progress', 'completed', 'cancelled'
  result_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3.9 社区内容表
```sql
CREATE TABLE community_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  images TEXT[],
  tags TEXT[],
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE community_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES community_posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE community_likes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  target_type TEXT NOT NULL, -- 'post', 'comment'
  target_id UUID NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, target_type, target_id)
);
```

### 3.10 直播功能表
```sql
CREATE TABLE live_streams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  host_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  stream_url TEXT,
  status TEXT DEFAULT 'scheduled', -- 'scheduled', 'live', 'ended'
  viewers_count INTEGER DEFAULT 0,
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 四、技术栈和第三方服务

### 4.1 AI服务集成
- **语音对话**: 豆包API / 讯飞星火
- **语音合成**: 讯飞TTS / Azure TTS
- **语音识别**: 讯飞ASR / Azure STT
- **图片生成**: Stable Diffusion / 通义万相 / 文心一格
- **文本生成**: GPT-4 / 文心一言 / 通义千问
- **文档解析**: PyPDF2 / python-docx / openpyxl

### 4.2 存储服务
- **文件存储**: Supabase Storage
- **数据库**: Supabase PostgreSQL
- **缓存**: Redis（可选）

### 4.3 前端技术
- **框架**: React + TypeScript
- **UI组件**: shadcn/ui + Tailwind CSS
- **状态管理**: React Context + Hooks
- **路由**: React Router
- **图表**: Recharts / Chart.js
- **富文本编辑**: Tiptap / Quill

---

## 五、开发里程碑

### 阶段一：基础设施（1-2周）
- [ ] 数据库schema设计和创建
- [ ] 会员权限系统升级
- [ ] 功能使用统计系统
- [ ] 创建会员账号 yyds
- [ ] 基础UI框架搭建

### 阶段二：核心功能MVP（2-3周）
- [ ] AI语音对话基础功能
- [ ] 文档上传和解析
- [ ] AI图片生成
- [ ] 数据导出功能
- [ ] 创作资产库

### 阶段三：内容创作功能（2-3周）
- [ ] 批量内容处理
- [ ] 快捷指令库
- [ ] 多风格排版生成
- [ ] 书籍朗读功能
- [ ] 播客生成

### 阶段四：学习和办公功能（2-3周）
- [ ] AI错题本
- [ ] AI实时字幕/转写
- [ ] 思维导图生成
- [ ] 邮件/公文撰写
- [ ] 任务规划提醒

### 阶段五：社交和商业功能（3-4周）
- [ ] 社区基础功能
- [ ] 直播互动功能
- [ ] 付费定制服务
- [ ] 广告联盟框架
- [ ] 家庭共享会员

### 阶段六：优化和完善（持续）
- [ ] 多语言国际化
- [ ] 性能优化
- [ ] 用户体验优化
- [ ] 功能迭代升级

---

## 六、当前会话实施范围

由于功能量巨大，在当前会话中将完成：

### 立即完成
1. ✅ 修复"前往/进入官网"按钮跳转问题
2. ⏳ 创建会员账号 yyds
3. ⏳ 创建数据库schema
4. ⏳ 创建功能页面框架

### 创建基础框架
1. 会员功能权限系统
2. AI助手主页面
3. 功能导航和路由
4. 基础UI组件

### 实现1-2个核心功能MVP
1. 文档上传和处理（基础版）
2. 数据导出功能（基础版）

---

## 七、后续开发建议

1. **分阶段迭代**: 按优先级逐步实现功能，每个阶段完成后进行测试和优化
2. **用户反馈**: 内测会员使用反馈，及时调整功能设计
3. **性能监控**: 关注AI服务调用成本和响应时间
4. **数据安全**: 用户数据加密存储，隐私保护
5. **成本控制**: AI服务调用需要设置配额和限流

---

## 八、预估资源需求

### 开发资源
- 前端开发: 2-3人
- 后端开发: 2-3人
- AI工程师: 1-2人
- UI/UX设计: 1人
- 测试: 1人

### 第三方服务成本（月）
- AI语音服务: ¥5,000-10,000
- AI图片生成: ¥3,000-8,000
- 文件存储: ¥500-2,000
- 数据库: ¥1,000-3,000
- 其他服务: ¥1,000-2,000

**总计**: ¥10,500-25,000/月

---

## 九、风险和挑战

1. **技术复杂度高**: 涉及多个AI服务集成，需要处理各种异常情况
2. **成本控制**: AI服务调用成本可能较高，需要优化和限流
3. **用户体验**: 功能多样，需要设计清晰的导航和引导
4. **性能优化**: 大文件处理、实时语音等对性能要求高
5. **数据安全**: 用户隐私数据需要严格保护

---

## 十、成功指标

1. **功能完成度**: 核心功能按计划上线
2. **用户活跃度**: 会员功能日活跃用户数
3. **功能使用率**: 各功能的使用频率和时长
4. **用户满意度**: 用户反馈和评分
5. **成本效益**: AI服务成本与会员收入比

---

**文档版本**: v1.0  
**创建时间**: 2026-03-25  
**最后更新**: 2026-03-25

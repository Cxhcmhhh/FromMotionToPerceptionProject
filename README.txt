From Motion Space to Perception Space 项目主页
========================================

这是参考 AtomicDanceProject 与用户提供的 HTML 初稿制作的独立英文静态项目主页。
包含 7 个文本提示示例、17 个对比视频，支持切换示例、共同播放、暂停和重置。方法图取自论文最终框架图，避免沿用独立草稿 PDF 中的旧公式。

一、打开主页
直接用浏览器打开 index.html。CSS、JavaScript、图片、视频、论文和补充材料全部在当前文件夹中，无需安装依赖，也不依赖外部 CDN。

推荐本地预览方式：在当前文件夹打开终端，运行
  python3 -m http.server 8000
然后在浏览器打开 http://localhost:8000 。按 Ctrl+C 停止服务。

二、目录
  index.html                页面内容、作者信息、资源按钮、BibTeX
  static/css/index.css      样式与响应式布局
  static/js/index.js        交互与复制功能
  static/images/            论文示意图、视频封面、参考项目原始 ICO 图标
  static/videos/            页面使用的视频
  static/pdfs/paper.pdf      原始论文
  static/pdfs/supplement.pdf 原始技术补充材料
  assets-manifest.json       素材来源对照
  .nojekyll                 GitHub Pages 静态资源兼容标记

三、内容与署名
标题、摘要、方法和实验数字以提供的论文为依据；视频解说同时参考原始多媒体补充 HTML。
作者按用户提供的顺序列出：Xinhao Cai, Minghang Zheng, Xuanlin Ren, Qianqian Tang, Yang Liu。仅 Xinhao Cai、Minghang Zheng、Yang Liu 链接到参考项目中的个人主页。未推断机构或 arXiv 编号。引用的会议与年份按用户要求设置为 AAAI 2027。原始论文 PDF 保留原样。
标题与作者下方的资源按钮严格沿用参考页顺序：Paper / arXiv / Code / Dataset / Video Soon，均为深色圆角样式。Paper 指向本地论文，其余未提供的地址保留为空 href，并阻止空链接刷新页面。可直接在 index.html 中补充地址，补充后移除对应的 aria-disabled 和 data-empty-link 属性。
BibTeX 使用 @inproceedings 条目，包含完整作者、论文题目、AAAI 会议论文集名称和 2027 年份；未添加未提供的卷号、页码或 DOI。
主页已移除 Quantitative Results 和 Limitations 章节，完整实验保留在本地论文中。

四、发布或修改
可把整个文件夹内容作为静态站点根目录放到 GitHub Pages 或其他静态托管服务。
保留 index.html 与 static/ 的相对位置；部署到子路径也无需改资源路径。
页面内容可直接编辑 index.html。正式作者、机构、发表信息和外部资源按钮也在该文件内修改。
社交分享时，可将 og:image 改为部署后对应图片的绝对 HTTPS 地址。
本次仅交付本地文件，没有发布到任何线上服务。

五、参考
AtomicDanceProject: https://github.com/Cxhcmhhh/AtomicDanceProject
Academic Project Page Template: https://github.com/eliahuhorwitz/Academic-project-page-template
页面保留参考项目署名；布局和交互为本次重新编写，作者名单采用用户提供的信息。
原始素材来自用户提供的原始项目文件夹；源文件未修改。

六、验证
已检查桌面（1440 × 1000）和手机（390 × 844）显示，无页面横向溢出。
已验证本地资源引用、锚点与 JavaScript 语法，以及浏览器中的视频播放和 BibTeX 复制。

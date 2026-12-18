# Zhongkai Xue

Personal website hosted on GitHub Pages.

Notes 栏目及 `/blog/` 归档页已移除。原有文章清单 `_data/writing.yml` 和 `assets/covers/` 中的图片保留，但不再作为网站栏目展示。

## 放摄影作品

每个地点只展示一张照片。将长边为 800 像素的网页图片放进 `assets/photography/`，原片另存。按展示顺序在 `_data/photography.yml` 中填写地点、图片路径、画面描述和实际像素尺寸：

```yaml
- title: "Oxford, UK"
  src: "/assets/photography/oxford-01.jpg"
  alt: "A red traffic light and pedestrians at an Oxford street crossing."
  width: 800
  height: 530
```

首页图片按原比例展示并延迟加载。照片和地点名称不可点击，可用触控板、触屏、左右按钮或聚焦照片列表后按方向键横向浏览。

## 论文摘要来源

首页内嵌摘要采用下列原文版本，保留原文措辞，仅规范网页空白及资源链接的显示。作者署名和原文链接随论文展示；各摘要保留其原有许可，不改变网站其他内容的许可。Beyond Recall 的标题和插图仍链接至 [OpenReview PDF](https://openreview.net/pdf?id=EoTBn0LmQF)。

| 论文 | 原文版本 | 许可 |
| --- | --- | --- |
| UniForget | [arXiv v1](https://arxiv.org/abs/2611.04467v1) | [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) |
| Beyond Recall | [arXiv v1](https://arxiv.org/abs/2612.18117v1) | [arXiv non-exclusive](https://arxiv.org/licenses/nonexclusive-distrib/1.0/)（作者保留版权） |
| RoboMemory | [arXiv v9](https://arxiv.org/abs/2508.01415v9) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) |
| MJ-VIDEO | [arXiv v3](https://arxiv.org/abs/2502.01719v3) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| GraphAbstract | [arXiv v1](https://arxiv.org/abs/2510.24788v1) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

## 标识来源

页面上的学校、机构和浏览器标签图标均从项目的 `assets/logos/` 加载；页首社交图标保存在 `_includes/icons/`，构建时直接内嵌 SVG。它们不再依赖外部图床，替换图标时保留对应文件名即可。

下列文件由本站原有图床地址原样保存，图片内容未修改：

| 本地文件 | 原始地址 |
| --- | --- |
| `assets/logos/casia.jpg` | [原图](https://pic1.imgdb.cn/i/0346nbRJlSU7LNklugAT2J.jpg) |
| `assets/logos/cuhk-shenzhen.png` | [原图](https://pic1.imgdb.cn/i/0346nbRSpaFhCtVlKYENbu.png) |
| `assets/logos/yale.png` | [原图](https://pic1.imgdb.cn/i/0346nbS21ZBGl45XTiViBE.png) |
| `assets/logos/microsoft.png` | [原图](https://pic1.imgdb.cn/i/0346nbRbbZU2gQHHoaOhX5.png) |
| `assets/logos/bytedance.png` | [原图](https://pic1.imgdb.cn/i/0346nbRGwGvrhbSQJ2vLCj.png) |
| `assets/logos/favicon.png` | [原图](https://pic1.imgdb.cn/item/67f046810ba3d5a1d7ed807c.png) |

`assets/logos/ucas-emblem.png` 取自[中国科学院大学官方形象标识页](https://onestop.ucas.edu.cn/home/info/6b9e95dc-5785-4eee-b25f-1f884698cfc3)提供的[标准 Logo 素材包](https://onestop.ucas.edu.cn/Content/Upload/2020/9/1.zip)。该圆形徽标是校名组合标识中的图形部分，文件未作修改。

`assets/logos/oxford-crest.svg` 为 [Wikimedia Commons 的牛津大学盾徽](https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_the_University_of_Oxford.svg)，原作者 ChevronTango，当前版本由 Jonas Magnus Lystad 修订，采用 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) 许可。原始 SVG 未经修改，画布透明。

页首 Google Scholar、GitHub、X 和小红书标志取自 [Simple Icons 16.34.0](https://github.com/simple-icons/simple-icons/tree/16.34.0/icons)，采用 [CC0 1.0](https://github.com/simple-icons/simple-icons/blob/16.34.0/LICENSE.md) 许可，SVG 路径保持不变。Email 使用 [Bootstrap Icons 1.13.1 的 envelope-fill](https://github.com/twbs/icons/blob/v1.13.1/icons/envelope-fill.svg)，完整 MIT 许可位于 `assets/licenses/bootstrap-icons.txt`。

小红书使用上述 Simple Icons 原始字标路径，等比例缩放后镂空于圆角方形中，颜色继承页面链接主题色。这是为本站适配的单色版本，圆角背景和 SVG mask 为本站添加。

## 中文姓名字体

姓名使用 [TrionesType 朱雀仿宋 v0.212](https://github.com/TrionesType/zhuque/releases/tag/v0.212)。`assets/fonts/name-fangsong.woff2` 为仅包含“薛中凱”及必要字形的子集，衍生字族重命名为 Zhongkai Fangsong Preview；完整 SIL Open Font License 1.1 授权保存在 `assets/licenses/zhuque-fangsong.txt`。字体随网页本地加载。

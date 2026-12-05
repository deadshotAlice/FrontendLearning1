
感谢JavaScript Mastery大佬！学到了很多东西。<br>
原项目的github地址：https://github.com/adrianhajdin/gsap_macbook_landing.git<br>
本项目仅用于学习用途。<br>

下面是对这个小东西的介绍喵：<br>

### 介绍
这是个模仿JavaScript Mastery大佬gsap_macbook_landing的小项目喵。<br>
NavBar,Hero,ProductViewer以及Footer组件更多是按教程搬的，而剩余的组件做出了很多自己的调整。<br>
技术栈：React 19,Vite 8,Zustand,Three.js,GSAP/ScrollTrigger,CSS3,一点点TailwindCSS 4。<br>
大家有兴趣复刻的话可以翻翻我的note.md，也许能减少踩坑。<br>
### 运行
#### 运行环境
```
- Node.js 22.12+
- npm 10+
- 支持 WebGL 的现代浏览器，推荐 Chrome 或 Edge
```
#### 运行方法
在项目根目录打开终端，输入：
```
npm install
npm run dev
```
然后终端会出现一个网址，一般是这个：
```
http://localhost:5173/
```
在浏览器上运行就可以了喵。
### 亮点
#### 网页展示效果
1.在Hero处，利用Zustand得以跨组件改变Macbook的颜色与大小。<br>
2.在ProductViewer处，利用GSAP实现了苹果图标逐渐放大遮住视频的漂亮效果。<br>
3.在Performance处，利用GSAP和ScrollTrigger动画，使得图片可以随滚轮分开，展示中间的字体。<br>
4.在Features处，利用嵌套组件，同时控制模型旋转与文字图标的淡入。<br>
<img src="展示1.png" alt='1' ><img src="展示2.png" alt='2' ><img src="展示3.png" alt='3'>
#### 相对原作的改进
1.原作ProductViewer处首次进入会有14寸Macbook滑出问题，我在这里写了个duration解决。<br>
2.原作存在一定的卡顿问题，这里使用了懒加载的办法减轻。<br>
3.原作更多利用TailwindCSS进行编写，而我用CSS3遇到了class的重名问题，定义sectionRef解决<br>

### 待改进处
1.该网页并未实现完全的响应式，CSS写得较臃肿，还写得很死。<br>
2.工程化实现并不足。<br>
3.存在一定的排版细节问题。<br>
4.部分动画效果并不完美，如未实现Features部分小字的依次淡入效果。<br>


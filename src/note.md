
### debug日志喵：<br>
1.3DMacbook过小问题：<br>
调scale,注意canvas和主盒子高度,canvas样式自带内联style。<br>
2.3DMacbook显示遮挡：<br>
调fov<br>
3.scale的调整问题喵<br>
分清一下显示scale和实用scale,
有条件喵，不要按原作者那么写。建议统一。<br>
4.useMediaQuery:<br>
适配屏幕喵。体现下React的优越性，如果直接原生windows.innerwidth不能重新渲染会卡住。<br>
5.回弹不生效问题：<br>
OrbitControls抢事件喵。<br>
6.Macbook初始16寸飞出问题:<br>
设计一个新的duration,不要写死喵。<br>
然后整一个initial和判断，以及一个prev用useref抓取数据。保证永远不等喵。<br>
<mark>输出的可是布尔值喵！</mark>
7.用户酱找茬开F12导致动画出现两次以及一个超长pin-spacer问题喵：<br>
``` JS
useGSAP(()=>{
    
},[istablet])
```
会被神奇地控制两次。<br>
```JS
{ dependencies: [isTablet], revertOnUpdate: true }
```
这样才对喵。<br>
8.视频底边透亮缝隙问题:<br>
我的做法:clip-path裁一下？<br>
有经验的佬佬可以fork我的“解决视频重复实现并修复排版喵”版面瞅一瞅，当时还没那么石山。<br>
9.Performance字体图片动画不显示问题：<br>
我的opacity写错了……要是scroll的话，不能太靠下。<br>
10.gsap.to不显示问题：<br>
注意css设置初始样式。<br>
11.为什么features有两个return?<br>
因为你同时定义了两个组件喵，ModelScroll和Features,所以两个return。<br>
但是要注意，你的ModelScroll是Features的子组件,要放到那个Canvas里面，没必要再去export了。
12.“GSAP选择器部分使用全局CSS选择器问题喵”：<br>
板块多的话你的css名难免有重复的，你在底下html写个section,上面整个sectionRef,再trigger一下，你的GSAP就只控制当前section的东西了喵。<br>
分清groupRef和sectionRef,不是随随便便写个Ref就可以的喵，groupRef是Fiber的3D对象引用，sectionRef是搞模块的钩子，保险，两码事。<br>
对于Features这样套两个组件的情况，html里也要套两次喵，如下所示：
```JavaScript
const ModelScroll=({sectionRef})=>{}
    const Features = () => {
    const sectionRef = useRef(null);}
    return (
        <section id="features" ref={sectionRef}>
```
13.Features连续淡入的小问题喵:<br>
如果按常规写法，ScrollTrigger间start和end给的位置可能不够用。<br>
所以可以给end写个+=3000.简单粗暴的流出3000px用于动画展示喵。<br>
14.懒加载通用组件:<br>
如果你以极快的速度往下翻喵，可能会发现各种卡顿问题，如Showcase视频不播放，Features模型显示loading问题喵。<br>
因此我们需要引入懒加载通用组件喵。到地方了再加载，减小js内存，不然哪哪也弄不好喵。<br>
15.定位Features模型loading问题喵：<br>
这是个有点复杂的问题啊，很难写清楚。<br>
suspense写烂了，里面套了MacbookModel,Model里又套了个雷霆texture,然后又suspense渲染一遍，就炸了喵。<br>
分析问题喵：<br>
Features.jsx:
```JavaScript
useEffect(() => {
  featureSequence.forEach((feature) => {
    const v = document.createElement("video");
    Object.assign(v, {
      src: feature.videoPath,
      preload: "auto",
    });

    v.load();
  });
}, []);
````
这预加载了五个video，甚至连清理函数都没写。<br>
注意Macbook.jsx！它把setTexture写好了！<br>
这会导致useVideoTexture一直接受到新的video,Macbook暂停渲染，被一直Suspense。也就是说，同一个视频加载了两次。但浏览器只会用一个。<br>
分析得出这样的解决方案喵：必须删除预加载。<br>
同时调整了Macbook的“123”部分，这里负责屏幕表面。<br>
这里非常令人疑惑。<br>
按照gpt的说法，屏幕这里123的video是异步加载的，这里我们额外填东西，是为了在加载下一个视频时，保持上一个视频的播放？不然这个异步就会往Suspense的外层跑，就显示loading了喵。


渲染很乱，是这样的。
#### 奇奇怪怪的小知识喵：<br>
1.卡片渐变边框原理：<br>
```JavaScript
.apple-gradient::before{
  content: "";
  position: absolute;
  inset: 0;
  margin: -5px;                    /* 比卡片大 5px */
  border-radius: 24px;
  z-index: -1;                     /* 垫到卡片背后 */
  background: linear-gradient(91deg, #0096ff, #bb64ff, #f2416b, #eb7500);
}
```
即在后面垫一张渐变卡片喵，负margin与z-index实现。<br>
2.background控制小trick:<br>
background-clip:决定你的背景画到哪里喵。<br>




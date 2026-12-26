const scene=document.querySelector('#scene')
const place=(art,x,y,w)=>`<div style="left:${x}%;bottom:${y}%;width:${w}%">${art}</div>`
let art=''
for(const [x,y,w] of [[-3,64,15],[21,74,9],[72,71,12],[92,52,13],[28,24,7],[62,31,6]])art+=place(cloud(),x,y,w)
for(const [x,y] of [[6,54],[17,71],[34,81],[68,77],[87,67],[95,38],[31,36],[66,52],[25,56],[55,21],[69,26]])art+=place(icon('spark'),x,y,.85)
for(const [x,w,l] of [[-10,26,0],[6,19,1],[80,29,0],[70,20,1]])art+=place(hill(l),x,0,w)
for(const [x,w] of [[-2,10],[16,12],[24,7],[43,9],[49,6],[67,8],[88,11],[95,9]])art+=place(bush(),x,0,w)
art+=place('<div class="stem">'+icon('plant')+'</div>'+pipe(29),10,0,7.6)+place(pipe(21),90,0,6.6)
for(let i=0;i<3;i++)art+=place(icon('coin'),16+i*3.6,44,2.25)
for(let i=0;i<5;i++)art+=place(i===2?box:brick(),72+i*3.9,41,3.91)
art+=place(icon('coin'),80.6,51,2.25)+place(icon('mario'),70.6,19,7.5)
for(const x of [5,32,62,85])art+=place(icon('flower'),x,0,2.45)
scene.innerHTML=art
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
document.querySelectorAll('[data-text]').forEach(el=>el.innerHTML=letters(el.dataset.text))
const groups=[
  {
    "title": "儿童编程",
    "summary": "团队的主产品线，通过游戏化的设计，主打有趣和自主创作，让孩子在玩中体会编程的乐趣。",
    "items": [
      {
        "name": "超级赛车",
        "sprite": "mushroom",
        "intro": "一场赛车比赛，怎样才够刺激？让孩子当一回设计师，想出自己的赛道挑战。",
        "url": "https://rocket-ai-frontend.codemao.cn/course1"
      },
      {
        "name": "勇敢的探险家",
        "sprite": "star",
        "intro": "跟着探险家出发，下一站会遇到什么？让孩子来编一段冒险故事。",
        "url": "https://rocket-ai-frontend.codemao.cn/course2"
      },
      {
        "name": "柠檬火山大爆发",
        "sprite": "plant",
        "intro": "一颗柠檬也能变成火山？鼓励孩子大胆想象，创作自己的火山喷发场景。",
        "url": "https://rocket-ai-frontend.codemao.cn/course3"
      },
      {
        "name": "冰淇淋小店",
        "sprite": "flower",
        "intro": "开一家冰淇淋小店，让孩子为招牌冰淇淋设计新奇的口味和造型。",
        "url": "https://rocket-ai-frontend.codemao.cn/course4"
      }
    ]
  },
  {
    "title": "益智小游戏",
    "summary": "为儿童编程课设计的配套小游戏。10 分钟就能轻松玩一局。",
    "items": [
      {
        "name": "拼图",
        "sprite": "coin",
        "intro": "观察图案，试着把碎片拼成一幅完整的画。",
        "url": "https://rocket-ai-official-frontend.codemao.cn/guide?playType=puzzle&levelId=001&user_id=1994380605&courseId=17534&courseName=%E6%9F%A0%E6%AA%AC%E7%81%AB%E5%B1%B1%E5%A4%A7%E7%88%86%E5%8F%91&termId=992266&packageId=6092&packageName=%E5%B9%BC%E5%84%BF%E9%A1%B9%E7%9B%AE%E8%AF%BE%E5%8C%85"
      },
      {
        "name": "画画",
        "sprite": "flower",
        "intro": "打开互动画板，用线条和色彩画出自己的想法。",
        "url": "https://rocket-ai-official-frontend.codemao.cn/guide?playType=sketchpad&levelId=001&user_id=1994380605&courseId=17534&courseName=%E6%9F%A0%E6%AA%AC%E7%81%AB%E5%B1%B1%E5%A4%A7%E7%88%86%E5%8F%91&termId=992266&packageId=6092&packageName=%E5%B9%BC%E5%84%BF%E9%A1%B9%E7%9B%AE%E8%AF%BE%E5%8C%85"
      },
      {
        "name": "互动唱跳",
        "sprite": "mario",
        "intro": "跟着节奏，和屏幕里的角色一起跳舞。动作做对了，就会触发神奇的特效！",
        "url": "https://rocket-ai-official-frontend.codemao.cn/guide?playType=ktv&levelId=001&user_id=1994380605&courseId=17534&courseName=%E6%9F%A0%E6%AA%AC%E7%81%AB%E5%B1%B1%E5%A4%A7%E7%88%86%E5%8F%91&termId=992266&packageId=6092&packageName=%E5%B9%BC%E5%84%BF%E9%A1%B9%E7%9B%AE%E8%AF%BE%E5%8C%85"
      }
    ]
  },
  {
    "title": "绘本识字",
    "summary": "让孩子在剧情中通过各种互动来锻炼对字、语句的感知，并鼓励孩子输出和表达。",
    "items": [
      {
        "name": "绘本版 1.0",
        "sprite": "star",
        "intro": "一边读绘本，一边参与简单的互动，在故事情节中认识汉字、理解语句。",
        "url": "https://rocket-ai-official-frontend.codemao.cn/storybook?playType=storybook&unitId=001&user_id=1994380605&courseId=17532&courseName=%E7%BB%98%E6%9C%AC%E8%AF%86%E5%AD%97%E8%AF%BE&termId=992266&packageId=6092&packageName=%E5%B9%BC%E5%84%BF%E9%A1%B9%E7%9B%AE%E8%AF%BE%E5%8C%85"
      },
      {
        "name": "互动升级版",
        "sprite": "mushroom",
        "intro": "在绘本版 1.0 的基础上升级了互动玩法。",
        "filename": "第1课-盘古开天地-离线体验.html"
      }
    ]
  },
  {
    "title": "互动故事",
    "summary": "",
    "items": [
      {
        "name": "线上互动与实体创作联动",
        "sprite": "plant",
        "materials": [
          {
            "title": "年兽 · 线稿",
            "src": "cards/nian-line.png"
          },
          {
            "title": "年兽 · 上色版",
            "src": "cards/nian-color.png"
          },
          {
            "title": "村庄 · 线稿",
            "src": "cards/village-line.png"
          },
          {
            "title": "村庄 · 上色版",
            "src": "cards/village-color.png"
          }
        ],
        "intro": "孩子通过线上互动推动剧情，用配套的创作物料动手创作，再把作品带回故事里，形成自己的专属故事集。",
        "note": "处于demo阶段，主要体验玩法形式。建议用谷歌浏览器+科学上网",
        "url": "https://nian-story-classroom.blondecurry2048.chatgpt.site"
      }
    ]
  },
  {
    "title": "小红书小游戏",
    "summary": "",
    "items": [
      {
        "name": "东东 · 个人账号",
        "sprite": "coin",
        "intro": "我独立运营的小红书账号已有 2000 多位粉丝。以前主要分享产品经验，最近转向小游戏创作，持续发布用 Vibe Coding 做出的小游戏。",
        "image": "xiaohongshu.png",
        "posts": [
          {"cover":4,"title":"给朋友做1杯加蒜的可乐🥤，她超爱","hot":true},
          {"cover":0,"title":"20层蛋糕即将出炉🍰"},
          {"cover":1,"title":"这雪人咋回事？☃️"},
          {"cover":2,"title":"圣诞邮局营业，明信片写给谁呢？"},
          {"cover":3,"title":"送朋友的圣诞礼物是增高鞋垫🎁"}
        ]
      }
    ]
  }
]
const works=document.querySelector('#works')
groups.forEach(({title,summary,items},index)=>{
 const section=document.createElement('section')
 section.innerHTML=`<div class="world">${letters('WORLD 1-'+(index+1))}</div><h2>${icon('star')}<span></span>${icon('star')}</h2><p class="summary"></p><div class="cards"></div>`
 section.querySelector('span').textContent=title
 section.querySelector('.summary').textContent=summary
 const cards=section.querySelector('.cards')
 cards.dataset.count=items.length
 for(const {name,sprite,intro,url,note,filename,image,posts,materials} of items){
  const card=document.createElement('article')
  card.innerHTML=`<h3>${icon(sprite)}<span></span></h3><p></p>`
  card.querySelector('span').textContent=name
  card.querySelector('p').textContent=intro
  if(note){
   const tip=document.createElement('small')
   tip.textContent=note
   card.append(tip)
  }
  if(materials){
   section.id='story'
   card.append(storyMaterials(materials))
  }
  if(url || filename){
   const link=document.createElement('a')
   link.href=url || './pangu.html'
   link.target='_blank'
   link.rel='noopener noreferrer'
   link.textContent='玩一玩'
   link.setAttribute('aria-label','玩一玩《'+(filename?'盘古开天地':name)+'》（新标签页）')
   card.append(link)
  }else if(posts){
   section.id='account'
   const profile=document.createElement('div')
   profile.className='profile'
   profile.innerHTML='<span class="avatar"><img alt="" /></span><div><div class="account-info"><span>昵称 <b>东东</b></span><span>小红书号 <b>pmdongdong123</b></span></div></div>'
   profile.querySelector('img').src=image
   profile.lastChild.append(card.querySelector('p'))
   card.append(profile,postGallery(posts))
  }
  cards.append(card)
 }
 works.append(section)
})
function createViewer(id,titles,render){
 const viewer=document.createElement('dialog')
 viewer.className='viewer '+id+'-viewer'
 viewer.setAttribute('aria-labelledby',id+'-title')
 viewer.innerHTML=`<span class="slide"></span>
  <button type="button" aria-label="关闭大图" class="close">×</button>
  <div><button type="button" aria-label="上一张">‹</button>
  <b id="${id}-title" aria-live="polite"></b>
  <button type="button" aria-label="下一张">›</button></div>`
 document.body.append(viewer)
 let current=0
 function show(index){
  current=(index+titles.length)%titles.length
  render(viewer,viewer.querySelector('.slide'),current)
  viewer.querySelector('b').textContent=titles[current]
  if(!viewer.open)viewer.showModal()
 }
 const [close,prev,next]=viewer.querySelectorAll('button')
 close.onclick=()=>viewer.close()
 prev.onclick=()=>show(current-1)
 next.onclick=()=>show(current+1)
 viewer.onkeydown=e=>{
  if(e.key==='ArrowLeft')prev.onclick()
  if(e.key==='ArrowRight')next.onclick()
 }
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 return show
}
function storyMaterials(materials){
 const panel=document.createElement('div')
 panel.className='materials'
 panel.innerHTML=`<h4>配套识别卡<a href="cards/story-pack.zip" download="互动故事-配套识别卡.zip">全部下载（ZIP）</a></h4>
  <p>识别环节可选<b>「模拟识别」</b>，无需下载。<br>想要更沉浸的体验，建议下载卡片，或点击图片放大后拍照。拍照时请保留完整黑框。</p>
  <div class="sheets"></div>`
 const show=createViewer('sheet',materials.map(m=>m.title),(viewer,slide,i)=>{
  const img=new Image()
  img.alt=materials[i].title
  img.src=materials[i].src
  slide.replaceChildren(img)
 })
 materials.forEach(({title,src},i)=>{
  const item=document.createElement('div')
  item.innerHTML=`<button type="button" aria-haspopup="dialog"><img width="1400" height="1400"></button>
   <b></b><a><svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 1v9m-4-4 4 4 4-4M2 11v3h12v-3"/></svg>下载</a>`
  const zoom=item.querySelector('button')
  zoom.setAttribute('aria-label','放大查看'+title)
  zoom.onclick=()=>show(i)
  const img=item.querySelector('img')
  img.alt=title
  img.src=src
  item.querySelector('b').textContent=title
  const save=item.querySelector('a')
  save.href=src
  save.download=title.replace(' · ','-')+'.png'
  save.setAttribute('aria-label','下载'+title)
  panel.querySelector('.sheets').append(item)
 })
 return panel
}
function postGallery(posts){
 const gallery=document.createElement('div')
 gallery.className='gallery'
 const show=createViewer('post',posts.map(p=>p.title),(viewer,slide,i)=>{
  viewer.dataset.post=posts[i].cover
  slide.classList.add('cover')
 })
 posts.forEach(({title,cover,hot},i)=>{
  const post=document.createElement('button')
  post.type='button'
  post.dataset.post=cover
  post.setAttribute('aria-haspopup','dialog')
  post.setAttribute('aria-label',(hot?'热门帖子，':'')+'放大封面：'+title)
  post.innerHTML='<span class="cover"></span>'
  if(hot)post.insertAdjacentHTML('beforeend','<span class="hot-badge">HOT</span>')
  const caption=document.createElement('span')
  caption.className='caption'
  caption.textContent=title
  post.append(caption)
  post.onclick=()=>show(i)
  gallery.append(post)
 })
 return gallery
}
const sound=document.querySelector('#sound')
let audio,enabled=false
function renderSound(){
 sound.setAttribute('aria-pressed',enabled)
 sound.title=enabled?'关闭音效':'开启音效'
 sound.setAttribute('aria-label',sound.title)
 sound.innerHTML=svg(18,16,path('M1 5h3V4h2V2h2V1h1v14H8v-1H6v-2H4v-1H1Z'+(enabled?'M11 5h2v6h-2zM14 2h2v2h-2zM16 4h2v8h-2zM14 12h2v2h-2z':'M11 5h2v2h2V5h2v2h-2v2h2v2h-2V9h-2v2h-2V9h2V7h-2Z'),ink))
}
renderSound()
sound.onclick=()=>{
 audio??=new AudioContext()
 enabled=!enabled
 renderSound()
}
document.addEventListener('click',e=>{
 if(!enabled||!e.target.closest('button,a'))return
 const osc=audio.createOscillator(),vol=audio.createGain(),t=audio.currentTime
 osc.type='square'
 osc.frequency.setValueAtTime(650,t)
 osc.frequency.setValueAtTime(990,t+.055)
 vol.gain.setValueAtTime(.045,t)
 vol.gain.exponentialRampToValueAtTime(.001,t+.18)
 osc.connect(vol).connect(audio.destination)
 osc.start();osc.stop(t+.19)
})

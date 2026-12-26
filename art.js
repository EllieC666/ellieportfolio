// Low resolution tiles, scaled to the layout without interpolation.
const ink='#201d30', white='#fffef3', gold='#ffce29'
const svg=(w,h,content)=>`<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${content}</svg>`
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
const glyphs={
 4:[6,14,30,54,63,6,6],5:[63,63,48,62,3,63,62],
 E:[63,63,48,62,48,63,63],L:[48,48,48,48,48,63,63],I:[63,63,12,12,12,63,63],
 "'":[3,3,2,0,0,0,0],S:[31,63,48,30,3,63,62],P:[62,63,51,63,62,48,48],
 O:[30,63,51,51,51,63,30],R:[62,63,51,62,60,54,51],T:[63,63,12,12,12,12,12],
 F:[63,63,48,62,48,48,48],W:[51,51,51,63,63,63,18],D:[62,63,51,51,51,63,62],
 ' ':[0,0,0,0,0,0,0],'-':[0,0,0,63,0,0,0],1:[12,28,60,12,12,63,63],2:[62,63,3,30,48,63,63],3:[62,63,3,30,3,63,62]
}
function letters(str){
 let x=0,blocks=[]
 for(const l of str){
  const w=l==="'"?2:6
  glyphs[l].forEach((row,y)=>{
   for(let i=0;i<w;i++)if(row & 1<<i)blocks.push([x+w-i-1,y])
  })
  x+=w+1
 }
 const layer=(pad,down,color)=>blocks.map(([i,j])=>rect(i*4+2-pad,j*4+2-pad+down,4+2*pad,4+2*pad,color)).join('')
 const yellow=str==="ELLIE'S", small=str.startsWith('WORLD')
 return svg(x*4,35,small?layer(0,0,'#ce421f'):layer(2,3,ink)+layer(2,0,ink)+layer(0,2,yellow?'#ec7024':'#83bbec')+layer(0,0,yellow?gold:white))
}
const colors={k:ink,w:white,r:'#fe3a27',d:'#b71e23',b:'#1060d9',B:'#193a96',s:'#ffb679',h:'#6c3526',o:'#da661a',y:gold,l:'#fff57b',g:'#68d722',G:'#159334',a:'#b6fd40'}
const sprites={
 mushroom:`.....kkkkkk.....
...kkrrrrrrkk...
..krwwrrrrwwrk..
.krwwwrrrrwwwrk.
.krwwrrrrrrwwrk.
krrrrrwwwwrrrrrk
kwwrrwwwwwwrrwwk
kwwrrwwwwwwrrwwk
kwwdrrwwwwrrdwwk
krddkkkkkkkkddrk
kddkwwwwwwwwkddk
.kkwwkwwwwkwwkk.
..kwwkwwwwkwwk..
..kswwwwwwwwsk..
...kssssssssk...
....kkkkkkkk....`,
coin:`...kkkk...
..kyyyyk..
.kyllyyok.
.kylkoyok.
kylwkoyyok
kylwkoyyok
kylwkoyyok
kylwkoyyok
kyyokoyyok
.kyykoyok.
.kyyyyook.
..kyyyok..
...kkkk...`,
star:`.......kk.......
......kyyk......
......kyyk......
.....kyyyyk.....
kkkkklyyyyykkkkk
kyllyyyyyyyyyyyk
.kyyykyyyykyyyk.
..kyykyyyykyyk..
...kykyyyykyo...
...kyyyyyyyyk...
..kyyyyyyyyyok..
..kyyyykkyyyok..
..kyyok..kyyok..
..kyok....kyok..
..kk........kk..`,
mario:`......kkkkkk....kkk.
.....krrrrrrk..kwwwk
....krrrwwrrrkkkwwwk
....krrrrrrrrrrkwwwk
....khhhsskskkkkrrk.
...khshssskssskrrrk.
...khshhssskssskrk..
...khhsssskkkkkkbk..
....kkssssssskrbk...
...krrrbrrrrrbrrk..k
..krrrrrbrrrrrbbkkhk
.kwwwkrrbbbbbbybbkhk
.kwwwkbbbybbbbbBbkhk
..kkkbbbbbbbbBBBhkkk
..khkBbBBBbbBBBkk...
.khhhkBBkkkBBBk.....
.khhhkkk...kkk......
..khk...............
...k................`,
flower:`...kkk...
..kwwwk..
kkwwwwwkk
kwwyyywwk
kwwyyywwk
kkwwwwwkk
..kwwwk..
...kkk...
kk..k..kk
kgkkkkkgk
.kggkggk.
..kkkkk..`,
plant:`..kk......kk..
.kwwk....kwwk.
krkwwk..kwwkrk
krwkwwkkwwkwrk
krrrkwwwwkrrrk
krwwrkwwkrwwrk
.krrrdkkdrrrk.
..kkddddddkk..
....kkkkkk....
......kgk.....
.kkk..kgk.kkk.
.kggkkkgkkggk.
..kGggkgggGk..
...kkGkgGkk...
.....kkgk.....
......kgk.....`,
spark:`..w..
..w..
wwwww
..w..
..w..`
}
function icon(name){
 const rows=sprites[name].split('\n')
 return svg(rows[0].length,rows.length,rows.map((row,y)=>[...row].map((c,x)=>colors[c]?rect(x,y,1,1,colors[c]):'').join('')).join(''))
}
function brick(){
 let s=rect(0,0,16,16,ink)
 for(let y=0;y<16;y+=4)for(let x=y%8?-4:0;x<16;x+=8)
 s+=rect(x,y,7,3,'#d95721')+rect(x,y,7,1,'#ffab64')+rect(x,y+2,7,1,'#aa371c')
 return svg(16,16,s)
}
const box=svg(16,16,rect(0,0,16,16,ink)+rect(1,1,14,14,'#dd650e')+rect(1,1,13,13,'#fff48a')+rect(2,2,12,12,'#ffae13')+
[2,13].map(x=>rect(x,2,1,1,ink)+rect(x,13,1,1,ink)).join('')+
[1,0].map(i=>`<g transform="translate(${i} ${i})">`+path('M4 4h1V3h6v1h1v4h-2v1H9v1H7V8h1V7h2V5H6v2H4Z M7 11h2v2H7Z',i?ink:white)+'</g>').join(''))
function pipe(h){
 function piece(x,y,w,height){
 return rect(x,y,w,height,ink)+rect(x+1,y+1,w-2,height-2,'#159936')+rect(x+2,y+1,w-7,height-2,'#75d720')+rect(x+4,y+1,3,height-2,'#d2fc4e')+rect(x+w-5,y+1,2,height-2,'#08672c')+rect(x+w-8,y+1,1,height-2,'#359832')
 }
 return svg(24,h,piece(2,6,20,h-5)+piece(0,0,24,8)+rect(3,8,18,1,'#095d27'))
}
function cloud(){
 return svg(44,18,path('M0 10h2V8h4V5h3V4h4V2h3V0h9v2h3v2h2v3h5V6h4v2h2v2h3v5h-3v2H5v-1H2v-2H0Z','#abddff')+path('M0 10h2V8h4V5h3V4h4V2h3V0h9v2h3v2h2v3h5V6h4v2h2v2h3v2h-5v2h-7v-1h-4v2H14v-2h-4v1H4v-2H0Z','#fff'))
}
function hill(light){
 const green=light?'#93e747':'#36c963'
 let s=path('M0 40v-5h4v-5h4v-5h4v-5h4v-5h4v-5h4V5h4V2h4V0h8v2h4v3h4v5h4v5h4v5h4v5h4v5h4v5h4v5Z',ink)
 s+=path('M2 40v-4h4v-5h4v-5h4v-5h4v-5h4v-5h4V6h4V3h3V1h6v2h4v3h3v5h4v5h4v5h4v5h4v5h4v5h4v4Z',green)
 s+=path('M38 3h5v3h3v5h4v5h4v5h4v5h4v5h4v5h4v4H50v-7h-3v-7h-2v-7h-2v-7h-2V7h-3Z',light?'#61c736':'#18a854')
 for(const [x,y] of [[31,9],[24,20],[39,28],[16,33]]) s+=rect(x,y,2,4,'#227936')+rect(x+3,y+3,2,3,'#227936')
 return svg(72,40,s)
}
function bush(){
 const d='M0 18v-5h2v-3h4V7h6v2h2V5h3V2h3V0h8v2h3v3h2v4h3V7h6v2h3v3h3v6Z'
 return svg(48,18,path(d,ink)+[1,3,11].map((y,i)=>`<g transform="translate(1 ${y}) scale(.96 1)">`+path(d,['#c2fb44','#6ed625','#26ad34'][i])+'</g>').join(''))
}

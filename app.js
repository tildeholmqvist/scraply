// Scraply – your life, edited
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rng(seed){let t=seed>>>0;return()=>{t+=0x6D2B79F5;let r=Math.imul(t^t>>>15,1|t);r^=r+Math.imul(r^r>>>7,61|r);return((r^r>>>14)>>>0)/4294967296}}
function wavy(w,h,amp=10,step=34){const p=[],n=v=>v.toFixed(1),b=(t,len)=>amp*Math.sin(t/len*Math.PI*2*Math.round(len/step));
  for(let x=0;x<=w;x+=4)p.push(`${n(x)}px ${n(amp+b(x,w))}px`);for(let y=0;y<=h;y+=4)p.push(`${n(w-amp-b(y,h))}px ${n(y)}px`);
  for(let x=w;x>=0;x-=4)p.push(`${n(x)}px ${n(h-amp-b(x,w))}px`);for(let y=h;y>=0;y-=4)p.push(`${n(amp+b(y,h))}px ${n(y)}px`);return `polygon(${p.join(',')})`}
function torn(seed,amp=2.6){const r=rng(seed),p=[];const e=(n,f)=>{for(let i=0;i<=n;i++)p.push(f(i/n*100,(r()*amp).toFixed(2)))};
  e(22,(t,j)=>`${t}% ${j}%`);e(16,(t,j)=>`${100-j}% ${t}%`);e(22,(t,j)=>`${100-t}% ${100-j}%`);e(16,(t,j)=>`${j}% ${100-t}%`);return `polygon(${p.join(',')})`}
const cutClip=seed=>{const r=rng(seed),j=()=>(r()*7).toFixed(1);return `polygon(${j()}% ${j()}%,${(100-r()*5).toFixed(1)}% ${j()}%,100% ${(40+r()*20).toFixed(1)}%,${(100-r()*7).toFixed(1)}% ${(100-r()*6).toFixed(1)}%,${(r()*6).toFixed(1)}% 100%,0 ${(45+r()*15).toFixed(1)}%)`};

/* =============== PAPER =============== */
const uri=s=>`url('data:image/svg+xml,${encodeURIComponent(s).replace(/'/g,'%27')}')`;
const ging=(c,a='#fff',n=14)=>`repeating-linear-gradient(0deg,${c}80 0 ${n}px,transparent ${n}px ${2*n}px),repeating-linear-gradient(90deg,${c}80 0 ${n}px,${a} ${n}px ${2*n}px)`;
const stripe=(a,b,n=26)=>`repeating-linear-gradient(90deg,${a} 0 ${n}px,${b} ${n}px ${2*n}px)`;
const dots=(d,b,s=26,r=4)=>`${b} radial-gradient(${d} ${r}px,transparent ${r+.5}px) 0 0/${s}px ${s}px`;
const news=uri(`<svg xmlns="http://www.w3.org/2000/svg" width="150" height="110"><rect width="150" height="110" fill="#efebe3"/><rect x="6" y="6" width="64" height="9" fill="#55504a"/><g fill="#8f897f">${Array.from({length:10},(_,i)=>`<rect x="6" y="${22+i*8.5}" width="${62-(i%3)*6}" height="2.6"/><rect x="80" y="${6+i*10}" width="${62-(i%4)*5}" height="2.6"/>`).join('')}</g></svg>`);
const leo=uri(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" fill="#d9a35f"/>${[[20,22,12,9,20],[70,16,10,8,-30],[100,60,12,9,40],[40,70,13,10,-10],[86,104,11,8,15],[12,104,9,7,30],[62,48,7,6,0]].map(([x,y,a,b,r])=>`<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#3a2414"/><ellipse cx="${x}" cy="${y}" rx="${a-4}" ry="${b-3.5}" fill="#b0783a"/></g>`).join('')}</svg>`);
const zebra=uri(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="#fff"/><g fill="#141113"><path d="M0 8Q40-4 70 14T160 6V22Q120 30 90 22T0 26Z"/><path d="M-10 52Q30 38 60 58Q90 76 120 50Q140 40 170 54V66Q140 60 118 72Q86 92 58 72Q30 54-10 68Z"/><path d="M0 100Q24 92 44 106Q60 116 40 120Q20 122 0 116Z"/><path d="M70 104Q110 88 160 108V122Q120 108 96 122Q76 132 70 118Z"/><path d="M-6 146Q40 132 80 150Q120 166 166 142V160H-6Z"/></g></svg>`);
const hearts=uri(`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"><rect width="60" height="60" fill="#FFD7E7"/><g fill="#C4122F"><path d="M15 24C8 19 5 15 5 11c0-3 2-5 5-5 2 0 4 1 5 3 1-2 3-3 5-3 3 0 5 2 5 5 0 4-3 8-10 13Z"/><path d="M45 54C38 49 35 45 35 41c0-3 2-5 5-5 2 0 4 1 5 3 1-2 3-3 5-3 3 0 5 2 5 5 0 4-3 8-10 13Z"/></g></svg>`);
const flowers=uri(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#cfe0f5"/>${[[16,16],[48,48]].map(([x,y])=>`<g fill="#fff">${[0,72,144,216,288].map(a=>`<circle cx="${x+6*Math.cos(a*Math.PI/180)}" cy="${y+6*Math.sin(a*Math.PI/180)}" r="4.6"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="3" fill="#f7c948"/>`).join('')}<circle cx="48" cy="14" r="2" fill="#fff"/><circle cx="14" cy="48" r="2" fill="#fff"/></svg>`);
const marble=uri(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><filter id="m"><feTurbulence type="fractalNoise" baseFrequency=".008 .02" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .55 0 0 0 0 .52 0 0 0 0 .5 1.6 0 0 0 -.5"/></filter><rect width="300" height="300" fill="#f7f5f2"/><rect width="300" height="300" filter="url(#m)" opacity=".6"/></svg>`);
const BG={
  white:['White','#fff'],cotton:['Cotton candy','#FFD7E7'],lemon:['Lemon soda','#FFFDE9'],butter:['Butter','#f7e27e'],sky:['Sky','#cfe6f7'],matcha:['Matcha','#c9d8a6'],lilac:['Lilac','#e3d5f5'],red:['Cherry red','#C4122F'],cherry:['Cherry cola','#47131C'],black:['Black','#141113'],
  gred:['Red gingham',ging('#C4122F')],gpink:['Pink gingham',ging('#ff7aa5')],gblue:['Blue gingham',ging('#3d6fd1')],ggreen:['Green gingham',ging('#5b8a3c')],gblack:['Black gingham',ging('#141113')],
  str_cp:['Cherry stripes',stripe('#47131C','#FFD7E7')],str_rw:['Candy stripes',stripe('#C4122F','#fff',22)],str_bc:['Riviera stripes',stripe('#1f4fa3','#fbf6ea',20)],str_gp:['Green & pink',stripe('#2f7a4d','#FFD7E7',24)],str_bw:['Pinstripe','repeating-linear-gradient(90deg,#141113 0 2px,#fff 2px 16px)'],
  dot_pw:['Pink dots',dots('#ff7aa5','#fff')],dot_wr:['Red polka',dots('#fff','#C4122F',30,6)],dot_bw:['Black dots',dots('#141113','#fff',22,3)],
  grid:['Grid','repeating-linear-gradient(0deg,transparent 0 23px,#c3cfdb 23px 24px),repeating-linear-gradient(90deg,#f9f9f7 0 23px,#c3cfdb 23px 24px)'],
  lined:['Lined','linear-gradient(90deg,transparent 58px,#e0525288 58px 60px,transparent 60px),repeating-linear-gradient(#fbfaf6 0 33px,#a9bfd6 33px 34px)'],
  news:['Newsprint',`${news} 0 0/150px 110px`],kraft:['Kraft','#c3a27a radial-gradient(#00000010 1px,transparent 1.5px) 0 0/6px 6px'],
  leopard:['Leopard',`${leo} 0 0/120px 120px`],zebra:['Zebra',`${zebra} 0 0/160px 160px`],
  checker_pw:['Pink checker','repeating-conic-gradient(#ff9fc0 0 25%,#fff 0 50%) 0 0/56px 56px'],checker_bw:['Checkerboard','repeating-conic-gradient(#141113 0 25%,#fff 0 50%) 0 0/56px 56px'],
  harlequin:['Harlequin',`${uri('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="90"><rect width="60" height="90" fill="#f4eee4"/><path d="M30 0 60 45 30 90 0 45Z" fill="#141113"/></svg>')} 0 0/60px 90px`],
  hearts:['Hearts',`${hearts} 0 0/60px 60px`],flowers:['Ditsy floral',`${flowers} 0 0/64px 64px`],
  glitter:['Pink glitter','radial-gradient(#fff 1px,transparent 1.6px) 0 0/9px 9px,radial-gradient(#e8a1b8 1.4px,transparent 2px) 4px 5px/13px 13px,#ffc4d8'],
  chrome:['Chrome','linear-gradient(160deg,#f4f5f7 0%,#b9bdc4 25%,#fdfdfd 45%,#8f949c 70%,#e9ebee 100%)'],
  marble:['Marble',`${marble} 0 0/300px 300px`],
  dalmatian:['Dalmatian',`${uri('<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140"><rect width="140" height="140" fill="#fbfaf8"/><g fill="#0f0d0e"><ellipse cx="22" cy="26" rx="11" ry="8" transform="rotate(20 22 26)"/><ellipse cx="88" cy="18" rx="7" ry="6"/><ellipse cx="60" cy="64" rx="13" ry="9" transform="rotate(-30 60 64)"/><ellipse cx="118" cy="76" rx="9" ry="7"/><ellipse cx="24" cy="104" rx="8" ry="10"/><ellipse cx="90" cy="118" rx="12" ry="7" transform="rotate(15 90 118)"/><circle cx="128" cy="128" r="4"/><circle cx="44" cy="128" r="3"/></g></svg>')} 0 0/140px 140px`],
  denim:['Denim','repeating-linear-gradient(45deg,#ffffff12 0 2px,transparent 2px 5px),repeating-linear-gradient(-45deg,#00000014 0 1px,transparent 1px 4px),#3e5f8e'],
  glitter_s:['Silver glitter','radial-gradient(#fff 1px,transparent 1.6px) 0 0/6px 6px,radial-gradient(#7d828c 1px,transparent 1.6px) 3px 2px/7px 7px,#c9ccd3'],
  glitter_g:['Gold glitter','radial-gradient(#fff6c8 1px,transparent 1.6px) 0 0/6px 6px,radial-gradient(#8a6a2a 1px,transparent 1.6px) 3px 2px/7px 7px,#d8b45a'],
  tartan:['Tartan','repeating-linear-gradient(90deg,#1f3a2e66 0 14px,transparent 14px 28px,#f7e27e55 28px 31px,transparent 31px 56px),repeating-linear-gradient(0deg,#1f3a2e66 0 14px,transparent 14px 28px,#f7e27e55 28px 31px,transparent 31px 56px),#b3122a'],
  polka_navy:['Navy polka',dots('#fff','#1f3460',28,4)],pin_navy:['Navy pinstripe','repeating-linear-gradient(90deg,#f4efe6 0 1.5px,transparent 1.5px 18px),#1f3460'],
  sage:['Sage','#c4cfb2'],bordeaux:['Bordeaux','#5c1424'],choco:['Chocolate','#4a2c21'],
  linen:['Linen',`${uri('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9 .25" numOctaves="2"/><feColorMatrix values="0 0 0 0 .4 0 0 0 0 .35 0 0 0 0 .3 0 0 0 .22 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>')} 0 0/200px 200px,#ece4d6`],
  cork:['Cork board',`${uri('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .2 0 0 0 0 .1 0 0 0 1.4 -.55"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>')} 0 0/200px 200px,#c4956a`],
  mat:['Cutting mat','linear-gradient(#ffffff22 1px,transparent 1px) 0 0/30px 30px,linear-gradient(90deg,#ffffff22 1px,transparent 1px) 0 0/30px 30px,linear-gradient(#ffffff55 1.5px,transparent 1.5px) 0 0/150px 150px,linear-gradient(90deg,#ffffff55 1.5px,transparent 1.5px) 0 0/150px 150px,#2f6b4f'],
  dotgrid:['Dot grid','radial-gradient(#b9b4ad 1.3px,transparent 1.7px) 0 0/22px 22px,#fbfaf7'],
  crumpled:['Crumpled paper',`${uri('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><filter id="c"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="7"/><feDiffuseLighting lighting-color="#fff" surfaceScale="4"><feDistantLight azimuth="45" elevation="50"/></feDiffuseLighting></filter><rect width="100%" height="100%" filter="url(#c)" opacity=".55"/></svg>')} 0 0/400px 400px,#f1eee9`],
  holo:['Holographic','linear-gradient(125deg,#ffd1f0,#c7f0ff 25%,#fff3c4 45%,#d6c9ff 65%,#c7ffe6 85%,#ffd1f0)'],
  velvet:['Velvet','radial-gradient(ellipse at 30% 20%,#b3122a,#5c0a17 75%)'],
  checker_blue:['Blue checker','repeating-conic-gradient(#a9c4e6 0 25%,#f4efe6 0 50%) 0 0/70px 70px'],checker_orange:['Orange checker','repeating-conic-gradient(#ff8a3c 0 25%,#fff 0 50%) 0 0/56px 56px'],
  checker_green:['Green checker','repeating-conic-gradient(#5fa35a 0 25%,#fff 0 50%) 0 0/56px 56px'],checker_red:['Red checker','repeating-conic-gradient(#d8283f 0 25%,#ffd1dc 0 50%) 0 0/56px 56px'],
  candy_wide:['Red & pink stripes','repeating-linear-gradient(90deg,#d8283f 0 34px,#f6a9c2 34px 68px)'],wine_stripe:['Wine stripes','repeating-linear-gradient(90deg,#7a0f22 0 26px,#d9758e 26px 52px)'],
  airmail:['Airmail border','linear-gradient(#fbf6ea,#fbf6ea) 34px 34px/calc(100% - 68px) calc(100% - 68px) no-repeat,repeating-linear-gradient(45deg,#d8283f 0 22px,#fbf6ea 22px 44px,#1f4fa3 44px 66px,#fbf6ea 66px 88px)'],
  love_border:['Love border','linear-gradient(#fbe9ee,#fbe9ee) 34px 34px/calc(100% - 68px) calc(100% - 68px) no-repeat,repeating-linear-gradient(45deg,#b3122a 0 18px,#fbe9ee 18px 36px)'],
  stripe_frame:['Striped frame','linear-gradient(#fff,#fff) 40px 40px/calc(100% - 80px) calc(100% - 80px) no-repeat,repeating-linear-gradient(90deg,#f6a9c2 0 14px,#fff 14px 28px)'],
  blush:['Blush','#f6e7e3'],ivory:['Ivory',`${uri('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .45 0 0 0 0 .4 0 0 0 .12 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>')} 0 0/200px 200px,#fbf7f0`],
  cobalt:['Cobalt','#1d3fd8'],yellow:['Electric yellow','#ffe600'],orange:['Tangerine','#ff6a13'],lime:['Acid lime','#c6f432'],hotpink:['Hot pink','#ff3d8b'],lilac2:['Lavender','#c9b6ff'],
  rings:['Psychedelic','repeating-radial-gradient(circle at 50% 50%,#1d3fd8 0 22px,#f4efe6 22px 44px,#ff3d8b 44px 66px,#f4efe6 66px 88px)'],
  sunburst:['Sunburst','repeating-conic-gradient(from 0deg at 50% 50%,#ffe600 0 9deg,#ff6a13 9deg 18deg)'],
  halftone:['Halftone','#ffe600 radial-gradient(#ff3d8b 30%,transparent 33%) 0 0/14px 14px'],
  halfblue:['Blue halftone','#f4efe6 radial-gradient(#1d3fd8 34%,transparent 37%) 0 0/12px 12px'],
  wavy:['Wavy',`${uri('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="40"><rect width="80" height="40" fill="#c9b6ff"/><path d="M0 20q10-12 20 0t20 0 20 0 20 0" stroke="#0f0d0e" stroke-width="6" fill="none"/></svg>')} 0 0/80px 40px`],
  riso:['Riso pink',`#ff73b3 ${uri('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2"/><feColorMatrix values="0 0 0 0 .1 0 0 0 0 0 0 0 0 0 .2 0 0 0 .35 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>')} 0 0/160px 160px`]
};

const TEX=[
 {bg:'repeating-linear-gradient(45deg,#ffffff14 0 2px,transparent 2px 5px),#3e5f8e',fg:'#f4efe6',k:'st'},
 {bg:'radial-gradient(#fff8 1px,transparent 1.6px) 0 0/5px 5px,radial-gradient(#8a6a2a66 1px,transparent 1.6px) 2px 3px/6px 6px,#d8b45a',fg:'#2a1d08'},
 {bg:'radial-gradient(#fff 1px,transparent 1.6px) 0 0/5px 5px,radial-gradient(#6f747e 1px,transparent 1.6px) 2px 3px/6px 6px,#c9ccd3',fg:'#0f0d0e'},
 {bg:'radial-gradient(#fff 1.6px,transparent 2.1px) 0 0/9px 9px,#1f3460',fg:'#fff'},
 {bg:'repeating-linear-gradient(90deg,#1f3a2e55 0 8px,transparent 8px 16px,#f7e27e66 16px 18px,transparent 18px 30px),repeating-linear-gradient(0deg,#1f3a2e55 0 8px,transparent 8px 16px,#f7e27e66 16px 18px,transparent 18px 30px),#b3122a',fg:'#fff'},
 {bg:'radial-gradient(#C4122F 3px,transparent 3.5px) 0 0/14px 14px,#fbf6ea',fg:'#0f0d0e'},
 {bg:'repeating-linear-gradient(90deg,#F6D9DF 0 6px,#fff 6px 12px)',fg:'#C4122F'},
 {bg:`${news} 0 0/150px 110px`,fg:'#0f0d0e'},{bg:'#c3a27a',fg:'#2a1d08'},
 {bg:'linear-gradient(160deg,#f4f5f7,#b9bdc4 35%,#fdfdfd 50%,#8f949c 75%,#e9ebee)',fg:'#0f0d0e'},
 {bg:'radial-gradient(ellipse at 30% 20%,#b3122a,#5c0a17 75%)',fg:'#F6D9DF'},
 {bg:'repeating-linear-gradient(60deg,#2f8f8f 0 3px,#3aa3a3 3px 6px)',fg:'#fff',k:'st'},
 {bg:'#fff',fg:'#1f3460'},{bg:'#0f0d0e',fg:'#fff'},{bg:'#F6D9DF',fg:'#5c1424'},{bg:'#f7e27e',fg:'#0f0d0e'}];
const MONO=[{bg:'#fff',fg:'#0f0d0e'},{bg:'#0f0d0e',fg:'#fff'},{bg:`${news} 0 0/150px 110px`,fg:'#0f0d0e'},{bg:'#efebe3',fg:'#0f0d0e'},{bg:'#d9d6d2',fg:'#0f0d0e'},{bg:'#fff',fg:'#C4122F'}];
const PAPERS=['cotton','lemon','checker_blue','candy_wide','denim','glitter_s','tartan','cork','crumpled','halftone','rings','sunburst','cobalt','yellow','lime','news','grid','lined','kraft','gred','gpink','str_cp','str_bc','leopard','zebra','hearts','flowers','checker_pw','dot_wr','glitter','cotton'];

/* =============== STICKERS =============== */
const STK={};
const S_=(k,cat,tags,w,svg)=>STK[k]={cat,tags,w,svg};
const sv=(vb,b)=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const STAR='M50 4 63 36 97 38 70 60 80 95 50 75 20 95 30 60 3 38 37 36Z',STARI='M50 15 60 41 87 42 66 58 74 85 50 69 26 85 34 58 13 42 40 41Z';
const HEART='M50 88C20 66 4 48 4 28 4 14 15 4 28 4c10 0 18 6 22 14C54 10 62 4 72 4c13 0 24 10 24 24 0 20-16 38-46 60Z';
const TAPE='M4 6 9 2 15 7 21 3H180L186 7 192 2 196 8V42L190 47 184 43 178 48H22L16 44 10 48 4 43Z';
const burst=(n,r1,r2,cx=50,cy=50)=>Array.from({length:n*2},(_,i)=>{const a=Math.PI*i/n,r=i%2?r2:r1;return `${(cx+r*Math.cos(a)).toFixed(1)},${(cy+r*Math.sin(a)).toFixed(1)}`}).join(' ');
const perf=(w,h,r,st)=>{let c='';for(let x=st/2;x<w;x+=st)c+=`<circle cx="${x}" cy="0" r="${r}"/><circle cx="${x}" cy="${h}" r="${r}"/>`;for(let y=st/2;y<h;y+=st)c+=`<circle cx="0" cy="${y}" r="${r}"/><circle cx="${w}" cy="${y}" r="${r}"/>`;return c};
const balloon=(id,a,b,c)=>`<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs>`;
const D='stroke="#141113" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"';

/* party */
S_('disco','party','disco ball mirror party glam',150,sv('0 0 100 104',`<defs><clipPath id="dcp"><circle cx="50" cy="54" r="46"/></clipPath><pattern id="dpt" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#55565c"/><rect x=".8" y=".8" width="6.4" height="6.4" fill="#d9dae0"/><rect x="1" y="1" width="3" height="3" fill="#fff" opacity=".55"/></pattern><radialGradient id="dsh" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient></defs><path d="M50 0V8" stroke="#999" stroke-width="1.5"/><g clip-path="url(#dcp)"><rect width="100" height="104" fill="url(#dpt)"/><rect width="100" height="104" fill="url(#dsh)"/></g><path d="M30 30l4 4-4 4-4-4zM70 70l3 3-3 3-3-3z" fill="#fff"/>`));
S_('balloon_pink','party','balloon pink birthday',110,sv('0 0 80 130',balloon('bp','#ffe3ee','#f48fb6','#c8507f')+`<ellipse cx="40" cy="42" rx="34" ry="40" fill="url(#bp)"/><path d="M36 82h8l-4 6Z" fill="#c8507f"/><path d="M40 88q-8 14 2 24t-2 18" stroke="#999" stroke-width="1.5" fill="none"/>`));
S_('balloon_silver','party','balloon silver chrome birthday',110,sv('0 0 80 130',balloon('bs','#ffffff','#c5c8cf','#7b8089')+`<ellipse cx="40" cy="42" rx="34" ry="40" fill="url(#bs)"/><path d="M36 82h8l-4 6Z" fill="#7b8089"/><path d="M40 88q-8 14 2 24t-2 18" stroke="#999" stroke-width="1.5" fill="none"/>`));
S_('balloons','party','balloons bunch birthday party',180,sv('0 0 140 170',balloon('b1','#ffe3ee','#f48fb6','#c8507f')+balloon('b2','#ffffff','#c5c8cf','#7b8089')+balloon('b3','#ff8f8f','#d81f35','#8f0d1f')+`<path d="M38 74Q60 120 70 168M70 60Q70 120 70 168M104 76Q80 120 70 168" stroke="#999" stroke-width="1.3" fill="none"/><ellipse cx="38" cy="42" rx="30" ry="35" fill="url(#b1)"/><ellipse cx="104" cy="44" rx="30" ry="35" fill="url(#b2)"/><ellipse cx="70" cy="30" rx="30" ry="34" fill="url(#b3)"/>`));
S_('cake','party','vintage heart cake birthday lambeth piped',190,sv('0 0 140 130',`<ellipse cx="70" cy="118" rx="64" ry="9" fill="#e8e3df"/><g transform="translate(20 16)"><path d="${HEART}" fill="#fff3f5"/><path d="${HEART}" fill="none" stroke="#f4b3c4" stroke-width="10" stroke-dasharray=".1 9" stroke-linecap="round"/><path d="${HEART}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray=".1 9" stroke-linecap="round" transform="translate(50 46) scale(.78) translate(-50 -46)"/></g><text x="70" y="64" text-anchor="middle" font-family="Mrs Saint Delafield,cursive" font-size="24" fill="#B0102A">happy bday</text><g fill="#B0102A"><circle cx="44" cy="30" r="6"/><circle cx="96" cy="30" r="6"/></g><path d="M44 24Q46 16 52 14M96 24Q98 16 104 14" stroke="#3d5a2a" stroke-width="2" fill="none"/><circle cx="42" cy="28" r="1.8" fill="#fff" opacity=".6"/><circle cx="94" cy="28" r="1.8" fill="#fff" opacity=".6"/>`));
S_('bunting','party','bunting flags garland party',280,sv('0 0 260 70',`<path d="M0 8Q130 44 260 8" stroke="#8a7d6b" stroke-width="2" fill="none"/>${[[20,12,'#C4122F'],[60,22,'#FFD7E7'],[100,27,'#f7e27e'],[140,27,'#cfe6f7'],[180,22,'#c9d8a6'],[220,12,'#ff8fb1']].map(([x,y,c])=>`<path d="M${x-16} ${y}L${x+16} ${y}L${x} ${y+38}Z" fill="${c}" stroke="#0002"/>`).join('')}`));
S_('confetti','party','confetti sprinkles party',180,sv('0 0 140 100',[[10,20,'#C4122F',20],[30,60,'#f7e27e',-30],[54,14,'#ff8fb1',50],[70,70,'#3d6fd1',10],[90,30,'#c9d8a6',-40],[110,80,'#C4122F',30],[126,22,'#ff8fb1',-15],[20,88,'#3d6fd1',60],[60,44,'#141113',20],[100,56,'#f7e27e',70]].map(([x,y,c,r],i)=>i%3?`<rect x="${x}" y="${y}" width="10" height="5" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`:`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`).join('')));
S_('flute','party','champagne glass cheers drink',80,sv('0 0 50 130',`<path d="M12 6H38L35 60Q25 72 15 60Z" fill="#fff" fill-opacity=".5" stroke="#bbb" stroke-width="2"/><path d="M13.5 24H36.5L34.5 58Q25 68 15.5 58Z" fill="#f3d27a"/>${[[22,44],[28,36],[25,52],[30,48]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}<path d="M25 68V118" stroke="#ccc" stroke-width="3"/><ellipse cx="25" cy="122" rx="15" ry="4" fill="#ddd"/>`));
S_('cheers','party','cheers champagne toast celebrate',170,sv('0 0 140 130',`<g transform="rotate(-14 50 70)"><path d="M32 6H58L55 60Q45 72 35 60Z" fill="#fff" fill-opacity=".5" stroke="#bbb" stroke-width="2"/><path d="M33.5 24H56.5L54.5 58Q45 68 35.5 58Z" fill="#f3d27a"/><path d="M45 68V118" stroke="#ccc" stroke-width="3"/><ellipse cx="45" cy="122" rx="15" ry="4" fill="#ddd"/></g><g transform="rotate(14 90 70)"><path d="M72 6H98L95 60Q85 72 75 60Z" fill="#fff" fill-opacity=".5" stroke="#bbb" stroke-width="2"/><path d="M73.5 24H96.5L94.5 58Q85 68 75.5 58Z" fill="#f3b0c4"/><path d="M85 68V118" stroke="#ccc" stroke-width="3"/><ellipse cx="85" cy="122" rx="15" ry="4" fill="#ddd"/></g><path d="M66 4l2-6M60 6l-4-5M72 6l5-4" stroke="#f7c948" stroke-width="2.5" stroke-linecap="round"/>`));
S_('sparkler','party','sparkler firework sparkle new year',120,sv('0 0 100 100',`<g stroke="#f7c948" stroke-width="3" stroke-linecap="round">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,r1=10,r2=i%2?30:44;return `<path d="M${50+r1*Math.cos(a)} ${50+r1*Math.sin(a)}L${50+r2*Math.cos(a)} ${50+r2*Math.sin(a)}"/>`}).join('')}</g><circle cx="50" cy="50" r="8" fill="#fff6c8"/>`));
/* love */
S_('heart_felt','love','felt heart stitched love red',100,sv('0 0 100 92',`<path d="${HEART}" fill="#a8222b" stroke="#6f1a20" stroke-width="3"/><path d="M50 77C26 59 14 45 14 29c0-9 7-16 15-16 8 0 14 6 21 15 7-9 13-15 21-15 8 0 15 7 15 16 0 16-12 30-36 48Z" fill="none" stroke="#f4e3d0" stroke-width="1.8" stroke-dasharray="3.5 3"/>`));
S_('star_felt','love','felt star stitched red',110,sv('0 0 100 100',`<path d="${STAR}" fill="#a8222b" stroke="#6f1a20" stroke-width="3" stroke-linejoin="round"/><path d="${STARI}" fill="none" stroke="#f4e3d0" stroke-width="1.8" stroke-dasharray="3.5 3" stroke-linejoin="round"/>`));
S_('lips','love','lips kiss lipstick red',160,sv('0 0 120 62',`<path d="M4 30C20 20 34 6 48 10c6 2 9 6 12 6s6-4 12-6c14-4 28 10 44 20-16 2-36 0-56 2-20-2-40 0-56-2Z" fill="#a90f26"/><path d="M4 30c16 4 36 4 56 4s40 0 56-4C102 46 84 58 60 58S18 46 4 30Z" fill="#c8172f"/><path d="M30 44c10 4 24 6 36 4" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 16c4-1 6 0 8 2" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/>`));
S_('envelope','love','envelope letter mail love note',160,sv('0 0 130 90',`<rect x="3" y="3" width="124" height="84" rx="4" fill="#f6efe2" stroke="#d9cdb8" stroke-width="2"/><path d="M3 6 65 52 127 6" fill="#efe5d2" stroke="#d9cdb8" stroke-width="2"/><path d="M3 87 50 46M127 87 80 46" stroke="#d9cdb8" stroke-width="2"/><circle cx="65" cy="52" r="13" fill="#b3122a"/><path d="M65 60c-6-4-8-7-8-10 0-2 2-4 4-4 2 0 3 1 4 3 1-2 2-3 4-3 2 0 4 2 4 4 0 3-2 6-8 10Z" fill="#7d0b1c"/>`));
S_('rose','love','rose flower red romance',100,sv('0 0 80 130',`<path d="M40 60Q38 100 42 128" stroke="#3d6b2e" stroke-width="4" fill="none"/><path d="M40 92Q22 80 14 90 26 100 40 92ZM41 106Q58 96 66 104 54 114 41 106Z" fill="#4e8a3a"/><circle cx="40" cy="36" r="26" fill="#b3122a"/><path d="M40 24c-8 0-12 6-10 12 2 6 10 8 14 4 4-4 2-10-2-10M26 30c-6 10 0 24 14 26 12 0 20-10 18-20M52 18c8 6 10 16 6 24" stroke="#7d0b1c" stroke-width="2.5" fill="none" stroke-linecap="round"/>`));
S_('locket','love','locket heart gold necklace',100,sv('0 0 90 110',`<path d="M10 0Q45 40 80 0" stroke="#c9a64a" stroke-width="2" stroke-dasharray="3 2" fill="none"/><g transform="translate(10 30) scale(.7)"><path d="${HEART}" fill="#e6c25a" stroke="#a8862e" stroke-width="4"/><path d="M50 74C30 58 20 46 20 32" stroke="#fff6c8" stroke-width="4" fill="none" opacity=".7"/></g>`));
S_('heart_glitter','love','heart glitter pink sparkle',100,sv('0 0 100 92',`<defs><pattern id="hgp" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#ff7aa5"/><circle cx="1.5" cy="1.5" r="1.1" fill="#fff" opacity=".8"/><circle cx="4.5" cy="4" r=".8" fill="#ffd1e0"/></pattern></defs><path d="${HEART}" fill="url(#hgp)" stroke="#fff" stroke-width="5"/>`));
S_('bow','love','bow ribbon pink coquette',150,sv('0 0 120 90',`<path d="M60 38C40 8 6 6 6 26s30 28 54 12Z" fill="#ffb6cd" stroke="#e48aa8" stroke-width="2"/><path d="M60 38C80 8 114 6 114 26S84 50 60 38Z" fill="#ffb6cd" stroke="#e48aa8" stroke-width="2"/><path d="M56 42 34 86 46 80 52 88 60 46ZM64 42 86 86 74 80 68 88 60 46Z" fill="#ffc6d8" stroke="#e48aa8" stroke-width="2"/><rect x="51" y="30" width="18" height="18" rx="6" fill="#ff9dbd"/>`));
/* retro */
S_('vinyl','retro','vinyl record music',160,sv('0 0 120 120',`<circle cx="60" cy="60" r="58" fill="#111"/>${[50,44,38,32].map(r=>`<circle cx="60" cy="60" r="${r}" fill="none" stroke="#2c2c2c" stroke-width="1.2"/>`).join('')}<path d="M24 30A50 50 0 0 1 60 12" stroke="#fff" stroke-opacity=".18" stroke-width="6" fill="none"/><circle cx="60" cy="60" r="20" fill="#C4122F"/><circle cx="60" cy="60" r="3" fill="#efe7da"/>`));
S_('cassette','retro','cassette tape mixtape music',170,sv('0 0 140 90',`<rect x="3" y="3" width="134" height="84" rx="8" fill="#ff9dbd" stroke="#c96a8a" stroke-width="2"/><rect x="14" y="12" width="112" height="44" rx="4" fill="#fff"/><path d="M22 22h96M22 30h70" stroke="#C4122F" stroke-width="2"/><rect x="36" y="34" width="68" height="18" rx="9" fill="#3a3a3a"/><circle cx="50" cy="43" r="6" fill="#eee"/><circle cx="90" cy="43" r="6" fill="#eee"/><path d="M30 87 38 66H102L110 87" fill="#f28bb0"/><circle cx="52" cy="76" r="3" fill="#c96a8a"/><circle cx="88" cy="76" r="3" fill="#c96a8a"/>`));
S_('camera','retro','camera film photo vintage',150,sv('0 0 130 90',`<rect x="4" y="18" width="122" height="66" rx="8" fill="#e6e3dd" stroke="#8a857c" stroke-width="2"/><rect x="4" y="34" width="122" height="38" fill="#8f2a2f"/><rect x="18" y="8" width="26" height="12" rx="3" fill="#8a857c"/><circle cx="72" cy="52" r="25" fill="#3a3a3a" stroke="#e6e3dd" stroke-width="5"/><circle cx="72" cy="52" r="12" fill="#1c2430"/><circle cx="67" cy="47" r="4" fill="#fff" opacity=".5"/><rect x="100" y="24" width="18" height="8" rx="2" fill="#555"/>`));
S_('instant','retro','polaroid instant camera',150,sv('0 0 120 100',`<rect x="4" y="10" width="112" height="86" rx="12" fill="#f7f3ea" stroke="#cfc6b6" stroke-width="2"/><rect x="4" y="50" width="112" height="8" fill="#C4122F"/><rect x="4" y="58" width="112" height="5" fill="#f7a71b"/><rect x="4" y="63" width="112" height="5" fill="#3d9b5c"/><rect x="4" y="68" width="112" height="5" fill="#3d6fd1"/><circle cx="60" cy="44" r="22" fill="#222" stroke="#ddd" stroke-width="5"/><circle cx="60" cy="44" r="10" fill="#2c3a4f"/><rect x="14" y="18" width="20" height="12" rx="2" fill="#333"/><rect x="88" y="18" width="18" height="10" rx="2" fill="#d6d1c6"/>`));
S_('phone','retro','rotary telephone call me',140,sv('0 0 120 100',`<path d="M14 40Q8 20 30 16H90Q112 20 106 40L96 38Q94 30 84 30H36Q26 30 24 38Z" fill="#C4122F"/><path d="M24 44H96L110 94H10Z" fill="#d8283f"/><circle cx="60" cy="68" r="20" fill="#f6efe2"/>${Array.from({length:8},(_,i)=>{const a=-Math.PI/2+i*0.7;return `<circle cx="${60+14*Math.cos(a)}" cy="${68+14*Math.sin(a)}" r="3" fill="#C4122F"/>`}).join('')}<circle cx="60" cy="68" r="5" fill="#C4122F"/>`));
S_('flip','retro','flip phone y2k pink',80,sv('0 0 60 120',`<rect x="6" y="2" width="48" height="58" rx="10" fill="#ff9dbd" stroke="#c96a8a" stroke-width="2"/><rect x="12" y="10" width="36" height="40" rx="4" fill="#cfe6f7"/><path d="M18 24h16M18 32h22" stroke="#3d6fd1" stroke-width="2"/><rect x="6" y="60" width="48" height="58" rx="10" fill="#ffb6cd" stroke="#c96a8a" stroke-width="2"/>${[0,1,2,3].map(r=>[0,1,2].map(c=>`<rect x="${14+c*12}" y="${72+r*10}" width="8" height="6" rx="2" fill="#fff"/>`).join('')).join('')}`));
S_('eightball','retro','8 ball magic billiards',100,sv('0 0 100 100',`<circle cx="50" cy="50" r="46" fill="#141113"/><circle cx="40" cy="38" r="20" fill="#fff"/><text x="40" y="47" text-anchor="middle" font-family="Archivo Black" font-size="24" fill="#141113">8</text><path d="M22 70Q30 84 50 88" stroke="#fff" stroke-opacity=".2" stroke-width="5" fill="none"/>`));
S_('dice','retro','dice game luck',90,sv('0 0 80 80',`<rect x="4" y="4" width="72" height="72" rx="14" fill="#f8f4ec" stroke="#cfc6b6" stroke-width="2"/>${[[22,22],[58,22],[40,40],[22,58],[58,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#C4122F"/>`).join('')}`));
S_('shades','retro','heart sunglasses y2k',160,sv('0 0 140 60',`<path d="M70 22Q70 16 64 16H76Q70 16 70 22" stroke="#C4122F" stroke-width="4"/><g transform="translate(4 4) scale(.56)"><path d="${HEART}" fill="#ff4f7a" stroke="#C4122F" stroke-width="6"/></g><g transform="translate(80 4) scale(.56)"><path d="${HEART}" fill="#ff4f7a" stroke="#C4122F" stroke-width="6"/></g><path d="M8 18 0 10M132 18 140 10" stroke="#C4122F" stroke-width="4" stroke-linecap="round"/>`));
/* travel */
S_('ticket','travel','ticket cinema admit one movie',250,sv('0 0 240 110',`<defs><mask id="tkm"><rect width="240" height="110" fill="#fff"/><circle cx="0" cy="55" r="13"/><circle cx="240" cy="55" r="13"/></mask></defs><rect width="240" height="110" rx="4" fill="#efe1c4" mask="url(#tkm)"/><rect x="24" y="10" width="192" height="90" fill="none" stroke="#a8222b" stroke-width="2"/><text x="120" y="50" text-anchor="middle" font-family="Abril Fatface,serif" font-size="30" fill="#a8222b">CINEMA</text><text x="120" y="70" text-anchor="middle" font-size="12" fill="#a8222b">★ ★ ★ ★ ★</text><text x="120" y="90" text-anchor="middle" font-family="Courier Prime,monospace" font-weight="700" font-size="12" fill="#a8222b">ADMIT ONE</text><text transform="translate(16 55) rotate(-90)" text-anchor="middle" font-family="Courier Prime" font-size="10" fill="#a8222b">4672698</text><text transform="translate(226 55) rotate(90)" text-anchor="middle" font-family="Courier Prime" font-size="10" fill="#a8222b">4672698</text>`));
S_('stamp_heart','travel','stamp postage heart love mail',110,sv('0 0 100 120',`<defs><mask id="stm"><rect width="100" height="120" fill="#fff"/><g fill="#000">${perf(100,120,4,10)}</g></mask></defs><rect width="100" height="120" fill="#efe1c4" mask="url(#stm)"/><rect x="11" y="11" width="78" height="98" fill="none" stroke="#a8222b" stroke-width="1.5"/><g transform="translate(22 28) scale(.56)"><path d="${HEART}" fill="#b3313a"/></g><text x="80" y="102" text-anchor="end" font-family="Archivo Black" font-size="13" fill="#a8222b">26</text>`));
S_('stamp_plane','travel','stamp air mail plane travel',110,sv('0 0 100 120',`<defs><mask id="stp"><rect width="100" height="120" fill="#fff"/><g fill="#000">${perf(100,120,4,10)}</g></mask></defs><rect width="100" height="120" fill="#cfe6f7" mask="url(#stp)"/><rect x="11" y="11" width="78" height="98" fill="none" stroke="#1f4fa3" stroke-width="1.5"/><path d="M28 64 72 44 76 48 58 62 62 82 56 84 48 66 36 72 34 80 30 80 30 70 24 68Z" fill="#1f4fa3"/><text x="50" y="100" text-anchor="middle" font-family="Courier Prime" font-weight="700" font-size="11" fill="#1f4fa3">AIR MAIL</text>`));
S_('passport','travel','passport stamp bon voyage travel',150,sv('0 0 120 120',`<g opacity=".85" fill="none" stroke="#C4122F"><circle cx="60" cy="60" r="54" stroke-width="4"/><circle cx="60" cy="60" r="40" stroke-width="2"/></g><text x="60" y="56" text-anchor="middle" font-family="Archivo Black" font-size="15" fill="#C4122F" opacity=".85">BON</text><text x="60" y="74" text-anchor="middle" font-family="Archivo Black" font-size="15" fill="#C4122F" opacity=".85">VOYAGE</text><text x="60" y="92" text-anchor="middle" font-family="Courier Prime" font-size="10" fill="#C4122F" opacity=".85">★ 2026 ★</text>`));
S_('plane','travel','airplane plane trip flight',150,sv('0 0 130 70',`<path d="M8 40 100 30Q124 28 124 36T100 42L8 46Z" fill="#f4f6f8" stroke="#8a9099" stroke-width="2"/><path d="M50 36 76 6H86L72 36ZM56 42 74 66H82L70 42ZM10 40 2 26H10L20 40Z" fill="#C4122F"/>${[70,80,90].map(x=>`<circle cx="${x}" cy="36" r="2" fill="#8a9099"/>`).join('')}`));
S_('plate','travel','license plate memories smile',250,sv('0 0 240 124',`<rect x="2" y="2" width="236" height="120" rx="12" fill="#eee6d6" stroke="#8d8273" stroke-width="3"/><rect x="12" y="12" width="216" height="100" rx="6" fill="none" stroke="#a8222b" stroke-width="2"/><circle cx="34" cy="24" r="4" fill="#8d8273"/><circle cx="206" cy="24" r="4" fill="#8d8273"/><text x="62" y="32" font-family="Archivo Black" font-size="14" fill="#a8222b">20</text><text x="160" y="32" font-family="Archivo Black" font-size="14" fill="#a8222b">26</text><text x="120" y="38" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="11" fill="#a8222b">THESE</text><text x="120" y="82" text-anchor="middle" font-family="Anton" font-size="42" fill="#a8222b">MEMORIES</text><text x="120" y="102" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="10" fill="#a8222b">MAKE ME SMILE</text>`));
S_('luggage','travel','luggage tag hello travel',130,sv('0 0 110 70',`<path d="M24 4H104V66H24L4 35Z" fill="#c3a27a" stroke="#9a7c55" stroke-width="2"/><circle cx="22" cy="35" r="6" fill="#fff"/><path d="M16 35Q-10 10 6 0" stroke="#C4122F" stroke-width="2.5" fill="none"/><text x="64" y="42" text-anchor="middle" font-family="Archivo Black" font-size="16" fill="#141113">HELLO</text>`));
S_('postmark','travel','postmark air mail wavy lines',200,sv('0 0 200 80',`<g fill="none" stroke="#141113" stroke-width="2" opacity=".7"><circle cx="40" cy="40" r="34"/><circle cx="40" cy="40" r="26"/>${[24,34,44,54].map(y=>`<path d="M78 ${y}q15-8 30 0t30 0 30 0 30 0"/>`).join('')}</g><text x="40" y="38" text-anchor="middle" font-family="Courier Prime" font-weight="700" font-size="10" fill="#141113" opacity=".7">STOCKHOLM</text><text x="40" y="50" text-anchor="middle" font-family="Courier Prime" font-size="9" fill="#141113" opacity=".7">08 DEC</text>`));
S_('mappin','travel','map pin location here',70,sv('0 0 60 90',`<path d="M30 88C10 56 4 42 4 30a26 26 0 0 1 52 0c0 12-6 26-26 58Z" fill="#C4122F"/><circle cx="30" cy="30" r="10" fill="#fff"/>`));
/* food */
S_('cherries','food','cherries cherry fruit',110,sv('0 0 100 100',`<path d="M30 70Q40 30 62 10M70 66Q66 36 62 10" stroke="#3d5a2a" stroke-width="3" fill="none"/><path d="M62 10Q82 4 92 16 76 24 62 10Z" fill="#4e7a34"/><circle cx="28" cy="74" r="19" fill="#a8222b"/><circle cx="70" cy="72" r="19" fill="#C4122F"/><circle cx="21" cy="67" r="5" fill="#fff" opacity=".5"/><circle cx="63" cy="65" r="5" fill="#fff" opacity=".5"/>`));
S_('lemon','food','lemon slice citrus summer',120,sv('0 0 100 100',`<circle cx="50" cy="50" r="46" fill="#f7c948"/><circle cx="50" cy="50" r="40" fill="#fff6c8"/><circle cx="50" cy="50" r="36" fill="#f9dc5c"/><g stroke="#fff6c8" stroke-width="3">${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<path d="M50 50L${50+36*Math.cos(a)} ${50+36*Math.sin(a)}"/>`}).join('')}</g><circle cx="50" cy="50" r="5" fill="#fff6c8"/>`));
S_('strawberry','food','strawberry fruit berry',100,sv('0 0 90 100',`<path d="M45 96C20 80 6 56 10 40 14 24 32 22 45 28 58 22 76 24 80 40 84 56 70 80 45 96Z" fill="#e0263c"/><g fill="#ffd977">${[[30,44],[46,40],[62,44],[36,60],[54,58],[44,76],[26,58],[66,60]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.8" ry="2.8"/>`).join('')}</g><path d="M45 28 30 14 40 22 45 8 50 22 60 14Z" fill="#3d8a4a"/>`));
S_('martini','food','martini cocktail olive drink',110,sv('0 0 100 130',`<path d="M6 10H94L50 60Z" fill="#e9f3f6" fill-opacity=".8" stroke="#b7c3c8" stroke-width="2"/><path d="M18 22H82L50 56Z" fill="#dff0d0"/><path d="M50 60V118" stroke="#b7c3c8" stroke-width="3"/><ellipse cx="50" cy="122" rx="24" ry="5" fill="#d5dde0"/><path d="M60 4 40 40" stroke="#8a5a30" stroke-width="2"/><circle cx="46" cy="30" r="7" fill="#6e8f2f"/><circle cx="46" cy="30" r="2.5" fill="#C4122F"/>`));
S_('spritz','food','spritz aperol orange drink summer',100,sv('0 0 80 130',`<path d="M8 6H72Q76 60 40 70 4 60 8 6Z" fill="#fff" fill-opacity=".5" stroke="#c9c9c9" stroke-width="2"/><path d="M10 26H70Q70 58 40 64 10 58 10 26Z" fill="#ff7a2e"/><circle cx="58" cy="26" r="13" fill="#ffa64d" stroke="#ff7a2e" stroke-width="3"/><path d="M40 70V118" stroke="#c9c9c9" stroke-width="3"/><ellipse cx="40" cy="122" rx="20" ry="4" fill="#ddd"/>${[[24,40],[34,50],[46,44]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff" opacity=".7"/>`).join('')}`));
S_('coffee','food','coffee cup latte cafe',110,sv('0 0 110 100',`<path d="M40 10q-6 8 0 14t0 14M56 6q-6 8 0 14t0 14" stroke="#c8b8a6" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="55" cy="92" rx="50" ry="7" fill="#f3ece0" stroke="#d8cbb8" stroke-width="2"/><path d="M18 44H88L82 84Q80 90 72 90H34Q26 90 24 84Z" fill="#fff" stroke="#d8cbb8" stroke-width="2"/><path d="M88 52Q104 52 100 66 96 76 84 74" stroke="#d8cbb8" stroke-width="5" fill="none"/><ellipse cx="53" cy="44" rx="35" ry="6" fill="#9a6a44"/><path d="M48 44c0-3 5-3 5 0 0-3 5-3 5 0-1 2-4 3-5 4-1-1-4-2-5-4Z" fill="#f3e3cf"/>`));
S_('croissant','food','croissant pastry breakfast paris',140,sv('0 0 130 80',`<path d="M10 56Q4 30 30 26 44 6 66 8 88 6 100 26 126 30 120 56 112 46 96 50 84 40 74 54 66 52 56 54 46 40 34 50 18 46 10 56Z" fill="#e0a052" stroke="#b47530" stroke-width="2.5"/><path d="M34 30Q40 44 46 40M66 12Q64 34 66 52M96 30Q90 44 84 40" stroke="#b47530" stroke-width="2.5" fill="none"/>`));
S_('icecream','food','ice cream cone summer',90,sv('0 0 80 130',`<path d="M16 60 40 126 64 60Z" fill="#e3a55f"/><path d="M22 66l30 30M30 62l26 26M20 80l22 22M40 62 22 84M56 66 30 98" stroke="#c4843e" stroke-width="2"/><circle cx="40" cy="52" r="24" fill="#ffb6cd"/><circle cx="40" cy="26" r="20" fill="#c9e4c5"/><circle cx="40" cy="6" r="6" fill="#C4122F"/>`));
S_('wine','food','wine glass red drink',80,sv('0 0 60 130',`<path d="M8 6H52Q56 54 30 62 4 54 8 6Z" fill="#fff" fill-opacity=".5" stroke="#c9c9c9" stroke-width="2"/><path d="M10 30H50Q50 54 30 58 10 54 10 30Z" fill="#7d0b1c"/><path d="M30 62V118" stroke="#c9c9c9" stroke-width="3"/><ellipse cx="30" cy="122" rx="18" ry="4" fill="#ddd"/>`));
S_('cakeslice','food','cake slice dessert cherry',120,sv('0 0 110 90',`<path d="M8 40 100 22V80L8 84Z" fill="#fff6f1"/><path d="M8 40 100 22 92 10Z" fill="#ffb3c9"/><path d="M8 56 100 46M8 70 100 62" stroke="#ff8fb1" stroke-width="5"/><path d="M8 40 100 22" stroke="#ffb3c9" stroke-width="6"/><circle cx="84" cy="10" r="8" fill="#C4122F"/><path d="M84 2Q88-4 94-4" stroke="#3d5a2a" stroke-width="2" fill="none"/>`));
/* stationery */
S_('tape','stationery','masking tape washi',210,sv('0 0 200 50',`<path d="${TAPE}" fill="#e6d8b8" opacity=".85"/>`));
S_('washi_red','stationery','washi tape stripes red',210,sv('0 0 200 50',`<defs><pattern id="wr" width="16" height="50" patternUnits="userSpaceOnUse"><rect width="16" height="50" fill="#fff"/><rect width="8" height="50" fill="#C4122F"/></pattern></defs><path d="${TAPE}" fill="url(#wr)" opacity=".85"/>`));
S_('washi_dots','stationery','washi tape pink dots',210,sv('0 0 200 50',`<defs><pattern id="wd" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#FFD7E7"/><circle cx="7" cy="7" r="3" fill="#fff"/></pattern></defs><path d="${TAPE}" fill="url(#wd)" opacity=".9"/>`));
S_('washi_ging','stationery','washi tape gingham blue',210,sv('0 0 200 50',`<defs><pattern id="wg" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff"/><rect width="6" height="12" fill="#3d6fd1" opacity=".45"/><rect width="12" height="6" fill="#3d6fd1" opacity=".45"/></pattern></defs><path d="${TAPE}" fill="url(#wg)" opacity=".9"/>`));
S_('clip','stationery','paperclip clip office',60,sv('0 0 40 110',`<path d="M28 30V86a10 10 0 0 1-20 0V20a14 14 0 0 1 28 0V92a16 16 0 0 1-32 0V40" stroke="#a5a7ad" stroke-width="3.5" fill="none" stroke-linecap="round"/>`));
S_('pushpin','stationery','push pin red thumbtack',60,sv('0 0 60 100',`<path d="M30 58V96" stroke="#888" stroke-width="3" stroke-linecap="round"/><path d="M14 54h32l-6-12V22l6-8H14l6 8v20Z" fill="#C4122F"/><path d="M20 22h6v20h-6z" fill="#fff" opacity=".35"/>`));
S_('safety','stationery','safety pin',140,sv('0 0 130 40',`<path d="M16 20H112" stroke="#a5a7ad" stroke-width="3"/><path d="M16 28H100Q118 28 118 20 118 12 104 12" stroke="#a5a7ad" stroke-width="3" fill="none"/><rect x="2" y="10" width="20" height="20" rx="4" fill="#c9cbd0"/>`));
S_('postit_y','stationery','post it note yellow sticky',150,sv('0 0 100 100',`<path d="M4 4H96V80L80 96H4Z" fill="#fff17a"/><path d="M96 80H80V96Z" fill="#e6d55e"/>`));
S_('postit_p','stationery','post it note pink sticky',150,sv('0 0 100 100',`<path d="M4 4H96V80L80 96H4Z" fill="#ffb6cd"/><path d="M96 80H80V96Z" fill="#e597b0"/>`));
S_('tag','stationery','label tag price tag',140,sv('0 0 120 60',`<path d="M24 4H116V56H24L4 30Z" fill="#fbf6ea" stroke="#d9cdb8" stroke-width="2"/><circle cx="22" cy="30" r="5" fill="none" stroke="#d9cdb8" stroke-width="2"/><path d="M40 24H100M40 36H84" stroke="#d9cdb8" stroke-width="2"/>`));
S_('staple','stationery','staple office',60,sv('0 0 60 20',`<path d="M4 16V6H56V16" stroke="#8f939a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`));
S_('filmstrip','stationery','film strip negative photo',230,sv('0 0 230 80',`<rect width="230" height="80" fill="#141414"/>${Array.from({length:14},(_,i)=>`<rect x="${6+i*16}" y="6" width="8" height="8" rx="1" fill="#efe7da"/><rect x="${6+i*16}" y="66" width="8" height="8" rx="1" fill="#efe7da"/>`).join('')}${[8,82,156].map(x=>`<rect x="${x}" y="20" width="66" height="40" fill="#3b342f"/>`).join('')}`));
/* doodles */
S_('arrow_curly','doodle','arrow curly doodle hand drawn',140,sv('0 0 130 70',`<path d="M6 54C30 60 40 20 60 30S70 64 90 46 110 20 122 16" ${D}/><path d="M108 10 122 16 116 30" ${D}/>`));
S_('arrow','doodle','arrow straight point doodle',120,sv('0 0 120 40',`<path d="M6 22Q60 14 110 20M96 8 112 20 96 32" ${D}/>`));
S_('star_d','doodle','star doodle hand drawn',80,sv('0 0 100 100',`<path d="${STAR}" ${D}/>`));
S_('sparkle_d','doodle','sparkle shine twinkle',70,sv('0 0 100 100',`<path d="M50 6C52 38 62 48 94 50 62 52 52 62 50 94 48 62 38 52 6 50 38 48 48 38 50 6Z" ${D}/>`));
S_('underline','doodle','underline scribble highlight',180,sv('0 0 180 30',`<path d="M4 18Q60 6 176 14M10 26Q80 16 160 22" stroke="#C4122F" stroke-width="4" fill="none" stroke-linecap="round"/>`));
S_('circle_d','doodle','circle scribble highlight',160,sv('0 0 160 100',`<path d="M120 14C60 0 8 24 10 54 12 86 80 98 130 80 160 66 150 26 100 16 70 10 40 18 30 28" stroke="#C4122F" stroke-width="4" fill="none" stroke-linecap="round"/>`));
S_('heart_d','doodle','heart doodle hand drawn love',80,sv('0 0 100 92',`<path d="${HEART}" ${D}/>`));
S_('squiggle','doodle','squiggle wave line',160,sv('0 0 160 30',`<path d="M4 16q10-14 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0" ${D}/>`));
S_('flower_d','doodle','flower doodle daisy',90,sv('0 0 100 100',`${[0,60,120,180,240,300].map(a=>`<ellipse cx="50" cy="26" rx="12" ry="20" transform="rotate(${a} 50 50)" ${D}/>`).join('')}<circle cx="50" cy="50" r="10" fill="#f7c948" stroke="#141113" stroke-width="4"/>`));
S_('crown','doodle','crown queen princess',110,sv('0 0 110 80',`<path d="M8 70 14 20 36 46 55 10 74 46 96 20 102 70Z" fill="#f7c948" stroke="#141113" stroke-width="4" stroke-linejoin="round"/><circle cx="55" cy="54" r="6" fill="#C4122F"/>`));
S_('swirl','doodle','swirl spiral loop',90,sv('0 0 100 100',`<path d="M50 50c0-6 8-6 8 0 0 10-16 10-16 0 0-14 24-14 24 0 0 18-32 18-32 0 0-22 40-22 40 0" ${D}/>`));
S_('asterisk','doodle','asterisk star burst',70,sv('0 0 100 100',`<path d="M50 8V92M14 28 86 72M86 28 14 72" stroke="#C4122F" stroke-width="10" stroke-linecap="round"/>`));
S_('bolt','doodle','lightning bolt energy',80,sv('0 0 70 110',`<path d="M42 4 8 62H32L24 106 62 40H38Z" fill="#f7e27e" stroke="#141113" stroke-width="4" stroke-linejoin="round"/>`));
/* stars & badges */
S_('star_gold','stars','gold star shiny',100,sv('0 0 100 100',`<defs><linearGradient id="sgg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#e0b43a"/><stop offset=".6" stop-color="#ffe58a"/><stop offset="1" stop-color="#a77a18"/></linearGradient></defs><path d="${STAR}" fill="url(#sgg)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`));
S_('star_silver','stars','silver star chrome shiny',100,sv('0 0 100 100',`<defs><linearGradient id="ssg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#b9bcc4"/><stop offset=".6" stop-color="#eef0f4"/><stop offset="1" stop-color="#7f838c"/></linearGradient></defs><path d="${STAR}" fill="url(#ssg)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`));
S_('star_pink','stars','pink glitter star',100,sv('0 0 100 100',`<defs><pattern id="spg" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#ff8fb1"/><circle cx="1.5" cy="1.5" r="1.1" fill="#fff" opacity=".75"/></pattern></defs><path d="${STAR}" fill="url(#spg)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`));
S_('star_blue','stars','blue star',90,sv('0 0 100 100',`<path d="${STAR}" fill="#2f5fd0" stroke-linejoin="round"/>`));
S_('star_red','stars','red star',90,sv('0 0 100 100',`<path d="${STAR}" fill="#C4122F" stroke-linejoin="round"/>`));
S_('star_leo','stars','leopard star animal print',100,sv('0 0 100 100',`<defs><pattern id="slp" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#d9a35f"/><ellipse cx="6" cy="6" rx="4" ry="3" fill="#3a2414"/><ellipse cx="6" cy="6" rx="2" ry="1.4" fill="#b0783a"/><ellipse cx="15" cy="14" rx="3.5" ry="2.6" fill="#3a2414"/></pattern></defs><path d="${STAR}" fill="url(#slp)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`));
S_('burst_cute','stars','badge it girl starburst',130,sv('0 0 100 100',`<polygon points="${burst(14,48,38)}" fill="#0f0d0e"/><text x="50" y="47" text-anchor="middle" font-family="Instrument Serif,serif" font-style="italic" font-size="17" fill="#F6D9DF">it</text><text x="50" y="66" text-anchor="middle" font-family="Bodoni Moda,serif" font-size="17" fill="#fff">GIRL</text>`));
S_('button','stars','button pin besties forever badge',130,sv('0 0 100 100',`<defs><path id="btc" d="M20 50a30 30 0 1 1 60 0"/></defs><circle cx="50" cy="50" r="46" fill="#C4122F" stroke="#8f0d1f" stroke-width="3"/><text font-family="Archivo Black" font-size="12" fill="#FFD7E7" letter-spacing="1"><textPath href="#btc" startOffset="50%" text-anchor="middle">BESTIES</textPath></text><text x="50" y="62" text-anchor="middle" font-family="Archivo Black" font-size="22" fill="#fff">4EVER</text>`));
S_('bff','stars','badge bff best friends',120,sv('0 0 120 60',`<rect x="3" y="3" width="114" height="54" rx="27" fill="#141113"/><text x="60" y="40" text-anchor="middle" font-family="Archivo Black" font-size="24" fill="#FFD7E7">BFF ♥</text>`));

/* beauty & style */
S_('perfume','beauty','perfume bottle fragrance glam',120,sv('0 0 90 124',`<defs><linearGradient id="pfg" x1="0" x2="1"><stop offset="0" stop-color="#f7d3dc"/><stop offset=".5" stop-color="#fbe9ee"/><stop offset="1" stop-color="#e2a3b3"/></linearGradient><linearGradient id="pfc" x1="0" x2="1"><stop offset="0" stop-color="#9c7a2e"/><stop offset=".5" stop-color="#f3dc8f"/><stop offset="1" stop-color="#8a6a22"/></linearGradient></defs><rect x="32" y="2" width="26" height="22" rx="3" fill="url(#pfc)"/><rect x="38" y="24" width="14" height="8" fill="#d9d3c7"/><rect x="8" y="32" width="74" height="88" rx="12" fill="url(#pfg)" stroke="#d48da0" stroke-width="1.5"/><rect x="14" y="56" width="62" height="58" rx="8" fill="#f1b6c5" opacity=".7"/><rect x="24" y="64" width="42" height="28" fill="#fff" opacity=".92"/><text x="45" y="76" text-anchor="middle" font-family="Bodoni Moda,serif" font-size="9" fill="#0f0d0e">EAU DE</text><text x="45" y="88" text-anchor="middle" font-family="Bodoni Moda,serif" font-style="italic" font-size="11" fill="#B0102A">scraply</text><path d="M16 40V108" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>`));
S_('lipstick','beauty','lipstick red makeup',70,sv('0 0 50 132',`<defs><linearGradient id="lsg" x1="0" x2="1"><stop offset="0" stop-color="#9c7a2e"/><stop offset=".45" stop-color="#f6e2a0"/><stop offset="1" stop-color="#7d5f1c"/></linearGradient></defs><path d="M13 42V16Q13 6 25 3L37 12V42Z" fill="#B0102A"/><path d="M16 40V18Q16 10 22 8" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/><rect x="10" y="40" width="30" height="24" fill="#1a1719"/><rect x="7" y="62" width="36" height="66" rx="3" fill="url(#lsg)"/><path d="M7 70H43" stroke="#7d5f1c" stroke-width="1"/>`));
S_('nailpolish','beauty','nail polish red manicure',70,sv('0 0 60 112',`<rect x="19" y="2" width="22" height="46" rx="3" fill="#0f0d0e"/><path d="M22 6V44" stroke="#fff" stroke-width="2" opacity=".25"/><rect x="4" y="44" width="52" height="64" rx="16" fill="#B0102A"/><rect x="4" y="44" width="52" height="64" rx="16" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M12 56Q10 80 14 98" stroke="#fff" stroke-width="4" opacity=".45" fill="none" stroke-linecap="round"/>`));
S_('clawclip','beauty','claw clip hair tortoiseshell',150,sv('0 0 140 84',`<defs><pattern id="tor" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#c98a4b"/><ellipse cx="6" cy="7" rx="5" ry="3" fill="#5a3115"/><ellipse cx="17" cy="17" rx="6" ry="3.5" fill="#7a4520"/><ellipse cx="19" cy="4" rx="2.5" ry="2" fill="#3e200c"/></pattern></defs>${[18,36,54,72,90,108,124].map((x,i)=>`<path d="M${x} 28Q${x+(i<3?-6:6)} 56 ${x+(i<3?-2:2)} 78" stroke="url(#tor)" stroke-width="11" fill="none" stroke-linecap="round"/>`).join('')}<path d="M8 22Q70 0 132 22L128 36Q70 16 12 36Z" fill="url(#tor)" stroke="#3e200c" stroke-opacity=".3"/>`));
S_('pearls','beauty','pearl necklace pearls classy',180,sv('0 0 180 96',`<defs><radialGradient id="prl" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#efe8de"/><stop offset="1" stop-color="#c9beb0"/></radialGradient></defs>${Array.from({length:19},(_,i)=>{const t=i/18;return `<circle cx="${(10+t*160).toFixed(1)}" cy="${(14+66*Math.sin(Math.PI*t)).toFixed(1)}" r="7" fill="url(#prl)"/>`}).join('')}`));
S_('cateye','beauty','cat eye sunglasses black glam',160,sv('0 0 150 56',`<defs><linearGradient id="lens" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3336"/><stop offset="1" stop-color="#0f0d0e"/></linearGradient></defs><path d="M4 10Q36 0 66 12Q68 40 46 48Q18 52 10 30Q6 20 4 10Z" fill="url(#lens)" stroke="#0f0d0e" stroke-width="5" stroke-linejoin="round"/><path d="M146 10Q114 0 84 12Q82 40 104 48Q132 52 140 30Q144 20 146 10Z" fill="url(#lens)" stroke="#0f0d0e" stroke-width="5" stroke-linejoin="round"/><path d="M66 16Q75 10 84 16" stroke="#0f0d0e" stroke-width="5" fill="none"/><path d="M18 16Q30 12 40 16M110 16Q122 12 132 16" stroke="#fff" stroke-opacity=".3" stroke-width="3" fill="none" stroke-linecap="round"/>`));
S_('earring','beauty','earring gold hoop jewellery',80,sv('0 0 70 100',`<defs><linearGradient id="hoop" x1="0" x2="1"><stop offset="0" stop-color="#9c7a2e"/><stop offset=".5" stop-color="#f6e2a0"/><stop offset="1" stop-color="#8a6a22"/></linearGradient></defs><circle cx="35" cy="56" r="28" fill="none" stroke="url(#hoop)" stroke-width="8"/><circle cx="35" cy="22" r="5" fill="url(#hoop)"/>`));
/* nightlife & keepsakes */
S_('matchbox','party','matchbox the perfect match matches',150,sv('0 0 130 100',`${[30,44,58,72,86].map((x,i)=>`<rect x="${x}" y="${4+i%2*4}" width="5" height="30" fill="#e9d6b4"/><ellipse cx="${x+2.5}" cy="${6+i%2*4}" rx="4" ry="5" fill="#B0102A"/>`).join('')}<rect x="4" y="26" width="122" height="70" rx="3" fill="#7a0f22"/><rect x="10" y="32" width="110" height="58" fill="none" stroke="#f3dc8f" stroke-width="1.5"/><text x="65" y="56" text-anchor="middle" font-family="Instrument Serif,serif" font-style="italic" font-size="16" fill="#f6e2a0">the perfect</text><text x="65" y="80" text-anchor="middle" font-family="Bodoni Moda,serif" font-size="22" letter-spacing="2" fill="#f6e2a0">MATCH</text>`));
S_('receipt','party','receipt bill thank you cafe',130,sv('0 0 100 176',`<path d="M4 0H96V166L90 172 84 166 78 172 72 166 66 172 60 166 54 172 48 166 42 172 36 166 30 172 24 166 18 172 12 166 6 172 4 166Z" fill="#fbfbf8" stroke="#e5e3dc"/><g font-family="Courier Prime,monospace" fill="#2a2628"><text x="50" y="18" text-anchor="middle" font-size="9" font-weight="700">SCRAPLY CAFÉ</text><text x="50" y="29" text-anchor="middle" font-size="6">08.12.26  21:47</text><text x="8" y="48" font-size="7">1 oat latte</text><text x="92" y="48" text-anchor="end" font-size="7">4.50</text><text x="8" y="60" font-size="7">1 croissant</text><text x="92" y="60" text-anchor="end" font-size="7">3.20</text><text x="8" y="72" font-size="7">1 core memory</text><text x="92" y="72" text-anchor="end" font-size="7">0.00</text><text x="8" y="84" font-size="7">1 gossip</text><text x="92" y="84" text-anchor="end" font-size="7">free</text><path d="M8 92H92" stroke="#2a2628" stroke-dasharray="2 2"/><text x="8" y="104" font-size="8" font-weight="700">TOTAL</text><text x="92" y="104" text-anchor="end" font-size="8" font-weight="700">7.70</text><text x="50" y="124" text-anchor="middle" font-size="7">THANK YOU ♥ COME AGAIN</text></g>${Array.from({length:26},(_,i)=>`<rect x="${14+i*2.8}" y="134" width="${i%3?1.2:2}" height="20" fill="#2a2628"/>`).join('')}`));
S_('ace','retro','playing card ace of hearts lucky',110,sv('0 0 80 112',`<rect x="2" y="2" width="76" height="108" rx="7" fill="#fff" stroke="#d9d4cf" stroke-width="2"/><text x="10" y="22" font-family="Bodoni Moda,serif" font-size="16" fill="#B0102A">A</text><g transform="translate(9 26) scale(.11)"><path d="${HEART}" fill="#B0102A"/></g><g transform="translate(22 36) scale(.36)"><path d="${HEART}" fill="#B0102A"/></g><g transform="rotate(180 40 56)"><text x="10" y="22" font-family="Bodoni Moda,serif" font-size="16" fill="#B0102A">A</text><g transform="translate(9 26) scale(.11)"><path d="${HEART}" fill="#B0102A"/></g></g>`));
S_('bottle','party','champagne bottle bubbly celebrate',80,sv('0 0 50 160',`<defs><linearGradient id="btl" x1="0" x2="1"><stop offset="0" stop-color="#0f2a1c"/><stop offset=".45" stop-color="#2f5a3e"/><stop offset="1" stop-color="#0b1f14"/></linearGradient><linearGradient id="foil" x1="0" x2="1"><stop offset="0" stop-color="#9c7a2e"/><stop offset=".5" stop-color="#f6e2a0"/><stop offset="1" stop-color="#8a6a22"/></linearGradient></defs><path d="M19 4H31V44Q31 56 44 70V150Q44 156 38 156H12Q6 156 6 150V70Q19 56 19 44Z" fill="url(#btl)"/><path d="M18 2H32V50Q30 58 25 60 20 58 18 50Z" fill="url(#foil)"/><rect x="8" y="92" width="34" height="34" fill="#f4ecd8"/><text x="25" y="106" text-anchor="middle" font-family="Bodoni Moda,serif" font-size="8" fill="#0f0d0e">BRUT</text><text x="25" y="118" text-anchor="middle" font-family="Instrument Serif,serif" font-style="italic" font-size="7" fill="#B0102A">2026</text><path d="M11 76V146" stroke="#fff" stroke-width="2.5" opacity=".25"/>`));
S_('key','retro','vintage key brass',130,sv('0 0 140 56',`<defs><linearGradient id="brs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dc8f"/><stop offset="1" stop-color="#9c7a2e"/></linearGradient></defs><circle cx="26" cy="28" r="20" fill="none" stroke="url(#brs)" stroke-width="7"/><circle cx="26" cy="28" r="8" fill="none" stroke="url(#brs)" stroke-width="4"/><rect x="44" y="24" width="88" height="8" rx="3" fill="url(#brs)"/><path d="M108 32V46H116V38H122V48H130V32Z" fill="url(#brs)"/>`));
S_('wristband','party','festival wristband all access concert',220,sv('0 0 220 40',`<defs><pattern id="wb" width="20" height="40" patternUnits="userSpaceOnUse"><rect width="20" height="40" fill="#B0102A"/><rect width="10" height="40" fill="#0f0d0e"/></pattern></defs><rect x="2" y="6" width="216" height="28" rx="3" fill="url(#wb)"/><rect x="60" y="10" width="100" height="20" fill="#f4eff0"/><text x="110" y="25" text-anchor="middle" font-family="Archivo Black" font-size="12" fill="#0f0d0e">ALL ACCESS</text><rect x="196" y="12" width="14" height="16" rx="2" fill="#c9cbd0"/>`));
S_('cd','retro','cd disc y2k iridescent music',140,sv('0 0 100 100',`<defs><linearGradient id="cdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8e9ee"/><stop offset=".25" stop-color="#c7f0ff"/><stop offset=".45" stop-color="#ffd1f0"/><stop offset=".6" stop-color="#fff3c4"/><stop offset=".8" stop-color="#cfd2da"/><stop offset="1" stop-color="#b9bcc6"/></linearGradient></defs><circle cx="50" cy="50" r="47" fill="url(#cdg)" stroke="#b9bcc6"/><circle cx="50" cy="50" r="15" fill="#eceef2" stroke="#cfd2da"/><circle cx="50" cy="50" r="5" fill="#fff" stroke="#cfd2da"/><path d="M20 30A40 40 0 0 1 40 12" stroke="#fff" stroke-width="5" opacity=".7" fill="none"/>`));
S_('filmcan','retro','film canister 35mm 400 photo',90,sv('0 0 80 110',`<rect x="54" y="40" width="24" height="44" fill="#3b342f"/>${[46,56,66,76].map(y=>`<rect x="70" y="${y}" width="5" height="5" fill="#0f0d0e"/>`).join('')}<rect x="6" y="10" width="50" height="94" rx="6" fill="#f7c948"/><rect x="6" y="34" width="50" height="48" fill="#0f0d0e"/><text x="31" y="66" text-anchor="middle" font-family="Archivo Black" font-size="18" fill="#f7c948">400</text><rect x="16" y="2" width="30" height="10" rx="2" fill="#2a2628"/><rect x="6" y="96" width="50" height="8" fill="#2a2628"/>`));
S_('olive','food','olive branch olives green',120,sv('0 0 120 80',`<path d="M6 70Q60 50 114 10" stroke="#5a6b34" stroke-width="3" fill="none"/>${[[30,58,-30],[52,46,20],[70,36,-30],[92,22,20]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="14" ry="5" fill="#7d8f4a" transform="rotate(${r} ${x} ${y})"/>`).join('')}<ellipse cx="44" cy="66" rx="8" ry="10" fill="#4a5a28"/><ellipse cx="80" cy="46" rx="8" ry="10" fill="#3d4a20"/><circle cx="42" cy="62" r="2" fill="#fff" opacity=".4"/>`));
S_('oyster','food','oyster pearl seafood',130,sv('0 0 120 90',`<path d="M8 50Q10 10 60 8Q110 10 112 50Q100 84 60 86Q20 84 8 50Z" fill="#d9d0c4" stroke="#a79b8c" stroke-width="2"/><path d="M20 50Q24 24 60 22Q96 24 100 50Q92 74 60 74Q28 74 20 50Z" fill="#efe9e1"/><path d="M28 48Q40 36 60 38Q82 36 92 50" stroke="#c9bfb2" stroke-width="2" fill="none"/><circle cx="60" cy="54" r="9" fill="#fff" stroke="#e6ded3"/><circle cx="57" cy="51" r="3" fill="#fff"/>`));

/* graphic / poster */
const blobPts=(seed,n=40,cx=50,cy=50,R=44,a=6,b=4)=>{const r=rng(seed),p1=r()*6,p2=r()*6;return Array.from({length:n},(_,i)=>{const t=i/n*Math.PI*2,rr=R+a*Math.sin(3*t+p1)+b*Math.cos(5*t+p2);return `${(cx+rr*Math.cos(t)).toFixed(1)},${(cy+rr*Math.sin(t)).toFixed(1)}`}).join(' ')};
S_('burst_y','graphic','starburst yellow burst poster',140,sv('0 0 100 100',`<polygon points="${burst(16,48,30)}" fill="#ffe600" stroke="#ff6a13" stroke-width="2.5" stroke-linejoin="round"/>`));
S_('burst_p','graphic','spiky star pink blue burst',140,sv('0 0 100 100',`<polygon points="${burst(9,49,20)}" fill="#ff3d8b"/><polygon points="${burst(9,30,12)}" fill="#1d3fd8"/>`));
S_('star4','graphic','four point star sparkle blue',110,sv('0 0 100 100',`<path d="M50 2C55 38 62 45 98 50 62 55 55 62 50 98 45 62 38 55 2 50 38 45 45 38 50 2Z" fill="#1d3fd8"/>`));
S_('star8','graphic','eight point star orange',110,sv('0 0 100 100',`<polygon points="${burst(8,48,26)}" fill="#ff6a13"/><circle cx="50" cy="50" r="10" fill="#ffe600"/>`));
S_('blob_pink','graphic','blob shape pink organic',150,sv('0 0 100 100',`<polygon points="${blobPts(3)}" fill="#ff73b3"/>`));
S_('blob_lime','graphic','blob shape lime green organic',150,sv('0 0 100 100',`<polygon points="${blobPts(9,40,50,50,42,8,5)}" fill="#c6f432"/>`));
S_('rings','graphic','psychedelic rings circles groovy',150,sv('0 0 100 100',[46,38,30,22,14,6].map((r,i)=>`<circle cx="50" cy="50" r="${r}" fill="${['#1d3fd8','#f4efe6','#ff3d8b','#f4efe6','#ffe600','#0f0d0e'][i]}"/>`).join('')));
S_('halftone','graphic','halftone dots circle print',140,sv('0 0 100 100',`<defs><clipPath id="htc"><circle cx="50" cy="50" r="47"/></clipPath></defs><g clip-path="url(#htc)" fill="#ff3d8b">${Array.from({length:12},(_,y)=>Array.from({length:12},(_,x)=>{const cx=4+x*8.4,cy=4+y*8.4,d=Math.hypot(cx-30,cy-30)/80;return `<circle cx="${cx}" cy="${cy}" r="${Math.max(0,3.8*(1-d)).toFixed(2)}"/>`}).join('')).join('')}</g>`));
S_('flame','graphic','flame fire hot',100,sv('0 0 80 110',`<path d="M40 4C52 30 74 40 72 70 70 96 52 106 40 106 22 106 8 92 8 72 8 52 22 46 26 30 32 40 34 46 36 50 40 32 36 18 40 4Z" fill="#ff3d1c"/><path d="M40 40C46 56 60 62 58 80 56 96 46 100 40 100 30 100 22 92 22 80 22 68 32 62 34 52 38 58 40 50 40 40Z" fill="#ff8a1c"/><path d="M40 66C44 76 50 80 48 90 46 98 42 98 40 98 34 98 32 92 32 86 32 78 38 76 40 66Z" fill="#ffe600"/>`));
S_('orange','graphic','blood orange slice citrus',120,sv('0 0 100 100',`<circle cx="50" cy="50" r="47" fill="#ff6a13"/><circle cx="50" cy="50" r="41" fill="#ffd9a8"/><circle cx="50" cy="50" r="38" fill="#e8342c"/><g stroke="#ffd9a8" stroke-width="2.5">${Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<path d="M50 50L${(50+38*Math.cos(a)).toFixed(1)} ${(50+38*Math.sin(a)).toFixed(1)}"/>`}).join('')}</g><circle cx="50" cy="50" r="5" fill="#ffd9a8"/>`));
S_('fish','graphic','fish colourful stripes sea',160,sv('0 0 150 70',`<path d="M10 35Q40 2 96 10Q124 16 132 35Q124 54 96 60Q40 68 10 35Z" fill="#7fd3e8" stroke="#1d3fd8" stroke-width="3"/><path d="M132 35 148 14V56Z" fill="#ff3d8b" stroke="#1d3fd8" stroke-width="3" stroke-linejoin="round"/>${[44,62,80,98].map((x,i)=>`<path d="M${x} 12Q${x-8} 35 ${x} 60" stroke="${['#ffe600','#ff6a13','#ff3d8b','#c6f432'][i]}" stroke-width="7" fill="none"/>`).join('')}<circle cx="26" cy="30" r="5" fill="#fff" stroke="#1d3fd8" stroke-width="2"/><circle cx="26" cy="30" r="2" fill="#0f0d0e"/>`));
S_('lizard','graphic','lizard gecko green quirky',150,sv('0 0 140 120',`<path d="M70 10Q80 12 78 26Q76 40 74 56Q72 74 76 90Q80 108 100 112" stroke="#3fae5a" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M76 34 100 22 110 30M74 34 50 24 40 32M74 72 98 82 104 96M74 72 50 84 42 98" stroke="#3fae5a" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="70" cy="12" rx="11" ry="9" fill="#3fae5a"/><circle cx="66" cy="9" r="2.2" fill="#0f0d0e"/><circle cx="74" cy="9" r="2.2" fill="#0f0d0e"/><path d="M76 40Q74 60 76 80" stroke="#c6f432" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round" fill="none"/>`));
S_('hand','graphic','hand spiral hamsa mystic',120,sv('0 0 100 120',`<path d="M30 112Q14 100 14 76V40Q14 32 21 32 28 32 28 40V60 18Q28 10 35 10 42 10 42 18V56 12Q42 4 50 4 58 4 58 12V56 18Q58 10 65 10 72 10 72 18V64 50Q72 42 79 42 86 42 86 50V80Q86 102 70 112Z" fill="#ff6a13" stroke="#0f0d0e" stroke-width="3" stroke-linejoin="round"/><path d="M50 76c0-4 6-4 6 0 0 7-12 7-12 0 0-10 18-10 18 0 0 13-24 13-24 0" stroke="#0f0d0e" stroke-width="3" fill="none" stroke-linecap="round"/>`));
S_('sardines','graphic','sardine tin fish can',150,sv('0 0 140 90',`<rect x="4" y="8" width="132" height="76" rx="18" fill="#c9cbd0" stroke="#8f939a" stroke-width="2"/><rect x="12" y="16" width="116" height="60" rx="12" fill="#e6e1d6"/>${[26,40,54].map((y,i)=>`<path d="M22 ${y}Q60 ${y-9} 104 ${y}L118 ${y-7}V${y+7}L104 ${y}Q60 ${y+9} 22 ${y}Z" fill="#9fb4c4" stroke="#5f7486" stroke-width="1.5"/><circle cx="30" cy="${y-1}" r="1.6" fill="#0f0d0e"/>`).join('')}<circle cx="128" cy="14" r="9" fill="none" stroke="#8f939a" stroke-width="3"/>`));
S_('eyes','graphic','eyes looking googly quirky',130,sv('0 0 120 60',`<ellipse cx="32" cy="30" rx="26" ry="24" fill="#fff" stroke="#0f0d0e" stroke-width="4"/><ellipse cx="88" cy="30" rx="26" ry="24" fill="#fff" stroke="#0f0d0e" stroke-width="4"/><circle cx="40" cy="34" r="11" fill="#1d3fd8"/><circle cx="96" cy="34" r="11" fill="#1d3fd8"/><circle cx="40" cy="34" r="5" fill="#0f0d0e"/><circle cx="96" cy="34" r="5" fill="#0f0d0e"/><circle cx="37" cy="30" r="2" fill="#fff"/><circle cx="93" cy="30" r="2" fill="#fff"/>`));
S_('stay_weird','graphic','stay weird oval badge text',160,sv('0 0 140 70',`<ellipse cx="70" cy="35" rx="66" ry="31" fill="#fff" stroke="#0f0d0e" stroke-width="4"/><ellipse cx="70" cy="35" rx="58" ry="24" fill="none" stroke="#B0102A" stroke-width="2"/><text x="70" y="32" text-anchor="middle" font-family="Archivo Black" font-size="16" fill="#B0102A">STAY</text><text x="70" y="50" text-anchor="middle" font-family="Archivo Black" font-size="16" fill="#B0102A">WEIRD</text>`));
S_('good_things','graphic','good things coming label red',160,sv('0 0 150 100',`<rect x="4" y="4" width="142" height="92" fill="#e8342c"/><text x="75" y="38" text-anchor="middle" font-family="Shrikhand,cursive" font-size="22" fill="#fff">Good</text><text x="75" y="62" text-anchor="middle" font-family="Shrikhand,cursive" font-size="22" fill="#fff">Things</text><text x="75" y="86" text-anchor="middle" font-family="Shrikhand,cursive" font-size="22" fill="#fff">Coming</text>`));
S_('not_ai','graphic','this is not ai quote handmade',170,sv('0 0 160 90',`<g font-family="Archivo Black" font-size="30" text-anchor="middle"><text x="83" y="38" fill="#0f0d0e">"THIS IS</text><text x="83" y="74" fill="#0f0d0e">NOT AI"</text><text x="80" y="35" fill="#f4efe6" stroke="#0f0d0e" stroke-width="1.5">"THIS IS</text><text x="80" y="71" fill="#f4efe6" stroke="#0f0d0e" stroke-width="1.5">NOT AI"</text></g>`));
S_('be_who','graphic','be who you wanted to be typewriter quote',140,sv('0 0 120 110',`<rect x="2" y="2" width="116" height="106" fill="#fff" stroke="#d9d4cf"/><g font-family="Courier Prime,monospace" font-weight="700" font-size="17" fill="#0f0d0e"><text x="38" y="28">BE</text><text x="38" y="48">WHO</text><text x="38" y="68">YOU</text><text x="14" y="88">WANTED</text><text x="38" y="104">TO BE.</text></g><text x="8" y="22" font-family="Courier Prime" font-size="8" fill="#a8a29d">REMEMBER</text>`));
S_('swatch','graphic','swatch card stripes label',120,sv('0 0 100 90',`<rect x="2" y="2" width="96" height="86" fill="#f4efe6" stroke="#cfc8be"/>${['#e8342c','#ff6a13','#ffe600','#3fae5a','#1d3fd8','#8a4fc8','#ff73b3','#0f0d0e'].map((c,i)=>`<rect x="${8+i*10.5}" y="8" width="10.5" height="54" fill="${c}"/>`).join('')}<text x="10" y="80" font-family="Instrument Sans,sans-serif" font-size="12" fill="#0f0d0e">stripes</text>`));
S_('swatch_boom','graphic','swatch card explosion label',120,sv('0 0 100 90',`<rect x="2" y="2" width="96" height="86" fill="#f4efe6" stroke="#cfc8be"/><rect x="8" y="8" width="84" height="54" fill="#1d3fd8"/><polygon points="${burst(12,22,9,50,35)}" fill="#ffe600"/><polygon points="${burst(12,12,5,50,35)}" fill="#ff3d1c"/><text x="10" y="80" font-family="Instrument Sans,sans-serif" font-size="12" fill="#0f0d0e">explosion</text>`));
S_('barcode','graphic','barcode made in sweden label',140,sv('0 0 130 60',`<rect x="2" y="2" width="126" height="56" fill="#fff" stroke="#0f0d0e" stroke-width="2"/>${Array.from({length:22},(_,i)=>`<rect x="${8+i*2.6}" y="8" width="${[1,2,1.4,1,2.2][i%5]}" height="34" fill="#0f0d0e"/>`).join('')}<text x="98" y="26" text-anchor="middle" font-family="Archivo Black" font-size="10" fill="#0f0d0e">MADE IN</text><text x="98" y="40" text-anchor="middle" font-family="Archivo Black" font-size="10" fill="#0f0d0e">SWEDEN</text><text x="34" y="52" text-anchor="middle" font-family="Courier Prime" font-size="7" fill="#0f0d0e">7 391234 567</text>`));
S_('daisy','graphic','daisy flower smile happy retro',110,sv('0 0 100 100',`${Array.from({length:8},(_,i)=>`<ellipse cx="50" cy="22" rx="13" ry="20" fill="#fff" stroke="#0f0d0e" stroke-width="3" transform="rotate(${i*45} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="17" fill="#ffe600" stroke="#0f0d0e" stroke-width="3"/><circle cx="44" cy="47" r="2.2" fill="#0f0d0e"/><circle cx="56" cy="47" r="2.2" fill="#0f0d0e"/><path d="M43 55Q50 61 57 55" stroke="#0f0d0e" stroke-width="2.5" fill="none" stroke-linecap="round"/>`));
S_('squig','graphic','chunky squiggle wave colour',170,sv('0 0 170 50',`<path d="M8 26q13-20 26 0t26 0 26 0 26 0 26 0 26 0" stroke="#ff3d8b" stroke-width="12" fill="none" stroke-linecap="round"/>`));
S_('checker_heart','graphic','checkered heart checker black white',100,sv('0 0 100 92',`<defs><pattern id="chk" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#fff"/><rect width="8" height="8" fill="#0f0d0e"/><rect x="8" y="8" width="8" height="8" fill="#0f0d0e"/></pattern></defs><path d="${HEART}" fill="url(#chk)" stroke="#0f0d0e" stroke-width="3"/>`));

/* glam / birthday stickers */
const SG=(id,a,b,c,d)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".3" stop-color="${b}"/><stop offset=".52" stop-color="${c}"/><stop offset=".72" stop-color="${a}"/><stop offset="1" stop-color="${d}"/></linearGradient>`;
S_('star_chrome','stars','chrome star puffy silver 3d y2k',120,sv('0 0 100 100',`<defs>${SG('chg','#ffffff','#d5d8de','#7d828c','#9aa0a8')}</defs><path d="${STAR}" fill="url(#chg)" stroke="#6f747e" stroke-width="1.5" stroke-linejoin="round"/><path d="${STARI}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linejoin="round"/><ellipse cx="40" cy="34" rx="7" ry="4" fill="#fff" opacity=".9" transform="rotate(-30 40 34)"/>`));
S_('star_chrome_blue','stars','chrome star blue ice puffy',120,sv('0 0 100 100',`<defs>${SG('chb','#e8f1ff','#9fb6d8','#2c3e66','#6f86b0')}</defs><path d="${STAR}" fill="url(#chb)" stroke="#2c3e66" stroke-width="1.5" stroke-linejoin="round"/><path d="${STARI}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linejoin="round"/><ellipse cx="40" cy="34" rx="7" ry="4" fill="#fff" transform="rotate(-30 40 34)"/>`));
S_('star_glitter_s','stars','silver glitter star sparkle',110,sv('0 0 100 100',`<defs><pattern id="sgs" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#b9bcc4"/><circle cx="1.2" cy="1.2" r="1" fill="#fff"/><circle cx="3.6" cy="3.4" r=".9" fill="#6f747e"/></pattern></defs><path d="${STAR}" fill="url(#sgs)" stroke-linejoin="round"/>`));
S_('star_glitter_g','stars','gold glitter star sparkle',110,sv('0 0 100 100',`<defs><pattern id="sgg2" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#d8b45a"/><circle cx="1.2" cy="1.2" r="1" fill="#fff6c8"/><circle cx="3.6" cy="3.4" r=".9" fill="#8a6a2a"/></pattern></defs><path d="${STAR}" fill="url(#sgg2)" stroke-linejoin="round"/>`));
S_('star_sequin','stars','sequin star gold shiny',110,sv('0 0 100 100',`<defs><pattern id="seq" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#a8862e"/><circle cx="4" cy="4" r="3.7" fill="#e3c463" stroke="#a8862e" stroke-width=".6"/><circle cx="3" cy="3" r="1.1" fill="#fff8"/></pattern></defs><path d="${STAR}" fill="url(#seq)" stroke="#a8862e" stroke-width="1.5" stroke-linejoin="round"/>`));
S_('star_navy','stars','navy polka dot star stitched',110,sv('0 0 100 100',`<defs><pattern id="snd" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#1f3460"/><circle cx="5" cy="5" r="1.8" fill="#fff"/></pattern></defs><path d="${STAR}" fill="url(#snd)" stroke="#16264a" stroke-width="2" stroke-linejoin="round"/><path d="${STARI}" fill="none" stroke="#f4efe6" stroke-width="1.6" stroke-dasharray="3 3" stroke-linejoin="round"/>`));
S_('star_button','stars','pink button star felt stitched',110,sv('0 0 100 100',`<path d="${STAR}" fill="#e98aa9" stroke="#c96a8a" stroke-width="2" stroke-linejoin="round"/><path d="${STARI}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3" stroke-linejoin="round"/><circle cx="50" cy="55" r="11" fill="#f4a9c0" stroke="#c96a8a" stroke-width="1.5"/>${[[46,51],[54,51],[46,59],[54,59]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#c96a8a"/>`).join('')}`));
S_('star_spiral','stars','spiral star navy cream retro',110,sv('0 0 100 100',`<defs><clipPath id="ssp"><path d="${STAR}"/></clipPath></defs><g clip-path="url(#ssp)"><rect width="100" height="100" fill="#efe6d2"/><path d="M50 56c0-4 6-4 6 0 0 8-14 8-14 0 0-13 22-13 22 0 0 18-30 18-30 0 0-24 38-24 38 0 0 30-48 30-48 0" stroke="#1f3460" stroke-width="6" fill="none"/></g><path d="${STAR}" fill="none" stroke="#1f3460" stroke-width="2" stroke-linejoin="round"/>`));
S_('heart_chrome','stars','chrome heart puffy silver y2k',110,sv('0 0 100 92',`<defs>${SG('hcg','#ffffff','#d5d8de','#7d828c','#9aa0a8')}</defs><path d="${HEART}" fill="url(#hcg)" stroke="#6f747e" stroke-width="1.5"/><ellipse cx="30" cy="24" rx="9" ry="5" fill="#fff" transform="rotate(-30 30 24)"/>`));
S_('heart_disco','stars','disco heart pink mirror tiles',120,sv('0 0 100 92',`<defs><clipPath id="hdc"><path d="${HEART}"/></clipPath><pattern id="hdp" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#c9577c"/><rect x=".7" y=".7" width="5.6" height="5.6" fill="#f6a9c2"/><rect x="1" y="1" width="2.4" height="2.4" fill="#fff" opacity=".6"/></pattern><radialGradient id="hds" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5c0a2a" stop-opacity=".45"/></radialGradient></defs><g clip-path="url(#hdc)"><rect width="100" height="92" fill="url(#hdp)"/><rect width="100" height="92" fill="url(#hds)"/></g>`));
S_('kiss','love','kiss lipstick mark print red',140,sv('0 0 120 66',`<g fill="#b3122a" opacity=".9"><path d="M4 30C18 20 32 6 46 10c6 2 10 7 14 7s8-5 14-7c14-4 28 10 42 20-15 4-35 2-56 3-21-1-41 1-56-3Z"/><path d="M6 34c16 4 34 5 54 5s38-1 54-5c-12 16-30 28-54 28S18 50 6 34Z"/></g><g stroke="#fff" stroke-opacity=".35" stroke-width="1.2" fill="none">${[20,32,44,56,68,80,92,104].map(x=>`<path d="M${x} ${x<60?18:14}q2 8 0 16M${x+2} 40q-2 9 0 16"/>`).join('')}</g>`));
S_('sash','party','birthday girl sash satin ribbon',270,sv('0 0 270 80',`<defs><linearGradient id="sat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8d6df"/><stop offset=".5" stop-color="#eeb3c3"/><stop offset="1" stop-color="#e29db0"/></linearGradient></defs><path d="M2 56 30 46 22 74Z" fill="#cf8ea2"/><path d="M268 24 240 34 248 6Z" fill="#cf8ea2"/><path d="M20 30 250 8 256 46 26 68Z" fill="url(#sat)"/><text x="138" y="47" text-anchor="middle" transform="rotate(-5 138 40)" font-family="Bodoni Moda,serif" font-size="21" letter-spacing="2" fill="#8a2b45">BIRTHDAY GIRL</text>`));
S_('fav_tag','love','favorite person label tag arrow',150,sv('0 0 140 90',`<path d="M4 10 120 4 128 12 124 24 130 36 122 48 8 54 12 40 4 30 10 20Z" fill="#8a5a3c"/><text x="64" y="26" text-anchor="middle" font-family="Caveat,cursive" font-weight="600" font-size="18" fill="#f4efe6">Favorite</text><text x="70" y="46" text-anchor="middle" font-family="Caveat,cursive" font-weight="600" font-size="18" fill="#f4efe6">person</text><path d="M112 58Q118 76 100 84M100 84l2-10M100 84l9-4" stroke="#8a5a3c" stroke-width="3" fill="none" stroke-linecap="round"/>`));
S_('cupcake','party','cupcake candle birthday sprinkles',110,sv('0 0 100 140',`<defs><pattern id="lin" width="10" height="40" patternUnits="userSpaceOnUse"><rect width="10" height="40" fill="#f4efe6"/><rect width="4" height="40" fill="#e5d9c6"/></pattern></defs><rect x="47" y="8" width="6" height="34" fill="#7fb0e0"/><path d="M50 0c4 4 4 7 0 9-4-2-4-5 0-9Z" fill="#ffb020"/><path d="M14 84H86L78 134H22Z" fill="url(#lin)" stroke="#d6c7b0"/><ellipse cx="50" cy="80" rx="40" ry="14" fill="#fbf3e4"/><ellipse cx="50" cy="66" rx="32" ry="13" fill="#fdf8ef"/><ellipse cx="50" cy="52" rx="22" ry="11" fill="#fffaf2"/>${[[30,70,'#C4122F'],[44,60,'#3d6fd1'],[62,72,'#f7c948'],[70,62,'#ff8fb1'],[38,82,'#5b8a3c'],[56,50,'#C4122F'],[24,82,'#ff8fb1'],[74,80,'#3d6fd1']].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="6" height="2.4" rx="1" fill="${c}" transform="rotate(${x*7%60-30} ${x} ${y})"/>`).join('')}`));
S_('hat_navy','party','party hat navy gold dots elegant',110,sv('0 0 80 110',`<defs><pattern id="hnd" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#1f3460"/><circle cx="7" cy="7" r="2.4" fill="#d8b45a"/></pattern></defs><path d="M40 16 74 102Q40 112 6 102Z" fill="url(#hnd)"/><path d="M40 16 74 102Q60 106 52 107Z" fill="#000" opacity=".18"/><circle cx="40" cy="14" r="11" fill="#2c4a86"/><circle cx="36" cy="10" r="3" fill="#fff" opacity=".3"/>`));
S_('tulips','love','tulips bouquet flowers pink',120,sv('0 0 100 140',`${[[30,40,-12],[50,30,0],[70,42,12]].map(([x,y,r])=>`<path d="M${x} ${y+20}Q${x+r/3} ${y+60} 50 104" stroke="#4e7a34" stroke-width="3" fill="none"/><g transform="rotate(${r} ${x} ${y})"><path d="M${x-12} ${y}Q${x-12} ${y+24} ${x} ${y+24}Q${x+12} ${y+24} ${x+12} ${y}L${x+6} ${y+8}L${x} ${y-4}L${x-6} ${y+8}Z" fill="#f28bb0" stroke="#d76a92" stroke-width="1.5"/></g>`).join('')}<path d="M24 84 76 84 58 136 42 136Z" fill="#d9bf98" stroke="#b89a70"/><path d="M40 96Q50 104 60 96M44 96 36 112M56 96 64 112" stroke="#f6c9d4" stroke-width="4" fill="none" stroke-linecap="round"/>`));
S_('digicam','retro','digital camera yellow y2k compact',170,sv('0 0 150 110',`<defs><pattern id="dcp2" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#f3e7a1"/><circle cx="7" cy="7" r="2.2" fill="#fff"/></pattern></defs><rect x="4" y="12" width="142" height="94" rx="12" fill="url(#dcp2)" stroke="#d9c873" stroke-width="2"/><rect x="18" y="26" width="76" height="62" rx="4" fill="#fff" stroke="#bcb38a" stroke-width="3"/><circle cx="122" cy="42" r="12" fill="#d8d8d8" stroke="#a8a8a8" stroke-width="3"/><circle cx="122" cy="74" r="9" fill="#e9e9e9" stroke="#b0b0b0" stroke-width="2"/><rect x="104" y="4" width="20" height="8" rx="2" fill="#bdbdbd"/><text x="56" y="22" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="7" fill="#8a7e4a">digital</text>`));

/* party invites pack */
S_('coupe','party','cocktail coupe orange spritz glass',130,sv('0 0 120 150',`<path d="M10 30Q60 34 110 30Q104 74 60 76Q16 74 10 30Z" fill="#fff" fill-opacity=".45" stroke="#d6d2cc" stroke-width="2"/><path d="M13 40Q60 44 107 40Q100 72 60 73Q20 72 13 40Z" fill="#f59a3c"/><path d="M13 40Q60 44 107 40Q100 56 60 57Q20 56 13 40Z" fill="#f8b85c"/><circle cx="96" cy="32" r="16" fill="#ffb24d" stroke="#f07c1c" stroke-width="3"/><path d="M60 76V138" stroke="#d6d2cc" stroke-width="4"/><ellipse cx="60" cy="142" rx="30" ry="6" fill="#e6e2dc"/>`));
S_('martini_pink','party','pink martini cocktail cosmopolitan',110,sv('0 0 100 130',`<path d="M6 10H94L50 60Z" fill="#fff" fill-opacity=".5" stroke="#d6d2cc" stroke-width="2"/><path d="M16 20H84L50 56Z" fill="#f4a9c0"/><circle cx="82" cy="14" r="9" fill="#ffd1dc" stroke="#e98aa9" stroke-width="2"/><path d="M50 60V118" stroke="#d6d2cc" stroke-width="3"/><ellipse cx="50" cy="122" rx="24" ry="5" fill="#e6e2dc"/>`));
S_('heart_balloon','party','red foil heart balloon',130,sv('0 0 100 140',`<defs><linearGradient id="hbr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a86"/><stop offset=".35" stop-color="#c8102e"/><stop offset=".6" stop-color="#7d0618"/><stop offset=".8" stop-color="#d8283f"/><stop offset="1" stop-color="#8f0d1f"/></linearGradient></defs><path d="M50 96Q52 120 46 138" stroke="#999" stroke-width="1.3" fill="none"/><path d="${HEART}" fill="url(#hbr)"/><ellipse cx="28" cy="24" rx="10" ry="6" fill="#fff" opacity=".6" transform="rotate(-30 28 24)"/>`));
S_('heart_balloon_s','party','silver foil heart balloon',130,sv('0 0 100 140',`<defs>${SG('hbs','#ffffff','#d5d8de','#7d828c','#9aa0a8')}</defs><path d="M50 96Q52 120 46 138" stroke="#999" stroke-width="1.3" fill="none"/><path d="${HEART}" fill="url(#hbs)"/><ellipse cx="28" cy="24" rx="10" ry="6" fill="#fff" opacity=".8" transform="rotate(-30 28 24)"/>`));
S_('hat_glitter','party','glitter party hat pink sparkly',110,sv('0 0 80 110',`<defs><pattern id="hgl" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#e98aa9"/><circle cx="1.2" cy="1.2" r="1" fill="#fff"/><circle cx="3.6" cy="3.6" r=".8" fill="#b94f74"/></pattern></defs><path d="M40 14 74 100Q40 110 6 100Z" fill="url(#hgl)"/><path d="M6 100Q40 110 74 100" stroke="#fff" stroke-width="7" stroke-dasharray="1 7" stroke-linecap="round" fill="none"/><path d="M40 4l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#f4c6d4"/>`));
S_('candle_star','party','star candle red birthday flame',90,sv('0 0 80 140',`<path d="M40 2c7 9 7 16 0 20-7-4-7-11 0-20Z" fill="#ffb020"/><path d="M40 8c3 5 3 9 0 11-3-2-3-6 0-11Z" fill="#fff3b0"/><path d="M40 22V40" stroke="#333" stroke-width="2"/><path d="M40 40 49 62 74 64 55 80 61 104 40 91 19 104 25 80 6 64 31 62Z" fill="#e23a2e"/><path d="M40 104V136" stroke="#e23a2e" stroke-width="6"/>`));
S_('candle_wavy','party','wavy candle yellow blue',60,sv('0 0 40 150',`<path d="M20 2c5 7 5 12 0 15-5-3-5-8 0-15Z" fill="#ffb020"/><path d="M20 18V28" stroke="#333" stroke-width="2"/><path d="M20 28q10 10 0 20t0 20 0 20 0 20 0 20 0 20" stroke="#f7d65a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M20 28q10 10 0 20t0 20 0 20 0 20 0 20 0 20" stroke="#7fb0e0" stroke-width="4" fill="none" stroke-dasharray="20 20"/>`));
S_('heart_key','love','heart keychain silver charm',100,sv('0 0 80 120',`<defs>${SG('hkg','#ffffff','#d5d8de','#7d828c','#9aa0a8')}</defs><circle cx="40" cy="16" r="12" fill="none" stroke="#9aa0a8" stroke-width="4"/><path d="M40 28V44" stroke="#9aa0a8" stroke-width="3"/><g transform="translate(10 44) scale(.6)"><path d="${HEART}" fill="url(#hkg)" stroke="#7d828c" stroke-width="2"/></g>`));
S_('stamp_love','love','love stamp rubber circle post',130,sv('0 0 120 120',`<g opacity=".88" fill="none" stroke="#b3122a"><circle cx="60" cy="60" r="54" stroke-width="4"/><circle cx="60" cy="60" r="44" stroke-width="2" stroke-dasharray="3 3"/></g><text x="60" y="70" text-anchor="middle" font-family="Mrs Saint Delafield,cursive" font-size="38" fill="#b3122a" opacity=".9">Love</text><text x="60" y="36" text-anchor="middle" font-family="Archivo Black" font-size="9" letter-spacing="2" fill="#b3122a" opacity=".9">SPECIAL DELIVERY</text><text x="60" y="94" text-anchor="middle" font-family="Archivo Black" font-size="9" letter-spacing="2" fill="#b3122a" opacity=".9">14 · 02</text>`));
S_('star_bubble_pink','stars','pink bubble star puffy',110,sv('0 0 100 100',`<defs>${SG('sbp','#ffe3ee','#f6a9c2','#c9577c','#e98aa9')}</defs><path d="${STAR}" fill="url(#sbp)" stroke="#c9577c" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="40" cy="34" rx="7" ry="4" fill="#fff" transform="rotate(-30 40 34)"/>`));

S_('wax_seal','love','wax seal red wedding envelope initials',100,sv('0 0 100 100',`<path d="M50 4C62 2 70 10 80 12 90 18 92 30 96 40 98 54 92 62 94 74 88 86 76 90 64 96 50 98 38 94 26 94 12 86 8 74 2 62 6 50 2 38 10 26 16 14 30 10 38 4Z" fill="#8f1027"/><circle cx="50" cy="50" r="30" fill="#a8162f" stroke="#6f0a1d" stroke-width="2"/><circle cx="50" cy="50" r="24" fill="none" stroke="#c9374e" stroke-width="1.5"/><text x="50" y="58" text-anchor="middle" font-family="Mrs Saint Delafield,cursive" font-size="26" fill="#f0b9c2">E&amp;N</text><path d="M30 30Q38 24 46 26" stroke="#fff" stroke-opacity=".3" stroke-width="3" fill="none"/>`));
S_('silk_bow','love','ivory silk bow ribbon wedding elegant',150,sv('0 0 140 100',`<defs><linearGradient id="slk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf2"/><stop offset=".5" stop-color="#efe3d2"/><stop offset="1" stop-color="#d9c7ae"/></linearGradient></defs><path d="M70 42C48 8 8 10 8 30s34 30 62 12Z" fill="url(#slk)" stroke="#cdb99c" stroke-width="1.5"/><path d="M70 42C92 8 132 10 132 30S98 60 70 42Z" fill="url(#slk)" stroke="#cdb99c" stroke-width="1.5"/><path d="M64 46 30 96 46 88 54 98 70 50ZM76 46 110 96 94 88 86 98 70 50Z" fill="url(#slk)" stroke="#cdb99c" stroke-width="1.5"/><rect x="61" y="33" width="18" height="20" rx="7" fill="#efe3d2" stroke="#cdb99c" stroke-width="1.5"/>`));
S_('pressed','love','pressed flowers dried sprig romantic pink',130,sv('0 0 110 150',`<path d="M60 148Q52 100 58 40M58 90Q36 70 30 46M58 70Q80 56 88 34" stroke="#8a9a6a" stroke-width="2.2" fill="none"/>${[[58,36,'#e8a9b8'],[30,42,'#f1c4cf'],[88,30,'#e8a9b8'],[46,62,'#f6d6dc'],[74,52,'#f1c4cf']].map(([x,y,c])=>`<g>${[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-6}" rx="4.5" ry="7" fill="${c}" opacity=".9" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="2.4" fill="#d9a441"/></g>`).join('')}${[[66,110,30],[50,122,-30],[64,96,40]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="3.5" fill="#9fae7c" transform="rotate(${r} ${x} ${y})"/>`).join('')}`));
S_('rings','love','wedding rings gold engagement',110,sv('0 0 120 80',`<defs><linearGradient id="gld" x1="0" x2="1"><stop offset="0" stop-color="#9c7a2e"/><stop offset=".5" stop-color="#f6e2a0"/><stop offset="1" stop-color="#8a6a22"/></linearGradient></defs><ellipse cx="44" cy="44" rx="30" ry="28" fill="none" stroke="url(#gld)" stroke-width="7"/><ellipse cx="76" cy="40" rx="30" ry="28" fill="none" stroke="url(#gld)" stroke-width="7"/><path d="M70 10l6-8 6 8-6 6Z" fill="#eaf6ff" stroke="#b9c7d4"/>`));

const FX={none:'Original',bw:'B&W',half:'Halftone',riso:'Riso grain',duopink:'Duotone pink',duoblue:'Duotone blue',duoyellow:'Duotone yellow',duored:'Duotone red',duolime:'Duotone lime'};
const FLAT=['squig','tape','washi_red','washi_dots','washi_ging','confetti','postmark','passport','underline','circle_d','squiggle','arrow','arrow_curly','swirl','sparkle_d','star_d','heart_d','staple','asterisk','flower_d','crown'];for(const k of FLAT)if(STK[k])STK[k].flat=true;
const CATS={all:'All',graphic:'Graphic',beauty:'Beauty & style',party:'Nightlife & party',love:'Love',retro:'Retro',travel:'Travel',food:'Food & drink',stationery:'Stationery',doodle:'Doodles',stars:'Stars & badges'};
const CUTF=['free','star','blob','arch','cut','circle','wavy'];
const EDGES={auto:'Auto',cut:'Die-cut',flat:'Flat'};
const isCut=it=>it.edge!==undefined?!!it.edge:((DB.edge||'auto')==='auto'?!(STK[it.k]&&STK[it.k].flat):DB.edge==='cut');

/* =============== DIE-CUT CACHE =============== */
// A die-cut sticker is drawn through the SVG filter once, into a PNG (blob URL) that is reused everywhere, so the filter never runs live.
// Until its PNG is ready a sticker shows with the live filter and carries data-dc; when the PNG is ready every copy is swapped.
// Keys: 'L:…' = sticker on the page (filter #diecut), 'T:…' = thumbnail in the sticker grid (filter #diecut-sm).
const DC=new Map(),dcQ=[],DCV={L:{f:'diecut',p:30,R:Math.max(2,Math.min(3,devicePixelRatio||1))},T:{f:'diecut-sm',p:12,R:3}};let dcBusy=false;
const vbAR=svg=>{const v=((svg.match(/viewBox="([^"]+)"/)||[])[1]||'0 0 1 1').split(/[\s,]+/).map(Number);return v[3]/v[2]};
const svgBody=svg=>w=>{const h=w*vbAR(svg);return{h,body:svg.replace('<svg ',`<svg width="${w}" height="${h}" overflow="visible" `)}};
const srcIds=new Map(),srcId=src=>srcIds.get(src)||(srcIds.set(src,'u'+srcIds.size),srcIds.get(src));
function dcStage(key,w,live,make){const c=DC.get(key);
  if(c&&c.url)return `<div class="stkp" style="width:${w}px;height:${c.h}px"><img src="${c.url}" alt="" style="left:${-c.p}px;top:${-c.p}px;width:${w+2*c.p}px"></div>`;
  if(!c)dcJob(key,w,make);
  return `<div class="stkc"${c&&c.fail?'':` data-dc="${key}"`} style="width:${w}px">${live}</div>`}
function dcThumb(key,w,live,make){const c=DC.get(key);
  if(c&&c.url)return `<img class="dct" src="${c.url}" alt="" style="width:${w+2*c.p}px;margin:${-c.p}px">`;
  if(!c)dcJob(key,w,make);
  return c&&c.fail?live:live.replace('<svg ',`<svg data-dc="${key}" `)}
function dcJob(key,w,make){DC.set(key,{});dcQ.push({key,w,make});if(!dcBusy)dcRun()}
const idle=()=>new Promise(r=>window.requestIdleCallback?requestIdleCallback(r,{timeout:300}):setTimeout(r,16));
async function dcRun(){dcBusy=true;
  while(dcQ.length){const j=dcQ.shift(),V=DCV[j.key[0]];
    try{const {h,body}=await j.make(j.w);DC.set(j.key,{url:await dcRaster(body,j.w,h,V),h,p:V.p})}
    catch(e){console.warn('Die-cut cache: using the live filter for',j.key,e);DC.set(j.key,{fail:1})}
    for(const el of document.querySelectorAll(`[data-dc="${j.key}"]`))el.outerHTML=j.key[0]==='T'?dcThumb(j.key,j.w,el.outerHTML.replace(/ data-dc="[^"]*"/,'')):dcStage(j.key,j.w,el.innerHTML);
    await idle()}
  dcBusy=false}
async function dcRaster(body,w,h,{f,p,R}){const W=w+2*p,H=h+2*p,fonts=await fontFaces(body);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W*R}" height="${H*R}" viewBox="${-p} ${-p} ${W} ${H}"><defs>${fonts?`<style>${fonts}</style>`:''}${document.getElementById(f).outerHTML}</defs><g filter="url(#${f})">${body}</g></svg>`;
  const img=await loadI('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg));if(fonts)await new Promise(r=>setTimeout(r,80));
  const c=document.createElement('canvas');c.width=Math.ceil(W*R);c.height=Math.ceil(H*R);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  return URL.createObjectURL(await new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('toBlob failed')),'image/png')))}
// An SVG drawn as an image can't see the page's web fonts, so stickers with <text> get their Google Fonts embedded as data URLs
let gfCss=null;const fontURL={};
const toDataURL=url=>fontURL[url]||(fontURL[url]=fetch(url).then(r=>r.blob()).then(b=>new Promise(ok=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.readAsDataURL(b)})));
async function fontFaces(body){
  const fams=new Set();for(const m of body.matchAll(/font-family="([^"]+)"/g))for(const f of m[1].split(','))fams.add(f.trim().replace(/['"]/g,''));
  if(!fams.size)return '';
  // the stylesheet <link> has crossorigin, so this fetch can reuse the cached CORS response
  const css=await(gfCss||(gfCss=fetch(document.querySelector('link[rel=stylesheet][href*="fonts.googleapis"]').href).then(r=>{if(!r.ok)throw new Error('fonts css '+r.status);return r.text()}).catch(e=>{gfCss=null;throw e})));
  const faces=css.split('/*').map(b=>({sub:b.slice(0,b.indexOf('*/')).trim(),face:b.slice(b.indexOf('@font-face'))})).filter(b=>b.face.startsWith('@font-face'));
  const out=[];
  for(const fam of fams){const mine=faces.filter(b=>(b.face.match(/font-family:\s*'([^']+)'/)||[])[1]===fam),use=mine.some(b=>b.sub==='latin')?mine.filter(b=>b.sub==='latin'):mine;
    for(const b of use){const url=(b.face.match(/url\(([^)]+)\)/)||[])[1];if(url)out.push(b.face.replace(url,await toDataURL(url)))}}
  return out.join('\n')}

/* =============== TEXT, FRAMES, PALETTES =============== */
const TSTY={caps:'Elegant caps',foil:'Foil balloon',glit:'Glitter',rx:'Cut-outs: textured',rm:'Cut-outs: mono',rn:'Cut-outs: colour',bod:'Editorial',heavy:'Poster',groovy:'Groovy',bagel:'Bubble',outl:'Outline',cond:'Tall',rub:'Headline',mag:'Magazine',scp:'Script',hand:'Handwriting',mas:'Typewriter',lbl:'Label maker',box:'Box',neon:'Neon',pst:'Post-it',bub:'Sticker',chr:'Chrome',cur:'Curved'};
const FRAMES={wavy:'Wavy',star:'Starburst',blob:'Blob',arch:'Arch',circle:'Circle',cut:'Die-cut',polaroid:'Polaroid',film:'Film strip',ruta:'Red gingham',rosa:'Pink gingham',vykort:'Postcard',tejp:'Taped',rivet:'Torn',free:'Cut-out',ingen:'None'};
const BASECOLS=['#C4122F','#47131C','#ff4f8b','#FFD7E7','#f7e27e','#ff7a2e','#2f5fd0','#2f7a4d','#141113','#ffffff'];
const PALS={
  denim:{n:'Denim',c:['#1f3460','#9fb6d8','#f4efe6','#6f86b0'],bg:['denim','polka_navy']},
  glam:{n:'Glam',c:['#0f0d0e','#e0218a','#d8b45a','#7d828c'],bg:['glitter_s','white']},
  bordeaux:{n:'Bordeaux',c:['#5c1424','#F6D9DF','#c9a66b','#0f0d0e'],bg:['bordeaux','cotton']},
  sage:{n:'Sage',c:['#3f5a2a','#9c6b4a','#0f0d0e','#c4cfb2'],bg:['sage','linen']},
  butter:{n:'Butter',c:['#4a2c21','#c3a27a','#0f0d0e','#f7e27e'],bg:['butter','dotgrid']},
  noir:{n:'Noir',c:['#0f0d0e','#C4122F','#555','#0f0d0e'],bg:['crumpled','black']},
  holo:{n:'Holo',c:['#8a6fd0','#e0218a','#3fc1e8','#0f0d0e'],bg:['holo','white']},
  riso:{n:'Riso',c:['#1d3fd8','#ff3d8b','#ffe600','#0f0d0e'],bg:['halftone','cobalt']},
  gig:{n:'Gig poster',c:['#e8342c','#ffe600','#0f0d0e','#f4efe6'],bg:['sunburst','yellow']},
  acid:{n:'Acid',c:['#0f0d0e','#c6f432','#c9b6ff','#ff3d8b'],bg:['lime','wavy']},
  cherry:{n:'Cherry cola',c:['#47131C','#C4122F','#FFD7E7','#141113'],bg:['str_cp','white']},
  cotton:{n:'Cotton candy',c:['#e75480','#ff9fc0','#5b2a86','#2f5fd0'],bg:['cotton','dot_pw']},
  y2k:{n:'Y2K chrome',c:['#141113','#ff4fbf','#3fc1e8','#8a8f98'],bg:['chrome','checker_bw']},
  matcha:{n:'Matcha',c:['#3f5a2a','#e98aa9','#141113','#8c6b3f'],bg:['ggreen','matcha']},
  riviera:{n:'Riviera',c:['#1f4fa3','#e4572e','#f2b134','#0b2a4a'],bg:['str_bc','lemon']},
  mono:{n:'Monochrome',c:['#141113','#555','#999','#141113'],bg:['white','grid']},
  barbie:{n:'Barbie',c:['#e0218a','#141113','#ff8fc8','#e0218a'],bg:['gpink','checker_pw']},
  leo:{n:'Wild',c:['#3a2414','#C4122F','#141113','#b0783a'],bg:['leopard','cherry']}
};
const WORDS=[['HAPPY BIRTHDAY','foil'],['30','glit'],['BIRTHDAY PARTY','rx'],['HAPPY BIRTHDAY','rx'],['BIRTHDAY GIRL','rx'],['XOXO','rx'],['BEST FRIENDS','rx'],['THANK YOU','rx'],['your life, edited','rn'],['main character energy','scp'],['romanticize it','mag'],['it girl','neon'],['soft life','hand'],['out of office','lbl'],['plot twist','box'],['the year of yes','mag'],['dirty thirty','rn'],['unbothered','chr'],['hot girl walk','bub'],['chapter 30','mag'],['BESTIES','rn'],['IYKYK','lbl'],['main character','scp'],['lucky is to have you.','mas'],['HAPPY BIRTHDAY','rub'],['xoxo','neon'],['bon voyage','scp'],['core memory','box'],['the girls','hand'],['in my era','mag'],['on repeat','lbl'],['best day ever','cur'],['wish you were here','hand'],['the one','neon'],['photo dump','box'],['you & me','scp']];
const RFONTS=["'Abril Fatface'","'Archivo Black'","Anton","'DM Serif Display'","'Courier Prime'","'Bebas Neue'","'Special Elite'","'Playfair Display'"];
const RBG=['#fff','#141113','#efebe3','#C4122F','#FFD7E7','#f7e27e','#fff','#cfe6f7','#47131C'];

/* =============== FORMATS & TEMPLATES =============== */
const FMT={
  book:{n:'book',s:[{k:'spread',l:'Spread',w:1200,h:840,sp:2,g:'dark'}]},
  card:{n:'card',s:[{k:'front',l:'Front',w:700,h:980,sp:1},{k:'inside',l:'Inside',w:1400,h:980,sp:2,g:'fold'}]},
  postcard:{n:'postcard',s:[{k:'front',l:'Front',w:1200,h:800,sp:1},{k:'back',l:'Back',w:1200,h:800,sp:1,deco:'back'}]},
  story:{n:'story',s:[{k:'story',l:'Story',w:1080,h:1920,sp:1}]}
};
// shorthand: s=sticker, t=text, p=photo frame, x=paper scrap
const BACK=(note,c='#0f0d0e',to='to: my favourite person')=>({bg:['white'],i:[['t','hand',note,c,300,300,-2,.75],['x','lemon',240,260,200,615,-5],['p','polaroid',180,200,190,610,-7],['s','tape',190,470,-4,.45],
 ['t','hand',to,'#0f0d0e',900,500,0,.5],['s','stamp_heart',1126,236,4,1.05],['s','postmark',900,150,-6,.85],['t','lbl','from: me','#0f0d0e',440,730,-3,.45]]});
const TPL={
 book:[
  {n:"Girls' night",sw:'#5c1424',dark:1,sf:{spread:{bg:['bordeaux','cotton'],i:[
   ['t','scp',"It's girls'",'#F6D9DF',300,130,-6,.65],['t','bod','night out','#F6D9DF',300,240,0,.62],['s','disco',110,560,0,1.1],['s','envelope',330,520,-8,1.4],['p','polaroid',220,250,400,560,6],
   ['s','heart_key',520,760,10,.7],['t','mas','glitter, gossip &\ngood vibes only','',230,760,-3,.62],
   ['p','film',190,140,800,380,-4,.85],['p','cut',300,380,1000,420,5],['s','martini_pink',730,700,-8,.9],['s','kiss',1080,760,-12,.7],['s','star_chrome',1130,120,10,.6],['t','lbl','sat · 9 pm','#5c1424',870,770,-3,.55]]}}},
  {n:'Birthday girl',sw:'#F6D9DF',sf:{spread:{bg:['white','cotton'],i:[
   ['t','rx','BIRTHDAY','',300,120,-3,.82],['t','rx','GIRL','',330,255,3,1.15],
   ['x','news',400,390,290,580,-4],['p','polaroid',300,330,280,575,-5],['p','circle',170,170,480,720,0,1,'bw'],['s','star_chrome',85,420,-12,.75],['s','kiss',120,770,-10,.75],['s','star_glitter_g',520,420,10,.55],
   ['p','cut',320,390,830,360,4],['s','sash',840,140,-6,.95],['p','polaroid',220,250,1040,560,-6],['s','cupcake',750,700,-6,.85],['s','fav_tag',1060,790,-4,.75],['s','star_navy',1130,330,12,.6],
   ['t','mas','the birthday edit · vol. 30','',880,795,-2,.6]]}}},
  {n:'Birthday boy',sw:'#1f3460',dark:1,sf:{spread:{bg:['pin_navy','lemon'],i:[
   ['t','rx','BIRTHDAY','',300,125,-3,.82],['t','rx','BOY','',320,260,3,1.2],['x','tartan',400,380,290,580,-4],['p','polaroid',300,330,280,575,-5],
   ['s','hat_navy',470,400,12,.8],['s','star_spiral',90,700,-10,.7],['s','star_chrome_blue',520,760,8,.6],
   ['p','cut',320,390,830,360,4,1,'bw'],['p','polaroid',220,250,1040,570,-6],['s','tape',1040,445,-4,.45],['s','star_chrome',1120,140,10,.6],['s','bottle',740,700,-8,.9],
   ['t','mas','est. 1996 · still cool','',900,800,-2,.6],['t','lbl','the big 3-0','#1f3460',700,110,-5,.55]]}}},
  {n:'Moodboard',sw:'#f4f1ec',sf:{spread:{bg:['white','lemon'],i:[
   ['t','hand',"Always be\ndelusional about\nwhat's possible.",'#C4122F',255,145,-2,.74],
   ['x','grid',400,360,270,565,-5],['p','cut',280,340,230,560,-6],['p','polaroid',210,240,430,610,6],['s','tape',230,385,-4,.55],['s','clip',440,465,10,.6],['t','mas','note to self','',430,790,3,.58],['s','cherries',85,765,-10,.68],
   ['x','news',360,420,815,360,-4],['p','polaroid',290,330,800,340,-3],['p','cut',220,270,1015,455,7,1,'bw'],['s','tape',800,165,-2,.58],
   ['x','white',330,280,920,705,-2],['t','heavy','Coffee.\nCoffee.\nCoffee.','#0f0d0e',915,705,-2,.44],['s','receipt',685,665,-10,.68],['s','dice',1135,795,-12,.58],['s','star_d',1135,105,0,.42],['t','lbl','2026','#C4122F',1080,245,6,.48]]}}},
  {n:'Year in review',sw:'#e9e5df',sf:{spread:{bg:['white','white'],i:[
   ['p','ingen',600,840,300,420,0,1,'bw'],['t','outl','2026','#ffffff',300,700,-3,1.1],['t','lbl','the year that was','#0f0d0e',190,90,-2,.5],['p','polaroid',200,230,500,215,8],['s','tape',500,90,4,.5],
   ['t','bod','the year\nin review','#0f0d0e',880,160,0,.64],['t','mas','01  moved home\n02  said yes more\n03  learned to slow down\n04  core memories: many','',880,375,-1,.66],
   ['x','kraft',440,300,910,655,3],['p','cut',220,260,790,645,-6,1,'bw'],['p','circle',210,210,1010,625,0,1],['s','barcode',1110,85,8,.55],['t','hand','more of this,\nplease','#C4122F',1060,800,-4,.48],['s','sparkle_d',1125,470,0,.42]]}}},
  {n:'Summer trip',sw:'#cfe6f7',sf:{spread:{bg:['white','sky'],i:[
   ['t','scp','summer in','#1f5fae',230,100,-4,.48],['t','bod','Mallorca','#1f5fae',300,200,0,.64],
   ['x','kraft',330,370,310,560,4],['p','polaroid',280,320,290,555,-5],['p','tejp',220,170,465,705,6],['s','stamp_plane',505,410,10,.72],['s','ticket',140,775,-6,.48],
   ['p','tejp',380,260,860,245,3],['p','polaroid',230,260,1035,520,-6],['p','circle',190,190,785,565,0,1],['s','lemon',1125,330,0,.45],['s','olive',705,770,10,.58],
   ['t','hand','best week\nof the year','#1f5fae',930,775,-4,.55],['s','passport',1115,90,8,.52],['t','lbl','34°C','#1f5fae',690,415,-8,.5]]}}},
  {n:'Besties',sw:'#FFD7E7',sf:{spread:{bg:['cotton','white'],i:[
   ['t','rn','BESTIES','',300,105,-3,.78],['x','lined',460,330,300,505,2],['p','polaroid',240,280,190,480,-7],['p','polaroid',240,280,410,520,6],['s','bow',300,330,0,.55],
   ['s','heart_felt',540,735,10,.55],['t','hand','us, always','#C4122F',255,770,-3,.6],
   ['t','scp','since 2014','#C4122F',900,115,-5,.55],['x','cotton',430,340,905,440,-3],['p','film',200,150,790,425,-4,.8],['p','circle',210,210,1030,435,0,1,'bw'],['s','tape',790,295,-8,.45],
   ['t','mas','inside jokes: 847\ntrips together: 12\nbad decisions: classified','',900,705,-1,.66],['s','ace',1130,785,12,.55],['s','cherries',690,690,-10,.55]]}}}
 ],
 card:[
  {n:'Cheers',sw:'#d8283f',dark:1,sf:{front:{bg:['candy_wide'],i:[
   ['x','cotton',560,760,350,520,3,'wavy'],['p','cut',340,420,360,560,-3,1,'bw'],['s','hat_glitter',360,320,-10,.9],['s','disco',570,180,0,1],['s','coupe',130,250,-14,.9],
   ['t','hand','cheers to\nthe best','#b3122a',160,720,-10,.6],['s','star_glitter_g',580,780,10,.6],['s','star_glitter_g',130,880,-6,.45],['t','hand','35 and so pretty!','#0f0d0e',450,850,-6,.5]]},
   inside:{bg:['white','white'],i:[['s','martini_pink',330,330,-8,1.6],['p','polaroid',200,230,420,650,6],['s','kiss',200,830,-10,.8],
   ['t','hand',"Here's to another\nyear of you.\nLet's celebrate\nproperly.\n\nxx",'#b3122a',1050,440,-1,.82],['s','heart_key',1290,820,10,.8]]}}},
  {n:'Happy birthday',sw:'#ffffff',sf:{front:{bg:['white'],i:[
   ['t','rx','HAPPY','',350,135,-3,.95],['t','rx','BIRTHDAY','',350,270,2,.74],
   ['x','news',420,440,350,615,4],['p','polaroid',350,370,330,610,-4],['p','circle',170,170,560,770,0,1,'bw'],
   ['s','star_chrome',105,470,-10,.8],['s','star_glitter_g',595,460,8,.55],['s','kiss',140,860,-12,.8],['t','mas','another lap around the sun','',400,935,-2,.52]]},
   inside:{bg:['white','white'],i:[['s','sash',340,150,-6,1.2],['x','grid',380,420,330,500,-4],['p','tejp',280,330,320,495,-6],['p','polaroid',170,190,490,690,7],['s','fav_tag',170,820,-6,.85],['s','star_chrome_blue',540,300,10,.6],
   ['t','hand',"Happy birthday to\nmy favourite person.\nHere's to another\nyear of you.",'#0f0d0e',1050,400,-1,.78],['t','rx','XOXO','',1060,760,-3,.8],['s','kiss',1290,880,8,.6]]}}},
  {n:'Thank you',sw:'#f7e27e',sf:{front:{bg:['butter'],i:[
   ['t','rx','THANK','',350,165,-3,.95],['t','rx','YOU','',370,305,3,1.15],['x','white',420,430,350,630,-4],['p','polaroid',330,360,330,625,-3],['s','tulips',575,770,8,1],
   ['s','star_button',115,520,-10,.65],['t','hand','for everything','#0f0d0e',300,905,-3,.58]]},
   inside:{bg:['white','white'],i:[['s','envelope',320,370,-6,1.3],['p','polaroid',200,220,470,640,7],['s','tape',470,520,-4,.4],['s','star_sequin',170,760,-8,.7],
   ['t','hand',"Thank you for\neverything. It meant\nthe world to me.\n\nlove,",'#0f0d0e',1050,440,-1,.82]]}}},
  {n:'Love letter',sw:'#F6D9DF',sf:{front:{bg:['cotton'],i:[
   ['x','lined',470,240,350,165,-3],['t','scp','you & me','#C4122F',350,160,-6,.75],['p','arch',330,440,300,580,-3,1,'bw'],['p','polaroid',190,220,520,705,8],['s','tape',300,370,0,.5],
   ['s','heart_felt',150,835,-10,.6],['s','lips',560,465,-12,.48],['t','mas','est. 2019','',525,905,3,.58]]},
   inside:{bg:['white','white'],i:[['s','envelope',320,370,-6,1.3],['p','polaroid',190,210,465,625,6],['s','rose',195,805,-10,.7],['t','hand','open when you\nmiss me','#C4122F',240,640,-3,.46],
   ['t','bod','reasons\nI love you','#C4122F',1050,195,0,.5],['t','mas','1.\n2.\n3.\n4.','',990,520,-1,1.15],['s','heart_d',1290,865,10,.45],['s','stamp_heart',1290,140,8,.6]]}}},
  {n:'Mon chéri',sw:'#b3122a',dark:1,sf:{front:{bg:['cotton'],i:[
   ['x','white',560,800,350,490,0,'wavy'],['t','scp','mon','#b3122a',350,190,-4,.8],['s','cherries',350,470,0,2.5],['t','scp','chéri','#b3122a',350,760,-4,.9],
   ['p','circle',170,170,565,855,0,1,'bw'],['s','kiss',135,860,-12,.7]]},
   inside:{bg:['white','white'],i:[['x','candy_wide',360,420,330,470,-4],['p','polaroid',280,310,330,460,-6],['s','cherries',525,735,10,.9],['s','tape',330,315,-4,.45],
   ['t','hand',"You're my favourite\nperson to do\nnothing with.\n\nall my love,",'#b3122a',1050,440,-1,.85],['s','heart_d',1290,860,10,.45]]}}},
  {n:'Stay weird',sw:'#e9e5df',sf:{front:{bg:['white'],i:[
   ['t','rn','STAY\nWEIRD','',350,185,-3,1],['x','grid',430,430,350,610,4],['p','circle',360,360,320,600,0,1,'bw'],['p','polaroid',180,200,545,725,9],
   ['s','daisy',135,835,-10,.68],['s','eyes',545,430,-8,.55],['t','lbl','never change','#0f0d0e',330,915,-2,.5]]},
   inside:{bg:['white','white'],i:[['s','eyes',330,235,-6,1],['x','lemon',380,400,320,610,3],['p','cut',250,290,300,610,-4,1,'bw'],['p','circle',170,170,470,750,0,1],['s','tape',300,470,-3,.5],
   ['t','hand','You are the most\nfun person I know.\nNever change.\n\nxx','#0f0d0e',1050,450,-2,.85],['s','daisy',1285,845,0,.55]]}}},
  {n:'Welcome, little one',sw:'#cfe6f7',sf:{front:{bg:['sky'],i:[
   ['t','scp','welcome to','#1f3f8f',350,140,-4,.52],['t','bod','the world','#1f3f8f',350,245,0,.56],
   ['x','lemon',440,440,350,590,3],['p','circle',380,380,340,580,0,1],['p','polaroid',170,190,545,740,8],['s','bow',340,400,0,.45],
   ['s','star_silver',115,470,-8,.6],['s','star_d',585,410,0,.5],['t','lbl','little one','#1f3f8f',290,860,-3,.65],['t','mas','born 08.12.26','',290,930,0,.55]]},
   inside:{bg:['white','white'],i:[['t','mas','3.4 kg · 51 cm\n04:12 am','',350,170,0,.85],['x','cotton',380,400,330,535,-3],['p','polaroid',280,310,320,530,-5],['p','circle',160,160,485,690,0,1],
   ['s','star_silver',150,780,10,.7],['t','hand','the newest\nfavourite person','#1f3f8f',380,865,-3,.5],
   ['t','hand','Congratulations to\nthe proud parents!\nSo happy for you.\n\nlove,','#1f3f8f',1050,450,-1,.85],['s','bow',1285,140,0,.55]]}}},
  {n:'Promotion',sw:'#0f0d0e',dark:1,sf:{front:{bg:['white'],i:[
   ['t','bod','BOSS','#C4122F',350,140,0,1.55],['t','mas','THE PROMOTION ISSUE · DEC 2026','',350,262,0,.62],
   ['p','cut',420,520,350,560,0,1,'bw'],['p','polaroid',150,170,140,500,-8],['s','tape',140,395,-6,.4],['s','burst_y',560,380,0,.85],['t','heavy','NEW\nTITLE','#0f0d0e',560,382,8,.22],
   ['t','mas','exclusive:\nhow she did it','',150,720,-3,.62],['t','mas','inside: the\ncorner office','',560,780,3,.58],['s','barcode',130,905,0,.55],['t','scp','congrats, boss','#C4122F',470,905,-5,.38]]},
   inside:{bg:['white','white'],i:[['x','lined',480,560,330,460,-3],['t','mas','MEMO\n\nTo: you\nRe: your promotion\n\nWell deserved.\nCelebrate properly.','',330,440,-3,.82],
   ['s','clip',170,195,-10,.8],['p','polaroid',170,190,545,650,8],['s','cheers',200,830,-8,.75],
   ['t','hand',"You worked so hard\nfor this. Enjoy it,\nyou deserve it.\n\ncheers,",'#0f0d0e',1050,430,-1,.85],['s','bottle',1290,800,10,.9],['t','lbl','corner office era','#0f0d0e',990,860,-3,.55]]}}}
 ],
 postcard:[
  {n:'Love mail',sw:'#b3122a',dark:1,sf:{front:{bg:['love_border'],i:[
   ['t','bod','POST CARD','#b3122a',380,140,0,.6],['p','polaroid',300,330,320,450,-5],['s','tape',320,290,-3,.45],
   ['s','stamp_heart',920,230,6,1.1],['s','stamp_love',1050,370,-10,.95],['t','hand',"You're my favourite part\nof every day.",'#b3122a',820,540,-3,.6],['t','scp','be mine','#b3122a',870,680,-6,.55],['s','heart_felt',560,680,10,.5]]},
   back:BACK('Sending you all\nmy love today\nand every day.\n\nxx','#b3122a')}},
  {n:'Hello',sw:'#c4956a',sf:{front:{bg:['cork'],i:[
   ['t','rx','HELLO','',600,135,-2,1.25],['p','polaroid',300,340,320,470,-6],['p','polaroid',300,340,640,495,5],['p','cut',230,270,935,440,-3],
   ['s','pushpin',320,300,0,.8],['s','pushpin',650,325,0,.8],['s','postit_y',1000,690,6,.75],['t','hand','from stockholm','#0f0d0e',1000,688,6,.48],['s','star_chrome',140,700,-10,.7]]},
   back:BACK('Long time no see!\nThinking of you\nfrom up here.\n\nxx')}},
  {n:'Greetings from',sw:'#cfe6f7',sf:{front:{bg:['white'],i:[
   ['p','ingen',1100,500,600,290,0,1],['x','sky',250,280,1010,475,6],['p','polaroid',210,240,1005,465,7],['s','tape',1005,340,-4,.5],
   ['t','scp','Greetings from','#d9693a',330,585,-6,.5],['t','cond','MALLORCA','#1f5fae',590,705,-1,.82],
   ['s','olive',1060,745,-14,.65],['s','lemon',130,710,0,.55],['s','stamp_plane',140,120,-8,.75],['t','lbl','N° 07','#1f5fae',270,85,-4,.45]]},
   back:BACK('Wish you were here.\nThe sea is warm,\nthe wine is cold.\n\nxx','#1f5fae')}},
  {n:'Wish you were here',sw:'#FFFDE9',sf:{front:{bg:['lemon'],i:[
   ['x','news',420,460,360,400,4],['p','polaroid',340,380,340,390,-5],['p','polaroid',220,250,545,525,7],['s','tape',340,200,-3,.55],
   ['t','scp','wish you\nwere here','#C4122F',900,275,-6,.65],['t','mas','somewhere sunny\njuly 2026','',900,495,-2,.72],['s','lemon',1080,655,0,.5],['s','ticket',830,680,-6,.5]]},
   back:BACK('Missing you already.\nSee you soon!\n\nxx','#C4122F')}},
  {n:'Thank you',sw:'#ffffff',sf:{front:{bg:['white'],i:[
   ['x','cotton',420,460,300,410,-4],['p','polaroid',330,370,290,400,-6],['p','circle',170,170,475,600,0,1],['s','tape',290,205,-4,.5],
   ['t','bod','thank you','#0f0d0e',820,255,0,.82],['t','scp','so much','#C4122F',940,385,-6,.5],['x','lined',300,180,820,590,3],['t','hand','for everything','#0f0d0e',820,590,3,.48],['s','rose',1085,655,10,.72],['s','heart_felt',650,700,-10,.45]]},
   back:BACK('Thank you for\neverything. It meant\nthe world to me.\n\nlove,')}},
  {n:'Save the date',sw:'#f6e7e3',sf:{front:{bg:['blush'],i:[
   ['x','ivory',400,520,320,410,-3],['p','arch',330,450,315,405,-2,1,'bw'],['s','silk_bow',315,190,0,.85],['s','pressed',150,660,-18,1],['s','wax_seal',470,640,8,.8],
   ['t','caps','save the date','#5c1424',840,130,0,1],['t','bod','08 · 08 · 27','#5c1424',840,265,0,.6],['s','rings',840,385,0,.6],
   ['t','scp','Ella & Noah','#a8862e',840,495,-4,.78],['t','caps','Stockholm · Sweden','#5c1424',840,630,0,.75],['t','hand','formal invitation to follow','#5c1424',840,700,-2,.45]]},
   back:{bg:['ivory'],i:[['t','scp','with love','#a8862e',290,200,-4,.6],['t','hand','Save the evening for us.\nDinner, dancing and\nfar too much champagne.\n\nE & N','#5c1424',300,440,-1,.72],
   ['s','pressed',470,690,20,.8],['t','hand','to: our favourite people','#5c1424',900,500,0,.5],['s','wax_seal',1120,240,6,.95]]}}}
 ],
 story:[
  {n:'Cheers to you',sw:'#d8283f',dark:1,sf:{story:{bg:['candy_wide'],i:[
   ['x','cotton',880,1320,540,1010,2,'wavy'],['t','foil','CHEERS','#d8283f',540,330,-3,1.2],['p','cut',560,680,540,1000,-3,1,'bw'],
   ['s','heart_balloon',210,640,-10,2],['s','heart_balloon',880,600,10,1.6],['s','coupe',830,1390,8,1.7],['s','kiss',250,1450,-10,1.5],['s','star_glitter_g',890,880,12,1],
   ['t','hand','to you, always','#b3122a',540,1600,-4,1.1],['t','lbl','14 · 02','#b3122a',540,1810,-2,1]]}}},
  {n:'Birthday party',sw:'#f1eee9',sf:{story:{bg:['crumpled'],i:[
   ['s','disco',880,230,0,2.2],['s','coupe',190,760,-12,1.8],['p','cut',560,620,540,830,0,1,'bw'],['s','hat_glitter',560,470,-8,1.6],['t','glit','30','#e98aa9',560,1270,-4,1.2],
   ['t','rx','BIRTHDAY PARTY','',540,1490,-2,.95],['t','mas','SAT · 01 MAY 2026\n19:30\nSödermalm, Stockholm','',540,1660,0,1.1],['t','mas','dress code: pink & black','',540,1810,0,.85],['s','kiss',870,1790,-12,1.4],['s','star_chrome',170,1790,10,1.1]]}}},
  {n:'Foil balloons',sw:'#a9c4e6',sf:{story:{bg:['checker_blue'],i:[
   ['s','disco',230,150,0,2.6],['s','disco',620,90,0,1.7],['s','sparkler',900,220,0,2.2],['t','foil','HAPPY\nBIRTHDAY','#9aa0a8',520,600,-3,1.35],
   ['p','cut',520,640,560,1150,4,1,'bw'],['s','star_bubble_pink',930,760,12,1.4],['s','candle_star',820,1710,6,1.8],['s','candle_wavy',560,1720,-4,1.6],['s','candle_star',300,1760,-10,1.3],['t','scp','make a wish','#1f3460',300,1500,-6,.6]]}}},
  {n:'Weekend.',sw:'#f4f1ec',sf:{story:{bg:['white'],i:[
   ['t','bod','weekend.','#0f0d0e',540,200,0,1.2],['t','scp','a little photo dump','#C4122F',640,340,-6,.6],
   ['x','grid',560,660,360,790,-4],['p','cut',460,560,340,780,-5],['p','polaroid',420,470,740,1040,6,1,'bw'],['s','tape',340,505,-4,.8],['s','tape',740,780,6,.7],['t','mas','fri night','',250,1120,-4,.8],
   ['p','circle',380,380,320,1400,0,1],['p','cut',320,380,780,1520,-4],['t','lbl','sat → sun','#0f0d0e',600,1790,-3,.95],['s','cherries',150,1760,-8,1]]}}},
  {n:'Birthday',sw:'#ffffff',sf:{story:{bg:['white'],i:[
   ['t','rx','HAPPY','',540,250,-3,2.05],['t','rx','BIRTH','',515,500,2,2],['t','rx','DAY','',600,735,-2,2.2],
   ['x','grid',640,720,540,1230,-3],['p','cut',520,620,520,1215,-4],['p','polaroid',300,340,830,1440,7],['s','tape',520,920,-3,.9],
   ['s','star_chrome',165,985,-12,1.5],['s','star_glitter_s',910,1000,10,1.2],['s','star_navy',200,1520,8,1.3],['s','kiss',290,1740,-10,1.5],['s','kiss',470,1830,12,1.1],
   ['s','fav_tag',820,1760,-6,1.5],['t','mas','08.12 · the birthday issue','',540,1880,0,.9]]}}},
  {n:'Best friends',sw:'#3e5f8e',dark:1,sf:{story:{bg:['denim'],i:[
   ['t','rx','BEST','',540,250,-3,2.1],['t','rx','FRIENDS','',540,500,2,1.55],
   ['x','white',520,580,360,980,-6],['p','polaroid',420,470,360,960,-6],['p','polaroid',420,470,730,1120,6],['s','heart_chrome',830,760,10,1.35],
   ['s','star_navy',190,1420,-8,1.3],['t','lbl','since 2014','#0f0d0e',520,1560,-3,1.1],['s','button',820,1680,8,1.5],['s','star_chrome',290,1760,6,1.2]]}}},
  {n:'Coffee.',sw:'#ffffff',sf:{story:{bg:['white'],i:[
   ['t','heavy','Coffee.\nCoffee.\nCoffee.\nCoffee.','#0f0d0e',540,490,0,1.2],['t','lbl','mon 07:45','#0f0d0e',820,930,4,.85],
   ['x','lemon',560,560,720,1230,4],['p','circle',460,460,720,1220,0,1,'bw'],['p','polaroid',300,340,330,1300,-7],['s','tape',330,1120,-4,.6],
   ['s','coffee',250,1690,-8,1.4],['s','croissant',850,1630,10,1.1],['t','hand','and then\nsome more.','#C4122F',600,1790,-4,1]]}}},
  {n:'Good news',sw:'#FFFDE9',sf:{story:{bg:['lemon'],i:[
   ['t','mas','big news','',540,210,0,1.35],['t','bod','New job,\nnew era.','#0f0d0e',540,450,0,1],
   ['x','grid',700,860,560,1150,3],['p','arch',560,740,520,1140,-2],['s','tape',520,780,-4,.8],['p','polaroid',280,320,830,1390,8],
   ['s','star_gold',175,800,-8,1],['t','lbl','day one','#0f0d0e',230,1570,-4,.85],['t','scp','cheers to that','#C4122F',430,1725,-5,.62],['s','bottle',870,1690,12,1.3]]}}}
 ]
};

/* =============== STATE =============== */
const KEY='klippbok-v12';
let DB=null;try{DB=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!DB||!DB.data)DB={fmt:'book',data:{},pal:'cherry'};
let fx='none';let hist=[],sel=null,frame='polaroid',tsty='rn',tcol='#C4122F',cat='all';
function mkItem(a,id,z){
  if(a[0]==='s')return{id,t:'sticker',k:a[1],x:a[2],y:a[3],r:a[4]||0,s:a[5]||1,z};
  if(a[0]==='t')return{id,t:'text',st:a[1],txt:a[2],c:a[3],x:a[4],y:a[5],r:a[6]||0,s:a[7]||1,seed:1,z};
  if(a[0]==='p')return{id,t:'photo',src:null,f:a[1],w:a[2],h:a[3],x:a[4],y:a[5],r:a[6]||0,s:a[7]||1,fx:a[8]||'none',z};
  return{id,t:'paper',k:a[1],w:a[2],h:a[3],x:a[4],y:a[5],r:a[6]||0,s:1,sh:a[7]||'torn',z}}
function surfFromTpl(fmt,ti,key,P2){const src=TPL[fmt][ti].sf[key]||{bg:['white','white'],i:[]};return{bg:[...src.bg,src.bg[0]].slice(0,2),items:src.i.map((a,z)=>mkItem(a,++P2.n,z))}}
function build(fmt,ti){
  const t=TPL[fmt][ti],P={n:0,cur:FMT[fmt].s[0].k,surf:{}};
  for(const s of FMT[fmt].s){const src=t.sf[s.k]||{bg:['white','white'],i:[]};
    P.surf[s.k]={bg:[...src.bg,src.bg[0]].slice(0,2),items:src.i.map((a,z)=>mkItem(a,++P.n,z))}}
  return P;
}
for(const f in FMT)if(!DB.data[f])DB.data[f]=build(f,0);
const P=()=>DB.data[DB.fmt];
const sdef=()=>DB.fmt==='book'?{...FMT.book.s[0],k:P().surf[P().cur]?P().cur:'spread'}:(FMT[DB.fmt].s.find(s=>s.k===P().cur)||FMT[DB.fmt].s[0]);
const order=()=>{const p=P();if(DB.fmt!=='book')return FMT[DB.fmt].s.map(s=>s.k);if(!p.order)p.order=Object.keys(p.surf);return p.order};
const surf=()=>P().surf[sdef().k];
const get=id=>surf().items.find(i=>i.id===id);
const maxZ=()=>Math.max(0,...surf().items.map(i=>i.z));
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){$('#sellab').textContent='This is too big to save in your browser, but it stays until you close the tab.'}}
function commit(){hist.push(JSON.stringify({f:DB.fmt,p:P()}));if(hist.length>60)hist.shift()}

/* =============== RENDER =============== */
const stage=$('#stage'),itemsEl=$('#items'),wrap=$('#wrap');
let scale=1;
// Under 700px the studio is a full-screen editor: the canvas fills the space between the top bar and the bottom icon bar
const aside=$('aside'),narrow=matchMedia('(max-width:700px)');
function fit(){const d=sdef(),mob=narrow.matches,ww=wrap.clientWidth,pad=DB.fmt==='book'?16:0,mh=mob?Math.max(200,wrap.clientHeight):Math.max(360,innerHeight*.8);scale=Math.min(ww/(d.w+2*pad),mh/(d.h+2*pad));
  stage.style.width=d.w+'px';stage.style.height=d.h+'px';stage.style.transform=`scale(${scale})`;stage.style.setProperty('--sc',scale);stage.style.left=Math.max(0,(ww-d.w*scale)/2)+'px';
  if(mob){stage.style.top=Math.max(pad*scale,(mh-d.h*scale)/2)+'px';wrap.style.height=''}else{stage.style.top=pad*scale+'px';wrap.style.height=(d.h+2*pad)*scale+'px'}
  placeFtb()}
const wro=new ResizeObserver(fit);wro.observe(wrap);
const tf=it=>`translate(${it.x}px,${it.y}px) translate(-50%,-50%) rotate(${it.r}deg) scale(${it.s})`;
const HANDLES='<div class="h rot" data-h="rot"></div><div class="h scl" data-h="scl"></div>';
function inner(it){
  if(it.t==='photo'){
    const img=it.src?`<img src="${it.src}" alt="">`:`<span class="ph0" style="font-size:${Math.min(34,Math.max(20,Math.round(it.w/12)))}px"><span><b class="plus">+</b><br>add photo</span></span>`;
    const clip=it.f==='wavy'?`clip-path:${wavy(it.w,it.h,9,40)};`:it.f==='rivet'?`clip-path:${torn(it.id,2)};`:it.f==='star'?`clip-path:polygon(${burst(11,50,36).split(' ').map(q=>q.split(',').map(v=>v+'%').join(' ')).join(',')});`:it.f==='blob'?`clip-path:polygon(${blobPts(it.id).split(' ').map(q=>q.split(',').map(v=>v+'%').join(' ')).join(',')});`:'';
    return `<div class="fr f-${it.f}${it.edge===false?' noedge':''}"><div class="ph fx-${it.fx||'none'}" style="width:${it.w}px;height:${it.h}px;${clip}">${img}</div></div>`}
  if(it.t==='sticker'&&it.src){const w=it.w||220,src=it.src,live=`<img src="${src}" alt="" style="width:100%;display:block;pointer-events:none">`;
    if(!isCut(it))return `<div class="stkf" style="width:${w}px">${live}</div>`;
    return dcStage(`L:${srcId(src)}:${w}`,w,live,async w=>{const i=await loadI(src),h=w*i.naturalHeight/i.naturalWidth;return{h,body:`<image href="${src}" width="${w}" height="${h}" preserveAspectRatio="none"/>`}})}
  if(it.t==='sticker'){const k=STK[it.k]?it.k:'star_red',s=STK[k];
    if(!isCut(it))return `<div class="stkf" style="width:${s.w}px">${s.svg}</div>`;
    return dcStage(`L:${k}:${s.w}`,s.w,s.svg,svgBody(s.svg))}
  if(it.t==='paper'){const clip=it.sh==='blob'?`polygon(${blobPts(it.id,48,50,50,45,4,3).split(' ').map(q=>q.split(',').map(v=>v+'%').join(' ')).join(',')})`:it.sh==='wavy'?wavy(it.w,it.h):torn(it.id*7+1);
    return `<div class="pp"><div style="width:${it.w}px;height:${it.h}px;background:${(BG[it.k]||BG.white)[1]};clip-path:${clip}"></div></div>`}
  const c=it.c||'#C4122F';
  if(it.st==='rn'){const r=rng((it.seed||1)*977+it.id);let n=0;
    return `<div class="rn">${(it.txt||' ').split('\n').map(line=>`<div class="row">${[...line].map(ch=>{
      if(ch===' ')return '<b class="sp"></b>';const bg=RBG[Math.floor(r()*RBG.length)],dark=['#141113','#C4122F','#47131C'].includes(bg);
      const fg=dark?(r()<.5?'#fff':'#FFD7E7'):(r()<.6?'#141113':'#C4122F');
      return `<b style="background:${bg};color:${fg};font-family:${RFONTS[Math.floor(r()*RFONTS.length)]};font-size:${(52+r()*16).toFixed(0)}px;transform:rotate(${(r()*14-7).toFixed(1)}deg) translateY(${(r()*10-5).toFixed(1)}px);clip-path:${cutClip((it.seed||1)*31+(n++))}">${esc(ch)}</b>`}).join('')}</div>`).join('')}</div>`}
  if(it.st==='rx'||it.st==='rm'){const r=rng((it.seed||1)*977+it.id),T=it.st==='rx'?TEX:MONO;let n=0;
    return `<div class="rx">${(it.txt||' ').split('\n').map(line=>`<div class="row">${[...line].map(ch=>{if(ch===' ')return '<b class="sp"></b>';
      const t=T[Math.floor(r()*T.length)],fs=(58+r()*34).toFixed(0);
      return `<b class="${t.k||''}" style="background:${t.bg};color:${t.fg};font-family:${RFONTS[Math.floor(r()*RFONTS.length)]};font-size:${fs}px;transform:rotate(${(r()*18-9).toFixed(1)}deg) translateY(${(r()*16-8).toFixed(1)}px);clip-path:${cutClip((it.seed||1)*31+(n++))};z-index:${Math.floor(r()*4)}">${esc(ch)}</b>`}).join('')}</div>`).join('')}</div>`}
  if(it.st==='cur'){const t=esc((it.txt||'').replace(/\n/g,' '));
    return `<div class="cur"><svg width="640" height="230" viewBox="0 0 640 230"><path id="cv${it.id}" d="M30 200Q320 0 610 200" fill="none"/><text font-family="Archivo Black" font-size="56" fill="${c}" text-anchor="middle"><textPath href="#cv${it.id}" startOffset="50%">${t}</textPath></text></svg></div>`}
  return `<div class="tx ${it.st}" style="--c:${it.st==='pst'&&!it.c?'#fff17a':c}">${esc(it.txt||' ')}</div>`;
}
function pagesHTML(d,s){let h='';
  if(d.sp===2){h=`<div class="pg" style="left:0;width:${d.w/2}px;height:${d.h}px;background:${BG[s.bg[0]][1]}"></div><div class="pg" style="left:${d.w/2}px;width:${d.w/2}px;height:${d.h}px;background:${BG[s.bg[1]][1]}"></div><div class="gut ${d.g}" style="left:${d.w/2-40}px;width:80px;height:${d.h}px"></div>`}
  else h=`<div class="pg" style="left:0;width:${d.w}px;height:${d.h}px;background:${BG[s.bg[0]][1]}"></div>`;
  if(d.deco==='back')h+=`<div class="pback"><b>POST CARD</b><i class="dv"></i><i class="sb"></i>${[440,520,600,680].map(y=>`<i class="ln" style="top:${y}px"></i>`).join('')}</div>`;
  return h;
}
function renderPages(){$('#pages').innerHTML=pagesHTML(sdef(),surf())}
function miniHTML(fmt,ti){const d=FMT[fmt].s[0],P2=build(fmt,ti),s=P2.surf[d.k];
  return `<div class="mini ${fmt}" style="width:${d.w}px;height:${d.h}px">${pagesHTML(d,s)}${[...s.items].sort((a,b)=>a.z-b.z).map(it=>`<div class="it" style="transform:${tf(it)};--s:${it.s}">${inner(it)}</div>`).join('')}</div>`}
const itemHTML=it=>`<div class="it${it.id===sel?' sel':''}" data-id="${it.id}" style="transform:${tf(it)};--s:${it.s};z-index:${it.z}">${inner(it)}${HANDLES}</div>`;
const elOf=it=>itemsEl.querySelector(`[data-id="${it.id}"]`);
function renderItems(){itemsEl.innerHTML=[...surf().items].sort((a,b)=>a.z-b.z).map(itemHTML).join('')}
/* Small changes touch only the item that changed. render() rebuilds everything and is kept for format, spread, template, palette and undo. */
function updItem(it){const el=elOf(it);if(!el)return renderItems();el.style.transform=tf(it);el.style.setProperty('--s',it.s);el.style.zIndex=it.z;el.innerHTML=inner(it)+HANDLES}
function addEl(it){itemsEl.insertAdjacentHTML('beforeend',itemHTML(it))}
function restack(){for(const it of surf().items){const el=elOf(it);if(el)el.style.zIndex=it.z}}
function render(){
  stage.className='stage '+DB.fmt;
  renderPages();renderItems();
  $('#fname').textContent=FMT[DB.fmt].n;
  $('#fseg').innerHTML=Object.keys(FMT).map(f=>`<button data-fm="${f}" aria-pressed="${f===DB.fmt}">${f[0].toUpperCase()+f.slice(1)}</button>`).join('');
  const ss=FMT[DB.fmt].s;$('#surfs').innerHTML=DB.fmt==='book'?order().map((k,i)=>`<button data-sf="${k}" aria-pressed="${k===sdef().k}">Spread ${i+1}</button>`).join('')+`<button class="add2" data-addsp="1">+ Add spread</button>`+(order().length>1?`<button data-delsp="1">Delete spread</button>`:''):ss.length>1?ss.map(s=>`<button data-sf="${s.k}" aria-pressed="${s.k===sdef().k}">${s.l}</button>`).join(''):'';
  fit();syncUI();save();
}

/* =============== INTERACTION =============== */
let op=null;
const pt=(e,b=stage.getBoundingClientRect())=>({x:(e.clientX-b.left)/scale,y:(e.clientY-b.top)/scale});
const ptrs=new Map();let gest=null;
// While an item moves it gets .drag: will-change:transform, and the heavy SVG die-cut filter is swapped for a plain drop-shadow (see style.css)
const lift=el=>el&&el.classList.add('drag'),drop=el=>el&&el.classList.remove('drag');
stage.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,pt(e));
  // two fingers: pinch, rotate and move the selected item, or the item under the second finger if nothing is selected
  if(ptrs.size===2){const hit=e.target.closest&&e.target.closest('.it'),it=sel?get(sel):hit&&get(+hit.dataset.id);if(!it)return;
    const [a,b]=[...ptrs.values()];if(op){if(!op.moved)hist.pop();drop(op.el)}op=null;if(sel!==it.id)select(it.id);commit();
    gest={it,el:elOf(it),d0:Math.hypot(b.x-a.x,b.y-a.y)||1,a0:Math.atan2(b.y-a.y,b.x-a.x),s0:it.s,r0:it.r,x0:it.x,y0:it.y,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};
    lift(gest.el);placeFtb();e.stopPropagation();e.preventDefault()}},true);
itemsEl.addEventListener('pointerdown',e=>{
  const el=e.target.closest('.it');if(!el){select(null);return}
  const it=get(+el.dataset.id);if(sel!==it.id)select(it.id);
  commit();const p=pt(e);
  op={it,el,h:e.target.dataset.h,p,ox:it.x,oy:it.y,r0:it.r,s0:it.s,a0:Math.atan2(p.y-it.y,p.x-it.x),d0:Math.hypot(p.x-it.x,p.y-it.y)||1,moved:false};
  el.setPointerCapture(e.pointerId);e.preventDefault();
});
// pointermove only stores the latest events; the work runs at most once per frame in flush()
let pend=null,raf=0;const rawp=new Map();
window.addEventListener('pointermove',e=>{
  if(ptrs.has(e.pointerId))rawp.set(e.pointerId,e);
  if(!gest&&!op)return;
  pend=e;if(!raf)raf=requestAnimationFrame(flush);
});
function flush(){
  if(raf){cancelAnimationFrame(raf);raf=0}
  const e=pend;pend=null;if(!e)return;
  const sb=stage.getBoundingClientRect();
  for(const [id,ev] of rawp)if(ptrs.has(id))ptrs.set(id,pt(ev,sb));rawp.clear();
  if(gest&&ptrs.size>=2){const [a,b]=[...ptrs.values()],g=gest;g.it.s=Math.min(8,Math.max(.12,g.s0*Math.hypot(b.x-a.x,b.y-a.y)/g.d0));g.it.r=+(g.r0+(Math.atan2(b.y-a.y,b.x-a.x)-g.a0)*180/Math.PI).toFixed(1);
    g.it.x=Math.round(g.x0+(a.x+b.x)/2-g.mx);g.it.y=Math.round(g.y0+(a.y+b.y)/2-g.my);
    if(g.el){g.el.style.setProperty('--s',g.it.s);g.el.style.transform=tf(g.it)}return}
  if(!op)return;const p=pt(e,sb),it=op.it,d=sdef();if(!op.moved){op.moved=true;lift(op.el);placeFtb()}
  if(op.h==='rot'){let r=op.r0+(Math.atan2(p.y-it.y,p.x-it.x)-op.a0)*180/Math.PI;if(!e.shiftKey){const m=((r%90)+90)%90;if(m<4)r-=m;else if(m>86)r+=90-m}it.r=+r.toFixed(1)}
  else if(op.h==='scl'){it.s=Math.min(8,Math.max(.12,op.s0*Math.hypot(p.x-it.x,p.y-it.y)/op.d0));op.el.style.setProperty('--s',it.s)}
  else{it.x=Math.round(Math.min(d.w+60,Math.max(-60,op.ox+p.x-op.p.x)));it.y=Math.round(Math.min(d.h+60,Math.max(-60,op.oy+p.y-op.p.y)));snap(it,d,e.altKey)}
  op.el.style.transform=tf(it);
}
function snap(it,d,off){const gx=$('#gx'),gy=$('#gy');gx.hidden=gy.hidden=true;if(off)return;const t=8/scale;
  const xs=[d.w/2,...(d.sp===2?[d.w/4,d.w*3/4]:[])],ys=[d.h/2];for(const o of surf().items)if(o!==it){xs.push(o.x);ys.push(o.y)}
  let bx=null,by=null;for(const x of xs)if(Math.abs(it.x-x)<t&&(bx===null||Math.abs(it.x-x)<Math.abs(it.x-bx)))bx=x;for(const y of ys)if(Math.abs(it.y-y)<t&&(by===null||Math.abs(it.y-y)<Math.abs(it.y-by)))by=y;
  if(bx!==null){it.x=Math.round(bx);gx.style.left=bx+'px';gx.hidden=false}if(by!==null){it.y=Math.round(by);gy.style.top=by+'px';gy.hidden=false}}
const endPtr=e=>{ptrs.delete(e.pointerId);rawp.delete(e.pointerId);if(gest&&ptrs.size<2){drop(gest.el);gest=null;save();placeFtb()}};
function endOp(e,cancel){flush();endPtr(e);$('#gx').hidden=$('#gy').hidden=true;if(!op)return;const o=op;op=null;drop(o.el);
  if(!o.moved){hist.pop();if(cancel)return;if(o.it.t==='photo'&&!o.it.src&&!o.h)$('#swapf').click();if(o.it.t==='text'&&!o.h)openTed(o.it,o.el)}else save();placeFtb()}
window.addEventListener('pointerup',e=>endOp(e,false));
window.addEventListener('pointercancel',e=>endOp(e,true));
function select(id){sel=id;for(const el of itemsEl.children)el.classList.toggle('sel',+el.dataset.id===id);syncUI()}
const NAMES={photo:'Photo',sticker:'Sticker',paper:'Paper scrap',text:'Text'};
function syncUI(){
  const it=sel&&get(sel);
  for(const b of $$('#selbar button'))b.disabled=!it;
  const pc=it&&it.t==='photo'&&CUTF.includes(it.f),cut=it&&(it.t==='photo'?it.edge!==false:isCut(it));
  // the same actions live in the desktop bar (#selbar) and the floating phone toolbar (#ftb)
  for(const bar of ['#selbar','#ftb']){
    $(bar+' [data-a=shuffle]').hidden=!(it&&it.st==='rn');
    $(bar+' [data-a=swap]').hidden=!(it&&it.t==='photo');
    $(bar+' [data-a=cutout]').hidden=!(it&&it.t==='photo'&&it.src);
    $(bar+' [data-a=edge]').hidden=!(it&&(it.t==='sticker'||pc))}
  if(it&&it.t==='photo'){$('#selbar [data-a=swap]').textContent=it.src?'Replace photo':'Add photo';$('#ftb [data-a=swap]').setAttribute('aria-label',it.src?'Replace photo':'Add photo')}
  if(it){$('#selbar [data-a=edge]').textContent='Edge: '+(cut?'die-cut':'flat');const fe=$('#ftb [data-a=edge]');fe.setAttribute('aria-pressed',!!cut);fe.setAttribute('aria-label','Die-cut edge: '+(cut?'on':'off'))}
  $('#sellab').textContent=it?`${NAMES[it.t]} selected. Drag the dot above to rotate, the corner to resize.`:'Click anything on the page to edit it. Click a text to rewrite it.';
  if(it&&it.t==='photo'){frame=it.f;fx=it.fx||'none'}
  if(it&&it.t==='text'){tsty=it.st;if(it.c)tcol=it.c;$('#txt').value=it.txt;$('#txth').textContent='Selected text';$('#addtxt').textContent='Add as new text'}
  else{$('#txth').textContent='New text';$('#addtxt').textContent='Add to page'}
  refreshPane();placeFtb();
}
/* Phones: a floating toolbar above the selected item (below it when there's no room). Hidden while you move it. */
const ftb=$('#ftb');let ftbRaf=0;
function placeFtb(){const it=sel&&get(sel),el=it&&elOf(it);
  if(!narrow.matches||!el||gest||(op&&op.moved)||tedIt||!document.body.classList.contains('instudio')){ftb.hidden=true;return}
  ftb.hidden=false;const r=el.getBoundingClientRect(),w=ftb.offsetWidth,h=ftb.offsetHeight,bottom=innerHeight-$('.tabs').offsetHeight-12;
  let top=r.top-h-14;if(top<8)top=r.bottom+14;top=Math.max(8,Math.min(top,bottom-h));
  ftb.style.left=Math.round(Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2)))+'px';ftb.style.top=Math.round(top)+'px'}
addEventListener('scroll',()=>{if(sel&&!ftbRaf)ftbRaf=requestAnimationFrame(()=>{ftbRaf=0;placeFtb()})},{passive:true});
/* Tool panes are built only when their tab is open, and rebuilt only when what they show has changed (memo key).
   Selection changes only flip aria-pressed. */
const memo={};
const once=(slot,key,fn)=>{if(memo[slot]!==key){memo[slot]=key;fn()}};
const press=(sel,k,v)=>{for(const b of $$(sel+' button'))b.setAttribute('aria-pressed',b.dataset[k]===v)};
const PANE={
  tpl(){once('tpl',DB.fmt,()=>{
    $('#tplnote').textContent=DB.fmt==='book'?'In a book, a template fills the spread you are on. Add more spreads with “+ Add spread”.':'A template replaces what’s on this format. Undo brings it back.';
    $('#tpls').innerHTML=TPL[DB.fmt].map((t,i)=>`<button data-tp="${i}" style="background:${t.sw};${t.dark?'color:#fff':''}">${t.n}<small>${FMT[DB.fmt].s.map(s=>s.l).join(' + ')}</small></button>`).join('')})},
  pics(){once('pics',1,()=>{
    $('#frames').innerHTML=Object.entries(FRAMES).map(([k,n])=>`<button data-f="${k}">${n}</button>`).join('');
    $('#fxs').innerHTML=Object.entries(FX).map(([k,n])=>`<button data-fx="${k}">${n}</button>`).join('')});
    press('#frames','f',frame);press('#fxs','fx',fx)},
  stk(){once('stk',[cat,$('#q').value,DB.edge].join('|'),paintStickers);once('mine',DB.mine||0,paintMine)},
  txt(){once('txt',1,()=>{
    $('#tstyles').innerHTML=Object.entries(TSTY).map(([k,n])=>`<button data-s="${k}">${n}</button>`).join('');
    $('#words').innerHTML=WORDS.map(([w,s],i)=>`<button data-w="${i}">${esc(w)}</button>`).join('')});
    once('tcols',DB.pal,()=>{$('#tcols').innerHTML=[...new Set([...PALS[DB.pal].c,...BASECOLS])].map(c=>`<button data-c="${c}" aria-label="Colour ${c}" style="background:${c}"></button>`).join('')});
    press('#tstyles','s',tsty);press('#tcols','c',tcol)},
  bg(){once('pals',1,()=>{$('#pals').innerHTML=Object.entries(PALS).map(([k,p])=>`<button data-pal="${k}"><span>${p.c.slice(0,4).map(c=>`<i style="background:${c}"></i>`).join('')}</span>${p.n}</button>`).join('')});
    press('#pals','pal',DB.pal);
    const d=sdef(),s=surf();
    once('bgsets',d.sp,()=>{$('#bgsets').innerHTML=(d.sp===2?[['Left page',0],['Right page',1]]:[['Background',0]]).map(([l,i])=>`<h3>${l}</h3><div class="sw">${Object.entries(BG).map(([k,b])=>`<button data-bg="${k}" data-side="${i}" title="${b[0]}" aria-label="${b[0]}" style="background:${b[1]}"></button>`).join('')}</div>`).join('')});
    for(const b of $$('#bgsets button'))b.setAttribute('aria-pressed',s.bg[+b.dataset.side]===b.dataset.bg);
    once('papers',1,()=>{$('#papers').innerHTML=PAPERS.map((k,i)=>`<button data-pap="${k}" aria-label="${BG[k][0]}" title="${BG[k][0]}"><div style="width:100%;height:46px;background:${BG[k][1]};clip-path:${torn(i*31+3,6)}"></div></button>`).join('')})}
};
function refreshPane(){if(narrow.matches&&!aside.classList.contains('open'))return;PANE[$('[role=tab][aria-selected=true]').dataset.t]()}
function paintStickers(){
  const q=$('#q').value.trim().toLowerCase(),edge=DB.edge||'auto';
  $('#edges').innerHTML=Object.entries(EDGES).map(([k,n])=>`<button data-edge="${k}" aria-pressed="${k===edge}">${n}</button>`).join('');
  $('#cats').innerHTML=Object.entries(CATS).map(([k,n])=>`<button data-cat="${k}" aria-pressed="${k===cat}">${n}</button>`).join('');
  const list=Object.entries(STK).filter(([k,s])=>(cat==='all'||s.cat===cat)&&(!q||(k+' '+s.tags+' '+s.cat).includes(q))).sort((x,y)=>Object.keys(CATS).indexOf(x[1].cat)-Object.keys(CATS).indexOf(y[1].cat));
  $('#stks').innerHTML=list.length?list.map(([k,s])=>{const cut=edge==='cut'||(edge==='auto'&&!s.flat),ar=vbAR(s.svg),w=Math.round(Math.min(60,50/ar));
    return `<button class="${cut?'cut':''}" data-stk2="${k}" aria-label="${s.tags.split(' ').slice(0,2).join(' ')}" title="${s.tags}">${cut?dcThumb('T:'+k,w,s.svg,svgBody(s.svg)):s.svg}</button>`}).join(''):`<p class="note" style="grid-column:1/-1">No stickers match “${esc(q)}”.</p>`;
}
$('#q').addEventListener('input',refreshPane);
// Under 700px the tool panel is an icon bar fixed to the bottom. A tab opens its pane as a bottom sheet; the active tab closes it again.
const SHEET_HALF=.46,closeSheet=()=>{if(narrow.matches)aside.classList.remove('open')};
for(const t of $$('[role=tab]'))t.onclick=()=>{const was=aside.classList.contains('open'),again=t.getAttribute('aria-selected')==='true'&&was;
  for(const o of $$('[role=tab]')){o.setAttribute('aria-selected',o===t);$('#p-'+o.dataset.t).hidden=o!==t}
  if(narrow.matches&&!was)aside.style.setProperty('--sheet',Math.round(innerHeight*SHEET_HALF)+'px');
  aside.classList.toggle('open',!(narrow.matches&&again));refreshPane()};
narrow.addEventListener('change',()=>{refreshPane();fit()});
stage.addEventListener('pointerdown',closeSheet,true);
new IntersectionObserver(([en])=>{document.body.classList.toggle('instudio',en.isIntersecting);placeFtb()},{rootMargin:'0px 0px -35% 0px'}).observe($('#studio'));
/* Bottom sheet: drag the grabber to resize. On release it snaps to half or full height, or closes; a quick flick wins over distance. A tap toggles half/full. */
{const grab=$('#grab'),panes=$('.panes');let d=null;
 const snaps=()=>[0,Math.round(innerHeight*SHEET_HALF),Math.round(innerHeight*.88-$('.tabs').offsetHeight)];
 grab.addEventListener('pointerdown',e=>{d={y:e.clientY,h0:panes.offsetHeight,ly:e.clientY,lt:e.timeStamp,v:0,moved:false};grab.setPointerCapture(e.pointerId);aside.classList.add('dragging');e.preventDefault()});
 grab.addEventListener('pointermove',e=>{if(!d)return;if(Math.abs(e.clientY-d.y)>4)d.moved=true;
   const dt=e.timeStamp-d.lt;if(dt>0){d.v=(e.clientY-d.ly)/dt;d.ly=e.clientY;d.lt=e.timeStamp}
   aside.style.setProperty('--sheet',Math.max(0,Math.min(snaps()[2],d.h0-(e.clientY-d.y)))+'px')});
 const end=()=>{if(!d)return;const s=snaps(),h=panes.offsetHeight;let to;aside.classList.remove('dragging');
   if(!d.moved)to=h<s[2]-10?s[2]:s[1];
   else if(d.v>.6)to=[...s].reverse().find(x=>x<h-10)??0;
   else if(d.v<-.6)to=s.find(x=>x>h+10)??s[2];
   else to=s.reduce((a,b)=>Math.abs(b-h)<Math.abs(a-h)?b:a);
   d=null;
   if(to===0){aside.style.setProperty('--sheet','0px');setTimeout(()=>{aside.classList.remove('open');aside.style.setProperty('--sheet',s[1]+'px')},260)}
   else aside.style.setProperty('--sheet',to+'px')};
 grab.addEventListener('pointerup',end);grab.addEventListener('pointercancel',end)}
for(const el of $$('[data-stk]'))el.innerHTML=STK[el.dataset.stk].svg;
$$('.cut .L').forEach((el,i)=>el.style.clipPath=cutClip(i*53+11));
/* hero letters: cut shapes, recut on click, gentle parallax */
const HF=['Shrikhand',"'Bagel Fat One'","'Bodoni Moda'","Anton","'Instrument Serif'","'Archivo Black'","'Courier Prime'","'Playfair Display'","'Bebas Neue'","'Abril Fatface'","'DM Serif Display'"];
const HC=[['#1d3fd8','#ffe600'],['#ffe600','#0f0d0e'],['#ff3d8b','#fff'],['#c6f432','#0f0d0e'],['#ff6a13','#fff'],['#fff','#1d3fd8'],['#0f0d0e','#ff73b3'],['#c9b6ff','#B0102A'],['#e8342c','#ffe600'],['#f4efe6','#0f0d0e']];
/* new mix of cut-outs on every visit: unique colour pair per letter, no two neighbours in the same typeface */
{const pairs=[...HC].sort(()=>Math.random()-.5);let prev='';
 $$('.L2').forEach((el,i)=>{let f;do{f=HF[Math.floor(Math.random()*HF.length)]}while(f===prev);prev=f;const c=pairs[i%pairs.length];
  el.style.fontFamily=f;el.style.fontStyle=/Serif|Bodoni|Playfair/.test(f)&&Math.random()<.5?'italic':'normal';el.style.fontWeight=/Courier|Playfair/.test(f)?'700':'400';
  el.style.backgroundColor=c[0];el.style.color=c[1];el.style.outline=c[0]==='#fff'||c[0]==='#f4efe6'?'1px solid #0f0d0e14':'none';
  el.style.textTransform=el.textContent==='L'||Math.random()<.65?'uppercase':'lowercase';el.style.setProperty('--r',(Math.random()*12-6).toFixed(1)+'deg');el.style.setProperty('--y',Math.round(Math.random()*16-8)+'px')})}
$$('.L2').forEach((el,i)=>{el.style.clipPath=cutClip(Math.floor(Math.random()*99999));el.addEventListener('click',()=>{
  const c=HC[Math.floor(Math.random()*HC.length)];el.style.fontFamily=HF[Math.floor(Math.random()*HF.length)];el.style.fontStyle=Math.random()<.3?'italic':'normal';
  el.style.backgroundColor=c[0];el.style.color=c[1];el.style.clipPath=cutClip(Math.floor(Math.random()*9999));el.classList.remove('re');void el.offsetWidth;el.classList.add('re')})});
const hero=$('#hero'),pws=$$('.pw');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)hero.addEventListener('pointermove',e=>{const b=hero.getBoundingClientRect(),dx=(e.clientX-b.left)/b.width-.5,dy=(e.clientY-b.top)/b.height-.5;
  for(const w of pws){const d=+w.dataset.d;w.style.transform=`translate(${(dx*d*28).toFixed(1)}px,${(dy*d*22).toFixed(1)}px)`}});
hero.addEventListener('pointerleave',()=>{for(const w of pws)w.style.transform=''});


const center=()=>{const d=sdef();return{x:Math.round(d.w/2+(Math.random()-.5)*d.w*.3),y:Math.round(d.h/2+(Math.random()-.5)*d.h*.2)}};
function add(o){commit();o.id=++P().n;o.z=maxZ()+1;o.r=o.r??Math.round(Math.random()*10-5);o.s=o.s??(DB.fmt==='story'?1.4:1);surf().items.push(o);addEl(o);closeSheet();select(o.id);save()}
const changed=it=>{updItem(it);syncUI();save()};
function setFmt(f){if(!FMT[f])return;DB.fmt=f;sel=null;hist=[];render()}

document.body.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const it=sel&&get(sel);
  if(b.dataset.fmt){setFmt(b.dataset.fmt);$('#studio').scrollIntoView({behavior:'smooth'})}
  else if(b.dataset.fm)setFmt(b.dataset.fm);
  else if(b.dataset.sf){P().cur=b.dataset.sf;sel=null;render();turn()}
  else if(b.dataset.addsp){openPicker()}
  else if(b.dataset.newsp){commit();const k='sp'+Date.now().toString(36),v=b.dataset.newsp;P().surf[k]=v==='blank'?{bg:['white','white'],items:[]}:surfFromTpl('book',+v,'spread',P());order().push(k);P().cur=k;sel=null;$('#pick').hidden=true;render();turn()}
  else if(b.dataset.delsp){commit();const o=order(),i=o.indexOf(P().cur);delete P().surf[P().cur];o.splice(i,1);P().cur=o[Math.max(0,i-1)];sel=null;render();turn()}
  else if(b.dataset.tp&&DB.fmt==='book'){commit();P().surf[sdef().k]=surfFromTpl('book',+b.dataset.tp,'spread',P());sel=null;closeSheet();render();turn()}
  else if(b.dataset.tp){commit();const keep=P().cur;DB.data[DB.fmt]=build(DB.fmt,+b.dataset.tp);P().cur=keep;sel=null;closeSheet();render()}
  else if(b.dataset.fx){fx=b.dataset.fx;if(it&&it.t==='photo'){commit();it.fx=fx;changed(it)}else refreshPane()}
  else if(b.dataset.f){frame=b.dataset.f;if(it&&it.t==='photo'){commit();it.f=frame;changed(it)}else refreshPane()}
  else if(b.dataset.s){tsty=b.dataset.s;if(it&&it.t==='text'){commit();it.st=tsty;changed(it)}else refreshPane()}
  else if(b.dataset.c){tcol=b.dataset.c;if(it&&it.t==='text'){commit();it.c=tcol;changed(it)}else refreshPane()}
  else if(b.dataset.bg){commit();surf().bg[+b.dataset.side]=b.dataset.bg;renderPages();refreshPane();save()}
  else if(b.dataset.pal){commit();const p=PALS[b.dataset.pal];DB.pal=b.dataset.pal;tcol=p.c[0];
    for(const s of Object.values(P().surf)){s.bg=[p.bg[0],p.bg[1]];let i=0;for(const o of s.items)if(o.t==='text'&&o.st!=='rn'&&o.st!=='mas')o.c=p.c[i++%p.c.length]}render()}
  else if(b.dataset.cat){cat=b.dataset.cat;refreshPane()}
  else if(b.dataset.edge){DB.edge=b.dataset.edge;for(const P2 of Object.values(DB.data))for(const s2 of Object.values(P2.surf))for(const o of s2.items)delete o.edge;render()}
  else if(b.dataset.stk2)add({t:'sticker',k:b.dataset.stk2,...center()});
  else if(b.dataset.pap)add({t:'paper',k:b.dataset.pap,w:340,h:300,...center()});
  else if(b.dataset.w){const [w,s]=WORDS[+b.dataset.w];add({t:'text',st:s,c:s==='pst'?'':tcol,txt:w,seed:1,...center(),r:Math.round(Math.random()*8-4),s:DB.fmt==='story'?1.2:.8})}
  else if(b.dataset.a&&it){const a=b.dataset.a;
    if(a==='swap'){$('#swapf').click();return}
    if(a==='cutout'){cutout(it);return}
    commit();
    if(a==='up'){it.z=maxZ()+1;restack()}
    if(a==='down'){for(const o of surf().items)o.z++;it.z=0;restack()}
    if(a==='dup'){const c={...it,id:++P().n,x:it.x+30,y:it.y+30,z:maxZ()+1};surf().items.push(c);addEl(c);sel=c.id}
    if(a==='shuffle'){it.seed=(it.seed||1)+1;updItem(it)}
    if(a==='edge'){it.edge=it.t==='photo'?it.edge===false:!isCut(it);updItem(it)}
    if(a==='del'){elOf(it)?.remove();surf().items=surf().items.filter(o=>o!==it);sel=null}
    select(sel);save()}
});
$('#addtxt').onclick=()=>add({t:'text',st:tsty,c:tsty==='pst'?'':tcol,txt:$('#txt').value||'hello',seed:1,...center(),r:0});
$('#addframe').onclick=()=>add({t:'photo',src:null,f:frame,fx,w:frame==='vykort'?340:260,h:frame==='vykort'?240:280,...center()});
let typing=null;
$('#txt').addEventListener('input',()=>{const it=sel&&get(sel);if(!it||it.t!=='text')return;if(!typing)commit();clearTimeout(typing);typing=setTimeout(()=>typing=null,800);it.txt=$('#txt').value;
  itemsEl.querySelector(`[data-id="${it.id}"]`).innerHTML=inner(it)+HANDLES;save()});

/* =============== PHOTOS =============== */
function readImg(file,cb){
  if(!file||!file.type.startsWith('image/'))return;
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{const k=Math.min(1,1400/Math.max(img.width,img.height)),c=document.createElement('canvas');
    c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
    cb(c.toDataURL('image/jpeg',.86),c.height/c.width)};
  img.src=url;
}
function addPhoto(file,at){readImg(file,(src,ar)=>{const p=at||center();add({t:'photo',src,f:frame,fx,w:320,h:Math.min(Math.round(320*ar),560),x:p.x,y:p.y})})}
function fill(it,file){readImg(file,src=>{commit();it.src=src;changed(it)})}
$('#file').onchange=e=>{[...e.target.files].forEach(f=>addPhoto(f));e.target.value=''};
$('#swapf').onchange=e=>{const it=sel&&get(sel);if(it&&e.target.files[0])fill(it,e.target.files[0]);e.target.value=''};
stage.addEventListener('dragover',e=>{e.preventDefault();$('#hint').hidden=false});
stage.addEventListener('dragleave',()=>{$('#hint').hidden=true});
stage.addEventListener('drop',e=>{e.preventDefault();$('#hint').hidden=true;const files=[...e.dataTransfer.files];if(!files.length)return;
  const el=e.target.closest('.it'),it=el&&get(+el.dataset.id);
  if(it&&it.t==='photo')fill(it,files.shift());
  const p=pt(e);files.forEach((f,i)=>addPhoto(f,{x:p.x+i*30,y:p.y+i*30}))});
window.addEventListener('paste',e=>{const f=[...(e.clipboardData?.files||[])];if(!f.length)return;e.preventDefault();const it=sel&&get(sel);
  if(it&&it.t==='photo'&&!it.src)fill(it,f.shift());f.forEach(x=>addPhoto(x))});


/* =============== SPREAD TURN =============== */
function turn(){stage.classList.remove('turn');void stage.offsetWidth;stage.classList.add('turn')}
stage.addEventListener('animationend',()=>stage.classList.remove('turn'));
/* copy die-cut + duotone filters into the stage so exports keep them */
stage.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${document.querySelector('body>svg').innerHTML}</svg>`);

/* =============== OWN STICKERS =============== */
function readPNG(file,cb){if(!file||!file.type.startsWith('image/'))return;const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{const k=Math.min(1,700/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);cb(c.toDataURL('image/png'),c.height/c.width)};img.src=url}
function paintMine(){const m=DB.mine||[];$('#mine').innerHTML=m.length?m.map((x,i)=>`<button data-mine="${i}" aria-label="Your sticker ${i+1}"><img src="${x.src}" alt="" style="max-width:100%;max-height:50px"></button>`).join(''):'<p class="note" style="grid-column:1/-1;margin:0">Your uploads appear here.</p>'}
$('#mystk').onchange=e=>{[...e.target.files].forEach(f=>readPNG(f,(src,ar)=>{DB.mine=DB.mine||[];DB.mine.unshift({src,ar});DB.mine=DB.mine.slice(0,24);paintMine();add({t:'sticker',k:'mine',src,w:220,...center()})}));e.target.value=''};
document.body.addEventListener('click',e=>{const b=e.target.closest('[data-mine]');if(!b)return;const m=DB.mine[+b.dataset.mine];add({t:'sticker',k:'mine',src:m.src,w:220,...center()})});

/* =============== LIBS =============== */
const libs={};
function lib(src){return libs[src]||(libs[src]=new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=src;sc.onload=ok;sc.onerror=()=>no(new Error('load'));document.head.appendChild(sc)}))}
const H2I='https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js',JSPDF='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';

/* =============== EXPORT =============== */
let lastPng=null;
async function snapPage(){const d=sdef(),prev=sel;select(null);await lib(H2I);
  const keep=stage.style.cssText,cls=stage.className;stage.className='stage';stage.style.cssText=`position:absolute;left:0;top:0;width:${d.w}px;height:${d.h}px;transform:none;box-shadow:none;animation:none;border-radius:${DB.fmt==='story'?'44px':'0'}`;
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  try{return await window.htmlToImage.toPng(stage,{width:d.w,height:d.h,pixelRatio:2,cacheBust:false/* true would add ?time to the die-cut cache's blob: URLs and break them */,filter:n=>!(n.classList&&(n.classList.contains('h')||n.classList.contains('hint')||n.classList.contains('guide')))})}
  finally{stage.className=cls;stage.style.cssText=keep;fit();if(prev)select(prev)}}
const toBlob=u=>{const [h,b]=u.split(','),bin=atob(b),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:h.slice(5,h.indexOf(';'))})};
let dlcap;try{dlcap=window.claude&&window.claude.use?window.claude.use('downloads'):Promise.resolve(null)}catch(e){dlcap=Promise.resolve(null)}
async function dl(data,name){const blob=typeof data==='string'?toBlob(data):data;let cap=null;try{cap=await Promise.race([dlcap,new Promise(r=>setTimeout(()=>r(null),800))])}catch(e){}
  if(cap){try{await cap.save({filename:name,data:blob});return}catch(e){$('#expmsg').textContent='Download was cancelled. You can also right-click the image to save it.';return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove()}
const fname=()=>`scraply-${DB.fmt}-${sdef().k}`;
$('#export').onclick=async()=>{$('#exp').hidden=false;$('#ename').textContent=FMT[DB.fmt].n;$('#expimg').removeAttribute('src');$('#expmsg').textContent='Rendering your page…';$('#dlall').hidden=order().length<2;
  try{lastPng=await snapPage();$('#expimg').src=lastPng;$('#expmsg').textContent='Looks good? Download it below. If nothing downloads, right-click (or long-press) the image and save it.'}
  catch(err){$('#expmsg').textContent='Export needs the export library, which this preview can’t load. It works once Scraply runs on its own address, for example GitHub Pages.'}};
$('#mx').onclick=()=>{$('#exp').hidden=true};$('#exp').addEventListener('click',e=>{if(e.target.id==='exp')$('#exp').hidden=true});
$('#dlpng').onclick=()=>{if(lastPng)dl(lastPng,fname()+'.png')};
async function pdfOf(pages){await lib(JSPDF);const d=sdef(),{jsPDF}=window.jspdf,doc=new jsPDF({orientation:d.w>d.h?'landscape':'portrait',unit:'px',format:[d.w,d.h],hotfixes:['px_scaling']});
  pages.forEach((u,i)=>{if(i)doc.addPage([d.w,d.h],d.w>d.h?'landscape':'portrait');doc.addImage(u,'PNG',0,0,d.w,d.h)});return doc}
$('#dlpdf').onclick=async()=>{if(!lastPng)return;try{await dl((await pdfOf([lastPng])).output('blob'),fname()+'.pdf')}catch(e){$('#expmsg').textContent='PDF export works once Scraply runs on its own address.'}};
$('#dlall').onclick=async()=>{const keep=P().cur,urls=[];$('#expmsg').textContent='Rendering all spreads…';
  try{for(const k of order()){P().cur=k;render();await new Promise(r=>setTimeout(r,120));urls.push(await snapPage())}P().cur=keep;render();await dl((await pdfOf(urls)).output('blob'),'scraply-book.pdf');$('#expmsg').textContent='Done.'}
  catch(e){P().cur=keep;render();$('#expmsg').textContent='PDF export works once Scraply runs on its own address.'}};

/* =============== SHARE LINK =============== */
const b64u=u8=>btoa(String.fromCharCode(...u8)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function pack(o){const cs=new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('deflate-raw'));return b64u(new Uint8Array(await new Response(cs).arrayBuffer()))}
async function unpack(s){const ds=new Blob([ub64(s)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return JSON.parse(await new Response(ds).text())}
$('#share').onclick=async()=>{const b=$('#share');try{const p=JSON.parse(JSON.stringify(P()));for(const sf of Object.values(p.surf))sf.items=sf.items.filter(o=>!(o.t==='sticker'&&o.src)).map(o=>o.t==='photo'?{...o,src:null}:o);
  const url=location.href.split('#')[0]+'#share='+(await pack({f:DB.fmt,p}));await navigator.clipboard.writeText(url);b.textContent='Link copied ✓'}
  catch(e){b.textContent='Couldn’t copy'}setTimeout(()=>b.textContent='Share link',2200);$('#sellab').textContent='The link carries your layout, text and stickers. Photos stay on your device for now.'};
if(location.hash.startsWith('#share=')){unpack(location.hash.slice(7)).then(o=>{if(!FMT[o.f])return;DB.fmt=o.f;DB.data[o.f]=o.p;sel=null;render();$('#studio').scrollIntoView()}).catch(()=>{})}

/* =============== AI CUT-OUT =============== */
const BGR='https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.4.5/+esm';
const MPV='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const loadI=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function cutImgly(src,lab){const m=await import(BGR);
  const blob=await m.removeBackground(src,{publicPath:'https://staticimgly.com/@imgly/background-removal-data/1.4.5/dist/',progress:(k,c,t)=>{if(t)lab.textContent=`Cutting out… ${Math.round(c/t*100)}%`}});
  return await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(blob)})}
let segmenter=null;
async function cutMediapipe(src,lab){lab.textContent='Cutting out… loading the person detector';
  if(!segmenter){const v=await import(MPV+'/vision_bundle.mjs');const fs=await v.FilesetResolver.forVisionTasks(MPV+'/wasm');
    segmenter=await v.ImageSegmenter.createFromOptions(fs,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite'},runningMode:'IMAGE',outputConfidenceMasks:true,outputCategoryMask:false})}
  const img=await loadI(src),res=segmenter.segment(img),ms=res.confidenceMasks,mk=ms[ms.length-1],w=mk.width,h=mk.height,data=Float32Array.from(mk.getAsFloat32Array());res.close&&res.close();
  let c=0,e=0,cn=0,en=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=data[y*w+x],edge=x<w*.08||x>w*.92||y<h*.06;if(edge){e+=v;en++}else if(Math.abs(x-w/2)<w*.18&&Math.abs(y-h/2)<h*.25){c+=v;cn++}}
  const inv=c/cn<e/en;const m=document.createElement('canvas');m.width=w;m.height=h;const mc=m.getContext('2d'),id=mc.createImageData(w,h);
  for(let i=0;i<w*h;i++){let v=inv?1-data[i]:data[i];v=Math.min(1,Math.max(0,(v-.35)/.3));id.data[i*4+3]=v*255}mc.putImageData(id,0,0);
  const out=document.createElement('canvas');out.width=img.naturalWidth;out.height=img.naturalHeight;const oc=out.getContext('2d');oc.drawImage(img,0,0);oc.globalCompositeOperation='destination-in';oc.filter='blur(1px)';oc.drawImage(m,0,0,out.width,out.height);
  return out.toDataURL('image/png')}
async function trimAlpha(url){const img=await loadI(url),c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);
  const d=x.getImageData(0,0,c.width,c.height).data;let a=c.width,b=c.height,r=0,t=0;for(let y=0;y<c.height;y+=2)for(let i=0;i<c.width;i+=2)if(d[(y*c.width+i)*4+3]>25){if(i<a)a=i;if(i>r)r=i;if(y<b)b=y;if(y>t)t=y}
  if(r<=a||t<=b)return {url,ar:img.height/img.width};const p=6;a=Math.max(0,a-p);b=Math.max(0,b-p);r=Math.min(c.width,r+p);t=Math.min(c.height,t+p);
  const o=document.createElement('canvas');o.width=r-a;o.height=t-b;o.getContext('2d').drawImage(c,a,b,o.width,o.height,0,0,o.width,o.height);return {url:o.toDataURL('image/png'),ar:o.height/o.width}}
async function cutout(it){const b=$('#selbar [data-a=cutout]'),lab=$('#sellab');b.disabled=true;lab.textContent='Cutting out… the first time takes a little while (it downloads a small AI model).';
  let url=null,err='';
  try{url=await cutImgly(it.src,lab)}catch(e){console.warn('imgly cut-out failed',e);err=String(e&&e.message||e)}
  if(!url){try{url=await cutMediapipe(it.src,lab)}catch(e){console.warn('mediapipe cut-out failed',e);err+=' | '+String(e&&e.message||e)}}
  if(url){const t=await trimAlpha(url);commit();const W=it.w*(it.s||1);it.src=t.url;it.f='free';it.fx=it.fx||'none';it.w=Math.round(it.w);it.h=Math.round(it.w*t.ar);changed(it);lab.textContent='Cut out ✓ It now has a die-cut edge. Undo brings the original back.'}
  else lab.textContent='Couldn’t cut this one out. The AI model may be blocked on this network or address. ('+err.slice(0,140)+')';
  b.disabled=false}

/* =============== ADD-SPREAD PICKER =============== */
function openPicker(){$('#pgrid').innerHTML=`<button data-newsp="blank"><span class="pv blank">+</span>Blank spread</button>`+TPL.book.map((t,i)=>`<button data-newsp="${i}"><span class="pv">${miniHTML('book',i)}</span>${esc(t.n)}</button>`).join('');
  $('#pick').hidden=false;requestAnimationFrame(()=>{for(const v of $$('#pgrid .pv')){const m=v.querySelector('.mini');if(m)m.style.setProperty('--k',v.clientWidth/1200)}})}
$('#pmx').onclick=()=>{$('#pick').hidden=true};$('#pick').addEventListener('click',e=>{if(e.target.id==='pick')$('#pick').hidden=true});

/* =============== INLINE TEXT EDITING =============== */
let tedIt=null;
function openTed(it,el){tedIt=it;commit();const t=$('#ted'),r=el.getBoundingClientRect();t.hidden=false;const w=t.offsetWidth,h=t.offsetHeight;
  let top=r.bottom+10;if(top+h>innerHeight-10)top=Math.max(10,r.top-h-10);t.style.top=top+'px';t.style.left=Math.min(innerWidth-w-12,Math.max(12,r.left+r.width/2-w/2))+'px';
  const ta=$('#tedt');ta.value=it.txt||'';ta.focus();ta.select();placeFtb()}
function closeTed(){if(!tedIt)return;$('#ted').hidden=true;const it=tedIt;tedIt=null;if(!(it.txt||'').trim())it.txt='text';if(get(it.id))changed(it)}
$('#tedt').addEventListener('input',()=>{if(!tedIt)return;tedIt.txt=$('#tedt').value;const el=itemsEl.querySelector(`[data-id="${tedIt.id}"]`);if(el)el.innerHTML=inner(tedIt)+HANDLES;if(sel===tedIt.id)$('#txt').value=tedIt.txt;save()});
$('#tedt').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();closeTed()}if(e.key==='Escape')closeTed()});
$('#tedok').onclick=closeTed;
document.addEventListener('pointerdown',e=>{if(tedIt&&!e.target.closest('#ted')&&!(e.target.closest('.it')&&+e.target.closest('.it').dataset.id===tedIt.id))closeTed()},true);
/* =============== UNDO, CLEAR, KEYS =============== */
function undo(){const h=hist.pop();if(!h)return;const o=JSON.parse(h);DB.fmt=o.f;DB.data[o.f]=o.p;if(sel&&!get(sel))sel=null;render()}
$('#undo').onclick=undo;
let armed=null;
$('#clear').onclick=()=>{const b=$('#clear');if(!armed){b.textContent='Sure? Click again';armed=setTimeout(()=>{armed=null;b.textContent='Clear page'},2500);return}
  clearTimeout(armed);armed=null;b.textContent='Clear page';commit();surf().items=[];sel=null;render()};

let armedN=null;
$('#newp').onclick=()=>{const b=$('#newp');if(!armedN){b.textContent='Start over? Click again';armedN=setTimeout(()=>{armedN=null;b.textContent='New project'},2500);return}
  clearTimeout(armedN);armedN=null;b.textContent='New project';for(const f in FMT)DB.data[f]=build(f,0);DB.pal='cherry';sel=null;hist=[];render();
  $('#sellab').textContent='Fresh start ✓ Every format is back to its first template. Your uploaded stickers are still under Stickers.'};
window.addEventListener('keydown',e=>{if(e.target.matches('textarea,input'))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo()}
  else if((e.key==='Delete'||e.key==='Backspace')&&sel){e.preventDefault();commit();itemsEl.querySelector(`[data-id="${sel}"]`)?.remove();surf().items=surf().items.filter(o=>o.id!==sel);select(null);save()}
  else if(e.key==='Escape')select(null)
  else if(sel&&e.key.startsWith('Arrow')){e.preventDefault();const it=get(sel),n=e.shiftKey?10:2;if(!it)return;commit();if(e.key==='ArrowLeft')it.x-=n;if(e.key==='ArrowRight')it.x+=n;if(e.key==='ArrowUp')it.y-=n;if(e.key==='ArrowDown')it.y+=n;
    itemsEl.querySelector(`[data-id="${it.id}"]`).style.transform=tf(it);save()}});


/* Anything off screen gets .offscreen (CSS pauses its animations) and an 'offscreen' event (JS stops its timers).
   On touch screens pointerleave often never fires, so without this a preview could keep cycling after you scroll away. */
const seen=new IntersectionObserver(es=>{for(const e of es){e.target.classList.toggle('offscreen',!e.isIntersecting);if(!e.isIntersecting)e.target.dispatchEvent(new Event('offscreen'))}});
seen.observe(hero);hero.addEventListener('offscreen',()=>{for(const w of pws)w.style.transform=''});
/* format previews: live minis of each template, tilt + cycle on hover */
for(const btn of $$('.fm')){const f=btn.dataset.fmt,d=FMT[f].s[0],n=TPL[f].length,vis=btn.querySelector('.vis');
  vis.innerHTML=`<div class="tilt"><div class="mstack ${f}">${TPL[f].map((t,i)=>miniHTML(f,i).replace('class="mini','class="mini'+(i?'':' on'))).join('')}</div></div><span class="tname">${esc(TPL[f][0].n)}</span><span class="dots">${TPL[f].map((t,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</span>`;
  btn.querySelector('.sz').textContent=`${n} templates`;btn.querySelector('small').textContent=btn.querySelector('small').textContent;
  const st=vis.querySelector('.mstack'),tilt=vis.querySelector('.tilt'),minis=[...st.children],dots=[...vis.querySelectorAll('.dots i')];
  const size=()=>{const k=Math.min(vis.clientWidth*.74/d.w,vis.clientHeight*.78/d.h);st.style.width=d.w*k+'px';st.style.height=d.h*k+'px';for(const m of minis)m.style.setProperty('--k',k)};
  new ResizeObserver(size).observe(vis);
  let cur=0,tm=null;const show=i=>{cur=i;minis.forEach((m,j)=>m.classList.toggle('on',j===i));dots.forEach((x,j)=>x.classList.toggle('on',j===i));vis.querySelector('.tname').textContent=TPL[f][i].n};
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  btn.addEventListener('pointerenter',()=>{if(still||btn.classList.contains('offscreen'))return;clearInterval(tm);tm=setInterval(()=>show((cur+1)%n),1500)});
  btn.addEventListener('pointerleave',()=>{clearInterval(tm);tilt.style.transform=''});
  btn.addEventListener('offscreen',()=>{clearInterval(tm);tilt.style.transform=''});
  seen.observe(btn);
  btn.addEventListener('pointermove',e=>{if(still)return;const b=vis.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;tilt.style.transform=`rotateX(${(-y*10).toFixed(1)}deg) rotateY(${(x*14).toFixed(1)}deg)`});
}
render();
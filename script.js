/* THE ART OF XUÂN QUỲNH v2 — cảnh (scene) gồm nhiều nhịp (beat). Bấm SPACE = sang nhịp kế; trong một cảnh,
   phần tử tự hiện (data-b) và tự mất (data-o) mà không đổi trang. Cảnh có `auto` thì bấm một lần là tự chạy. */
"use strict";
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = id => document.getElementById(id);
const UNV = "CẦN đối chiếu";

/* ---------- Biển (canvas 2D): sóng, thuyền, sao, ánh phản chiếu, bụi vàng, hạt vàng nổ ---------- */
const PAL = {
  night:["rgb(23,21,26)","rgb(74,62,90)","rgb(198,161,91)"], white:["rgb(255,255,255)","rgb(247,245,239)","rgb(113,96,128)"],
  gold:["rgb(52,36,16)","rgb(214,170,90)","rgb(120,78,28)"], violet:["rgb(247,245,239)","rgb(203,191,220)","rgb(113,96,128)"]};
const mk = (pal,amp,boat,storm,sunY,bx) => ({pal,amp,boat,storm,sunY,bx:bx??.5});
const S = {c1:PAL.night[0],c2:PAL.night[1],c3:PAL.night[2],amp:.6,boat:1,storm:0,sunY:.45,bx:.5,night:1};
const cv = $("sea"), cx = cv.getContext("2d");
const rnd = Math.random;
const DUST = Array.from({length:70},()=>({x:rnd(),y:rnd(),r:rnd()*1.8+.4,s:rnd()*.02+.005}));
const STAR = Array.from({length:80},()=>({x:rnd(),y:rnd()*.42,r:rnd()*1.4+.3}));
const BURST = Array.from({length:240},()=>({a:rnd()*6.283,v:.3+rnd()*.7,u:rnd(),r:rnd()*2+.6}));
let seaOn = false, raf = 0, burstT = -99;
function resize(){ cv.width = innerWidth; cv.height = innerHeight; }
function wave(x,l,t,a){ return Math.sin(x*.004*(1+l*.3)+t*(.6+l*.2))*a + Math.sin(x*.011+t*1.4+l)*a*S.storm*.8; }
function drawSea(ts){
  if(!seaOn){ raf = 0; return; }
  raf = requestAnimationFrame(drawSea);
  const W = cv.width, H = cv.height, t = ts/1000;
  const g = cx.createLinearGradient(0,0,0,H*.7); g.addColorStop(0,S.c1); g.addColorStop(1,S.c2);
  cx.fillStyle = g; cx.fillRect(0,0,W,H);
  if(S.night>.02){ cx.fillStyle = "#fff"; STAR.forEach((p,i)=>{ cx.globalAlpha = S.night*(.25+.6*Math.abs(Math.sin(t*1.3+i))); cx.fillRect(p.x*W,p.y*H,p.r,p.r); }); }
  cx.globalAlpha = .55; cx.fillStyle = "rgb(226,189,116)";
  cx.beginPath(); cx.arc(W*.5,H*S.sunY,H*.1,0,7); cx.fill();
  const y0 = Math.max(H*(S.sunY+.12),H*.54);          // ánh phản chiếu mặt trời trên nước
  for(let k=0;k<16;k++){ const w=(30+k*16)*(.6+.4*Math.sin(t*2+k*1.7)); cx.globalAlpha=.22*(1-k/18); cx.fillRect(W*.5-w/2,y0+k*H*.024,w,2); }
  cx.globalAlpha = 1;
  let boatY = H*.7;
  for(let l=0;l<5;l++){
    const base = H*(.52+.09*l), a = S.amp*(1+l*.5)*H*.012;
    cx.fillStyle = S.c3; cx.globalAlpha = .16+l*.15;
    cx.beginPath(); cx.moveTo(0,H);
    for(let x=0;x<=W;x+=14) cx.lineTo(x, base+wave(x,l,t,a));
    cx.lineTo(W,H); cx.closePath(); cx.fill();
    if(l===2) boatY = base+wave(W*S.bx,l,t,a);
  }
  cx.globalAlpha = 1;
  if(S.boat>.02){
    const k = S.boat*H/520, x = W*S.bx, rot = Math.sin(t*1.2)*.06*(1+S.storm*2);
    cx.save(); cx.translate(x,boatY); cx.rotate(rot); cx.scale(k,k);
    cx.fillStyle = "rgba(247,245,239,.95)"; cx.beginPath(); cx.moveTo(0,-110); cx.lineTo(50,-12); cx.lineTo(0,-12); cx.fill();
    cx.fillStyle = "rgba(255,255,255,.7)"; cx.beginPath(); cx.moveTo(-6,-92); cx.lineTo(-46,-12); cx.lineTo(-6,-12); cx.fill();
    cx.fillStyle = "#17151A"; cx.beginPath(); cx.moveTo(-60,-8); cx.lineTo(62,-8); cx.lineTo(42,16); cx.lineTo(-42,16); cx.fill();
    cx.restore();
  }
  if(REDUCED) return;
  cx.fillStyle = "rgb(226,189,116)";
  DUST.forEach(p=>{ p.y -= p.s*.1; if(p.y<0) p.y = 1; cx.globalAlpha = .25+.35*Math.sin(t+p.x*9);
    cx.beginPath(); cx.arc(p.x*W+Math.sin(t*.5+p.y*6)*14,p.y*H,p.r,0,7); cx.fill(); });
  const bt = t-burstT;                                  // hạt vàng nổ rồi lắng thành mặt sóng
  if(bt>0 && bt<7) BURST.forEach(p=>{
    const bx = W/2+Math.cos(p.a)*p.v*W*.45, by = H*.45+Math.sin(p.a)*p.v*H*.45; let x,y;
    if(bt<.9){ const k = 1-Math.pow(1-bt/.9,3); x = W/2+(bx-W/2)*k; y = H*.45+(by-H*.45)*k; }
    else{ const f = Math.min(1,(bt-.9)/2.2), e = f*f*(3-2*f), tx = p.u*W, ty = H*.58+wave(tx,2,t,S.amp*H*.024); x = bx+(tx-bx)*e; y = by+(ty-by)*e; }
    cx.globalAlpha = Math.max(0,Math.min(1,(7-bt)/2))*.9; cx.beginPath(); cx.arc(x,y,p.r,0,7); cx.fill(); });
  cx.globalAlpha = 1;
}
function setSea(p,instant){
  if(p && !seaOn){ seaOn = true; if(!raf) raf = requestAnimationFrame(drawSea); }
  cv.style.opacity = p ? 1 : 0;
  if(!p){ setTimeout(()=>{ if(cv.style.opacity==="0") seaOn = false; },1300); return; }
  if(p.burst && !instant && !REDUCED) burstT = performance.now()/1000;
  const c = PAL[p.pal], to = {c1:c[0],c2:c[1],c3:c[2],amp:p.amp,boat:p.boat,storm:p.storm,sunY:p.sunY,bx:p.bx,night:p.pal==="night"?1:0};
  if(REDUCED||instant) Object.assign(S,to); else gsap.to(S,{...to,duration:2.2,ease:"power2.inOut",overwrite:true});
}

/* ---------- Âm thanh (WebAudio, tắt mặc định) ---------- */
let sound = false, actx = null;
const ac = () => actx = actx || new (window.AudioContext||window.webkitAudioContext)();
function tick(){ if(!sound) return; const a = ac(), o = a.createOscillator(), g = a.createGain();
  o.frequency.value = 900+rnd()*300; o.type = "square"; g.gain.value = .015; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime+.025); }
function whoosh(){ if(!sound) return; const a = ac(), n = a.sampleRate*1.4, b = a.createBuffer(1,n,a.sampleRate), d = b.getChannelData(0);
  for(let i=0;i<n;i++) d[i] = (rnd()*2-1)*Math.sin(Math.PI*i/n);
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  f.type = "lowpass"; f.frequency.value = 600; g.gain.value = .05; s.buffer = b; s.connect(f); f.connect(g); g.connect(a.destination); s.start(); }

/* ---------- Tiện ích dựng chữ / ảnh ---------- */
const ch = x => [...x].map(c=>c===" "?" ":`<i>${c}</i>`).join("");
const K = s => s.split(/(\*[^*]+\*|\n)/).map(p=>p==="\n"?"<br>":(p.length>2&&p[0]==="*"&&p.at(-1)==="*")?`<em>${ch(p.slice(1,-1))}</em>`:ch(p)).join("");
const ph = (f,cap) => `<figure class="ph"><div class="im"><img src="${f}" alt="${cap}" data-f="${f}"></div><figcaption>${cap}</figcaption></figure>`;
function bindMiss(root){ root.querySelectorAll("img").forEach(im=>im.addEventListener("error",()=>{
  const d = document.createElement("div"); d.className = "miss"; d.textContent = "Chưa có ảnh: "+im.dataset.f; im.replaceWith(d); })); }
let typer = 0;
function typeInto(el,text,instant){
  clearInterval(typer); el.textContent = ""; let i = 0;
  if(instant||REDUCED){ el.textContent = text; el.classList.remove("cur"); return; }
  el.classList.add("cur");
  typer = setInterval(()=>{ el.textContent = text.slice(0,++i); tick(); if(i>=text.length){ clearInterval(typer); el.classList.remove("cur"); } },38);
}
const PROMPT = "Hãy cho tôi biết về một người phụ nữ đã biến những rung động của trái tim thành thơ ca...";
const REPLY = "Đó có thể là Xuân Quỳnh (1942–1988) — người viết về tình yêu bằng giọng của một trái tim rất đời thường. Hãy ra biển cùng cô.";

/* ---------- Tác phẩm cho bảo tàng 2.5D: [tên, file, năm hiển thị, ghi chú cho người nói] ---------- */
const WORKS = [
["Chồi biếc","choi-biec.jpg","","Tập thơ đầu in chung; năm CẦN tra"],
["Hoa dọc chiến hào","hoa-doc-chien-hao.jpg","1968","Báo Nhân Dân, SGK"],
["Gió Lào, cát trắng","gio-lao-cat-trang.jpg","1974","Báo Nhân Dân"],
["Sân ga chiều em đi","san-ga-chieu-em-di.jpg","1984","Một nguồn; CẦN đối chiếu"],
["Tự hát","tu-hat.jpg","1984","Báo Nhân Dân"],
["Lời ru trên mặt đất","loi-ru-tren-mat-dat.jpg","","Các nguồn ghi 1978 và 1987 — mâu thuẫn, không hiển thị năm"],
["Hoa cỏ may","hoa-co-may.jpg","1989","Xuất bản sau khi cô mất"],
["Trong đáy mắt trời xanh là vĩnh viễn","trong-day-mat-troi-xanh.jpg","2022","Nhã Nam, nhân 80 năm ngày sinh"],
["Bản thảo","ban-thao.jpg","","CẦN nguồn"],
["Thuyền và biển trong sách giáo khoa","sgk-thuyen-va-bien.jpg","","CẦN nguồn"],
["Giấy chứng nhận giải thưởng","giai-thuong.jpg","","CẦN nguồn"],
["Google Doodle 2019","doodle-2019.jpg","2019","CẦN xin phép dùng ảnh"]];

const galDims = () => ({X:innerWidth*.27, Z:innerWidth*.34});
const side = i => i%2 ? 1 : -1;
function mountHall(){
  const {X,Z} = galDims();
  content.querySelector(".hallhost").innerHTML = `<div class="hallwrap"><div id="hall">${WORKS.map(([w,f,y],i)=>
    `<figure class="gf" data-i="${i}"><img src="${f}" alt="${w}" data-f="${f}" decoding="async"><figcaption><b>${w}</b>${y}</figcaption></figure>`).join("")}</div></div>`;
  bindMiss(content);
  content.querySelectorAll(".gf").forEach(f=>{ const i = +f.dataset.i; gsap.set(f,{xPercent:-50,yPercent:-50,x:side(i)*X,z:-i*Z,rotationY:-side(i)*40}); });
}
function galGo(i,instant,intro){
  const {X,Z} = galDims(), s = side(i), d = (instant||REDUCED) ? 0 : 2.4;
  gsap.to("#hall",{x:-s*X,z:i*Z-110+(intro?-1100:0),duration:d,ease:"power3.inOut",overwrite:"auto"});
  content.querySelectorAll(".gf").forEach(f=>{ const j = +f.dataset.i, n = Math.abs(j-i);
    gsap.to(f,{rotationY:j===i?0:-side(j)*40,scale:j===i&&!intro?1.18:1,opacity:intro?.2:(j===i?1:(n>3?0:.28)),duration:d,ease:"power3.inOut",overwrite:"auto"}); });
}

/* ---------- CÁC CẢNH ---------- */
const Y = {v:1942};
const TL = [["1942","Sinh ra ở Hà Đông",1],["1955","Vào Đoàn Văn công nhân dân Trung ương, học múa",0],["1959","Dự Đại hội Thanh niên Sinh viên Thế giới ở Vienna",0],["1968","Tập thơ <i>Hoa dọc chiến hào</i>",1],["1973","Kết hôn với Lưu Quang Vũ",1]];
const CAPS = [
 `<p class="k">HOA DỌC CHIẾN HÀO · 1968</p><h1 class="kin">${K("Thuyền\n*và biển*")}</h1>`,
 `<p class="k">CẢNH A</p><h1 class="kin sm">${K("Con thuyền")}</h1><p class="s">Nhỏ bé, mong manh, nhưng biết hướng về một nơi.</p>`,
 `<p class="k">CẢNH B</p><h1 class="kin sm">${K("Biển")}</h1><p class="s">Rộng lớn, nhiều tầng, vẫn rất dịu dàng.</p>`,
 `<p class="k">CÁCH ĐỌC PHỔ BIẾN TRONG SGK</p><h1 class="kin sm">${K("Thuyền — anh.\nBiển — em.")}</h1>`,
 `<p class="k">CẢNH C</p><h1 class="kin sm">${K("Thuyền hiểu biển.\n*Biển cần thuyền.*")}</h1><p class="s">Hiểu nhau là điều gắn kết họ.</p>`,
 `<p class="k">CẢNH D</p><h1 class="kin sm">${K("Sóng gió")}</h1><p class="s">Biển động. Lo âu xuất hiện: nếu một ngày xa nhau?</p>`,
 `<p class="k">CẢNH E</p><h1 class="kin sm">${K("Khoảng cách")}</h1><p class="s">Con thuyền nhỏ dần trong khung hình.</p>`,
 `<p class="k">CẢNH F</p><h1 class="kin sm">${K("Ánh vàng\n*trở lại*")}</h1><p class="s">Niềm tin vào sự gắn bó.</p>`];

const SC = [
/* 1 — MỞ ĐẦU: bấm một lần là tự chạy */
{id:"open",name:"Mở đầu",th:"ink",auto:3000,ghost:"",
 html:()=>`<div class="bigcur cur" data-b="0" data-o="1"></div>
  <div class="chat" data-b="1" data-o="3"><div class="u" id="cu"></div><div class="b" id="cb"></div></div>
  <div class="sc center" data-b="3"><p class="k">MỘT HÀNH TRÌNH QUA THI CA VÀ CUỘC ĐỜI</p><h1 class="kin">${K("THUYỀN VÀ BIỂN\n*Xuân Quỳnh*")}</h1></div>`,
 hook(b,a){ const u=$("cu"), c=$("cb"); if(b===1) typeInto(u,PROMPT,!a); else if(b>=2){ u.textContent=PROMPT; b===2?typeInto(c,REPLY,!a):(c.textContent=REPLY); } },
 beats:[
  {t:"Màn đen",act:"Con trỏ nhấp nháy.",n:"(Chờ khán giả im lặng, để con trỏ nhấp nháy vài giây rồi bấm SPACE một lần. Từ đây phần mở đầu tự chạy.)"},
  {t:"Câu hỏi",d:5000,act:"Chatbot hiện ra, câu hỏi được gõ từng chữ.",n:"Mỗi câu chuyện đều bắt đầu từ một câu hỏi. Hôm nay mình bắt đầu bằng một câu hỏi rất đơn giản, và cũng không chắc máy sẽ trả lời ra sao..."},
  {t:"Câu trả lời",d:6600,act:"Chatbot đáp lại (kịch bản dựng sẵn, không phải AI thật).",n:"Và đây là câu trả lời. Một cái tên hiện ra: Xuân Quỳnh."},
  {t:"Thuyền và biển",glitch:1,sea:{...mk("night",.8,1.2,0,.5),burst:1},act:"Nhiễu hình → hạt vàng nổ lắng thành sóng → thuyền → tiêu đề.",
   n:"Kính chào thầy cô và các bạn. Hôm nay mình xin kể về một người phụ nữ đã biến những rung động của trái tim thành thơ ca: nhà thơ Xuân Quỳnh. Cô sống chỉ 45 năm, nhưng để lại những câu thơ về tình yêu, về gia đình, về nỗi lo mất mát mà đến nay vẫn làm ta xúc động. Bài thuyết trình đi qua cuộc đời cô, qua những người cô yêu thương, rồi dừng lâu nhất ở một bài thơ: Thuyền và biển. Mời thầy cô và các bạn cùng ra khơi."}]},

/* 2 — THÔNG TIN CHUNG: một bảng, từng dòng tự hiện */
{id:"profile",name:"Chân dung",th:"ivory",ghost:"XUÂN QUỲNH",
 html:()=>`<div class="sc has-img"><div class="stack" data-b="0">${ph("xuan-quynh-portrait.jpg","Xuân Quỳnh")}<div class="pol" data-b="2">${ph("xuan-quynh-young.jpg","thời trẻ")}</div></div>
  <div class="tx"><p class="k" data-b="0">NHÀ THƠ · 1942 — 1988</p><h1 class="kin sm" data-b="0">${K("Nguyễn Thị\n*Xuân Quỳnh*")}</h1>
  <dl class="sheet"><div data-b="1"><dt>SINH</dt><dd>6 tháng 10 năm 1942, Hà Đông</dd></div>
  <div data-b="2"><dt>THỜI TRẺ</dt><dd>Diễn viên múa, vào Đoàn Văn công nhân dân Trung ương năm 1955</dd></div>
  <div data-b="3"><dt>SỰ NGHIỆP</dt><dd>Nhà thơ — tập thơ <i>Hoa dọc chiến hào</i> (1968)</dd></div></dl></div></div>`,
 beats:[
  {t:"Xuân Quỳnh",act:"Chân dung mở bằng màn quét, phóng chậm; tên chạy chữ.",n:"Trước khi là một cái tên trong sách giáo khoa, Xuân Quỳnh là một con người bằng xương bằng thịt. Mình xin bắt đầu từ đó.",f:[["Ảnh","xuan-quynh-portrait.jpg","Bạn tự thêm; cần nguồn/giấy phép"]]},
  {t:"Sinh",act:"Dòng SINH hiện.",n:"Cô tên khai sinh là Nguyễn Thị Xuân Quỳnh, sinh ngày 6 tháng 10 năm 1942 ở Hà Đông, nay thuộc Hà Nội.",f:[["Ngày sinh","6/10/1942","Báo Nhân Dân (80 năm ngày sinh)"],["Quê","Hà Đông",UNV+" tiểu sử xuất bản"]]},
  {t:"Thời trẻ",act:"Dòng THỜI TRẺ + ảnh thời trẻ trượt vào.",n:"Ít ai biết trước khi viết, cô từng là diễn viên múa: tháng 2 năm 1955, cô vào Đoàn Văn công nhân dân Trung ương.",f:[["Nghề múa","2/1955","mytour.vn; "+UNV],["Ảnh","xuan-quynh-young.jpg","Bạn tự thêm"]]},
  {t:"Sự nghiệp",act:"Dòng SỰ NGHIỆP.",n:"Rồi cô chọn thơ. Tập Hoa dọc chiến hào ra đời năm 1968, trong đó có bài Thuyền và biển mà ta sẽ đi sâu ở phần sau.",f:[["Tập thơ","Hoa dọc chiến hào (1968)","Báo Nhân Dân, SGK"]]}]},

/* 3 — DÒNG ĐỜI: đường thời gian, máy quay tự trượt, năm chạy số; cột mốc chính to, chuyện thú vị nhỏ */
{id:"life",name:"Dòng đời",th:"ivory",auto:3400,ghost:"1942 — 1988",
 html:()=>`<div class="tl"><div id="yr" aria-hidden="true">1942</div><div id="track"><i class="rail"></i>${TL.map((n,k)=>
  `<i class="dot" data-b="${k}" style="left:calc(50vw + ${k*34}vw)"></i><div class="tn ${n[2]?"main":"fun"} ${k%2?"up":"dn"}" data-b="${k}" style="left:calc(50vw + ${k*34}vw)"><b>${n[0]}</b><p>${n[1]}</p></div>`).join("")}</div></div>`,
 hook(b,a){ gsap.to("#track",{x:-b*innerWidth*.34,duration:a&&!REDUCED?1.6:0,ease:"power3.inOut"});
  gsap.to(Y,{v:+TL[b][0],duration:a&&!REDUCED?1.4:0,ease:"power2.inOut",onUpdate(){ $("yr").textContent=Math.round(Y.v); }}); },
 beats:[
  {t:"1942",act:"Mốc đầu tiên.",n:"Dòng đời của cô bắt đầu năm 1942, ở Hà Đông. (Từ nhịp sau, dòng đời tự chạy; bấm SPACE nếu muốn sang nhanh.)"},
  {t:"1955",d:3600,act:"Mốc nhỏ (chuyện thú vị).",n:"Năm 1955, khi còn rất nhỏ, cô vào Đoàn Văn công và học múa.",f:[["Mốc","2/1955","mytour.vn; "+UNV]]},
  {t:"1959",d:3600,act:"Mốc nhỏ (chuyện thú vị).",n:"Năm 1959, cô dự Đại hội Thanh niên Sinh viên Thế giới ở Vienna. Đây là chi tiết thêm cho thú vị, không phải mốc chính.",f:[["Mốc","1959, Vienna","mytour.vn; "+UNV]]},
  {t:"1968",d:3600,act:"Mốc chính.",n:"Năm 1968, tập thơ Hoa dọc chiến hào ra đời.",f:[["Tập thơ","1968","Báo Nhân Dân, SGK"]]},
  {t:"1973",act:"Mốc chính. Máy quay dừng.",n:"Năm 1973, cô kết hôn với nhà thơ, nhà viết kịch Lưu Quang Vũ. Cả hai đều đã từng có một cuộc hôn nhân đổ vỡ. Đây là bước ngoặt lớn trong đời và trong thơ cô.",f:[["Kết hôn","1973","Báo Nhân Dân; Znews"]]}]},

/* 4 — ĐỜI TƯ: bản đồ quan hệ tự mọc dần */
{id:"people",name:"Những người thân yêu",th:"violet",ghost:"HAI NGƯỜI",
 html:()=>{ const ci=(f,n,s,b,x="")=>`<figure class="ci ${x}" data-b="${b}"><div class="cimg">${x?"?":`<img src="${f}" alt="${n}" data-f="${f}">`}</div><b>${n}</b><small>${s}</small></figure>`;
  return `<div class="ppl">${ci("","Người chồng đầu","của Xuân Quỳnh · không nêu tên",3,"dash")}<span class="lk" data-b="3">đã chia tay</span>
  ${ci("xuan-quynh-portrait.jpg","Xuân Quỳnh","1942–1988",0)}<span class="lk" data-b="1">vợ chồng · 1973</span>
  ${ci("luu-quang-vu.jpg","Lưu Quang Vũ","nhà thơ, nhà viết kịch",1)}<span class="lk" data-b="2">trước đó đã kết hôn</span>
  ${ci("to-uyen.jpg","Tố Uyên","vợ đầu của Lưu Quang Vũ",2)}</div>
  <figure class="joint" data-b="4">${ph("xuan-quynh-luu-quang-vu.jpg","Xuân Quỳnh & Lưu Quang Vũ")}</figure>`; },
 beats:[
  {t:"Xuân Quỳnh",act:"Chân dung tròn hiện giữa.",n:"Giờ mình kể về đời tư, đi chậm từng người một để không ai bị nhầm với ai."},
  {t:"Lưu Quang Vũ",act:"Lưu Quang Vũ mọc bên phải, nối bằng 'vợ chồng'.",n:"Người đầu tiên là Lưu Quang Vũ — nhà thơ, nhà viết kịch, bạn đời của Xuân Quỳnh từ năm 1973.",f:[["Ảnh","luu-quang-vu.jpg","Bạn tự thêm"],["Năm sinh","1948","Wikipedia"]]},
  {t:"Tố Uyên",act:"Tố Uyên mọc xa hơn, nối nét đứt với Lưu Quang Vũ.",n:"Trước đó, Lưu Quang Vũ đã có một cuộc hôn nhân với bà Tố Uyên. Bà là vợ đầu của Lưu Quang Vũ — đừng nhầm với chồng cũ của Xuân Quỳnh.",f:[["Quan hệ","Vợ đầu của LQV; kết hôn khoảng 1969–1972","mytour.vn (theo Wikipedia); "+UNV]]},
  {t:"Chồng đầu",act:"Ô nét đứt bên trái, không nêu tên.",n:"Xuân Quỳnh cũng từng có một cuộc hôn nhân trước. Mình không nêu tên vì chưa kiểm chứng được thông tin chi tiết. Hai nhóm này hoàn toàn tách bạch.",f:[["Chồng đầu của XQ","Không nêu tên",UNV]]},
  {t:"Cùng khung hình",act:"Ảnh chung rơi vào góc như tấm ảnh dán.",n:"Và đây là hai người cùng trong một khung hình. (Giai thoại 'Xuân Quỳnh giúp chồng cũ tìm người bạn đời mới' CHƯA kiểm chứng — không đưa lên màn hình.)",f:[["Giai thoại chồng cũ","Chưa kiểm chứng","KHÔNG hiển thị"],["Ảnh","xuan-quynh-luu-quang-vu.jpg","Bạn tự thêm"]]}]},

/* 5 — PHÒNG 6 m² */
{id:"room",name:"Căn phòng nhỏ",th:"ivory",ghost:"6 m²",
 html:()=>`<div class="sc room2"><div class="tx"><p class="k" data-b="0">PHỐ HUẾ, HÀ NỘI</p><h1 class="kin sm" data-b="0">${K("Sáu mét vuông\n*cho cả một gia đình*")}</h1><p class="s" data-b="1">Nơi những vần thơ và trang kịch được viết ra.</p></div>
  <div><svg viewBox="0 0 300 220" role="img" aria-label="Minh hoạ căn phòng khoảng 6 mét vuông"><rect id="rm" x="40" y="30" width="220" height="160" pathLength="1" stroke-dasharray="1"/>
  <text x="150" y="115" text-anchor="middle" fill="currentColor" font-size="14" font-family="Cormorant Garamond">~ 6 m²</text>
  <g data-b="1"><rect class="fur" x="52" y="42" width="70" height="28"/><rect class="fur" x="190" y="130" width="60" height="50"/><line class="fur" x1="52" y1="80" x2="90" y2="80"/></g></svg>
  <p class="tag" data-b="0">HÌNH MINH HOẠ — KHÔNG PHẢI ẢNH TƯ LIỆU</p></div></div>`,
 hook(b,a){ gsap.to("#rm",{strokeDashoffset:0,duration:a&&!REDUCED?1.8:0,ease:"power2.inOut"}); },
 beats:[
  {t:"Sáu mét vuông",act:"Viền sàn tự vẽ.",n:"Hai vợ chồng sống trong một căn phòng chỉ khoảng sáu mét vuông ở phố Huế, Hà Nội. Hình này do nhóm vẽ để hình dung, không phải ảnh tư liệu.",f:[["Diện tích","~6 m², phố Huế","Znews (theo Vân Long, 2004)"]]},
  {t:"Chiếc bàn nhỏ",act:"Bàn viết và chỗ nằm hiện (minh hoạ).",n:"Trong không gian ấy có một chiếc bàn nhỏ, nơi những vần thơ và trang kịch được viết ra."}]},

/* 6 — IM LẶNG */
{id:"silence",name:"29.08.1988",th:"grey",ghost:"",
 html:()=>`<div class="sc center"><h1 class="kin big" data-b="0">${K("29.08.1988")}</h1><p class="s" data-b="1">Xuân Quỳnh, Lưu Quang Vũ và con trai Lưu Quỳnh Thơ qua đời trong một vụ tai nạn giao thông ở Hải Dương.</p></div>`,
 beats:[
  {t:"29.08.1988",act:"Hiện ngày. Giữ im lặng.",n:"(Nói chậm.) Mình xin phép nói về phần buồn nhất, bằng sự tôn trọng.",f:[["Ngày","29/8/1988","Znews, Báo Nhân Dân"]]},
  {t:"Hải Dương",act:"Một câu duy nhất, không mô tả tai nạn.",n:"Ngày 29 tháng 8 năm 1988, Xuân Quỳnh, Lưu Quang Vũ và con trai Lưu Quỳnh Thơ qua đời trong một vụ tai nạn giao thông ở Hải Dương. (Dừng khoảng 5 giây. Không kể chi tiết, không nêu tuổi vì các nguồn ghi 12 hoặc 13.)"}]},

/* 7 — DI SẢN: hai bảng giải thưởng + dòng thông tin thêm tự đổi */
{id:"honors",name:"Di sản",th:"white",ghost:"DI SẢN",
 html:()=>`<div class="sc honors"><div class="plaque" data-b="0"><small>2001</small><b>Giải thưởng Nhà nước</b><span>VỀ VĂN HỌC NGHỆ THUẬT</span></div><div class="plaque" data-b="1"><small>2017</small><b>Giải thưởng Hồ Chí Minh</b><span>VỀ VĂN HỌC NGHỆ THUẬT</span></div></div>
  <p class="fun tick" data-b="1"><span>Có thể bạn chưa biết · Năm 2019, Google dành Doodle cho sinh nhật thứ 77 của cô.</span><span>Có thể bạn chưa biết · Năm 2022, nhân 80 năm ngày sinh, sách «Trong đáy mắt trời xanh là vĩnh viễn» ra mắt.</span></p>`,
 beats:[
  {t:"2001",act:"Bảng giải thưởng thứ nhất.",n:"Cuộc đời khép lại, nhưng thơ thì ở lại. Năm 2001, Xuân Quỳnh được truy tặng Giải thưởng Nhà nước về văn học nghệ thuật.",f:[["Giải","2001","Znews, Báo Nhân Dân"]]},
  {t:"2017",act:"Bảng thứ hai; dòng chữ nhỏ bên dưới tự đổi giữa hai thông tin thêm.",n:"Và năm 2017, cô được truy tặng Giải thưởng Hồ Chí Minh. Mình chỉ dùng đúng tên giải, không thêm danh xưng nào khác.",f:[["Giải","2017","Báo Nhân Dân"],["Doodle","6/10/2019","doodles.google"],["Sách","6/10/2022","Báo Nhân Dân"]]}]},

/* 8 — BẢO TÀNG 2.5D: bấm một lần, camera tự đi qua 12 tác phẩm */
{id:"museum",name:"Bảo tàng thơ",th:"white",auto:2900,ghost:"THI CA",
 html:()=>`<div class="hallhost"></div><div class="ov" data-b="0" data-o="1"><p class="k">DI SẢN TRÊN TRANG SÁCH</p><h1 class="kin">${K("Bảo tàng\n*của thi ca*")}</h1></div>`,
 hook(b,a){ if(!$("hall")) mountHall(); if(a) whoosh(); b===0 ? galGo(0,!a,true) : galGo(b-1,!a); },
 beats:[{t:"Bảo tàng của thi ca",act:"Phòng trưng bày trắng. Bấm một lần: camera tự đi qua 12 tác phẩm.",n:"Giờ mình mời cả lớp bước vào một phòng trưng bày nhỏ, nơi mỗi tập thơ là một bức tranh. (Bấm SPACE một lần, camera tự đi. Bấm thêm để bỏ qua.)"},
  ...WORKS.map(([w,f,y,x])=>({t:w,act:"Camera trượt tới tranh; tranh xoay thẳng, các tranh khác mờ lùi.",n:"Tác phẩm: "+w+". (Bổ sung lời dẫn sau khi tra cứu.)",f:[["Năm",y||"không hiển thị",x||UNV],["Ảnh",f,"Bạn tự thêm"]]}))]},

/* 9 — THUYỀN VÀ BIỂN: một cảnh, chữ và biển đổi tại chỗ */
{id:"poem",name:"Thuyền và biển",th:"white",ghost:"",sea:mk("white",.5,0,0,.38),
 html:()=>`<div class="stackcap">${CAPS.map((c,k)=>`<div class="sc center cap" data-b="${k}" data-o="${k+1}">${c}</div>`).join("")}</div>`,
 beats:[
  {t:"Thuyền và biển",sea:mk("white",.5,0,0,.38),act:"Phòng trắng chuyển thành đại dương trắng.",n:"Từ căn phòng trắng, ta bước ra biển. Bài thơ in trong tập Hoa dọc chiến hào, và ra đời trước khi Xuân Quỳnh đến với Lưu Quang Vũ. Vì vậy thuyền và biển ở đây không phải chuyện của hai người; mình chỉ nói về bài thơ.",f:[["In trong","Hoa dọc chiến hào (1968)","SGK, Báo Nhân Dân"],["Năm sáng tác","Trước 1973","Báo Nhân Dân; các nguồn không thống nhất — không nêu năm cụ thể"]]},
  {t:"Cảnh A — Con thuyền",sea:mk("white",.5,1.3,0,.38,.5),act:"Thuyền nhỏ hiện trên biển lặng.",n:"Trước hết là con thuyền: nhỏ bé, mong manh, nhưng biết hướng về một nơi."},
  {t:"Cảnh B — Biển",sea:mk("white",.9,.35,0,.3,.5),act:"Camera nới ra: biển mênh mông.",n:"Rồi đến biển: mênh mông, sâu thẳm. Hai hình ảnh ấy đặt cạnh nhau cho ta cảm giác về hai con người."},
  {t:"Ẩn dụ",sea:mk("white",.8,.7,0,.34),act:"Hai dòng hiện cùng lúc.",n:"Cách hiểu thường gặp là thuyền tượng trưng cho người con trai, biển cho người con gái.",f:[["Cách hiểu","Thuyền = anh, biển = em","Loigiaihay/SGK; một cách đọc, không phải duy nhất"]]},
  {t:"Cảnh C — Gắn kết",th:"violet",sea:mk("violet",.7,.9,0,.4,.5),act:"Thuyền và biển vào cùng một khung.",n:"Ở khổ thơ nổi tiếng, bài thơ nói rằng chỉ thuyền mới hiểu biển mênh mông đến đâu. (Muốn trích hai dòng thì tự lấy từ văn bản gốc, bài còn thời hạn bản quyền.)"},
  {t:"Cảnh D — Sóng gió",th:"grey",sea:mk("violet",1.7,.8,1,.55,.5),act:"Biển động mạnh hơn, thuyền chao.",n:"Nhưng tình yêu luôn đi kèm lo âu. Biển động, và câu hỏi cũng hiện ra: nếu có ngày xa nhau thì sao?"},
  {t:"Cảnh E — Xa cách",th:"grey",sea:mk("violet",1.1,.3,.4,.6,.78),act:"Thuyền nhỏ lại, trôi về mép phải.",n:"Con thuyền nhỏ dần trong khung hình. Đó là nỗi sợ xa cách mà bài thơ nói thật thà."},
  {t:"Cảnh F — Trở về",th:"gold",sea:mk("gold",.6,1.1,0,.42,.45),act:"Ánh vàng trở lại, thuyền về giữa khung.",n:"Cuối cùng, ánh vàng trở lại: bài thơ khép lại bằng niềm tin vào sự gắn bó."}]},

/* 10 — NGHỆ THUẬT: bento */
{id:"art",name:"Nghệ thuật",th:"violet",ghost:"NGHỆ THUẬT",sea:mk("violet",.6,.8,0,.4,.5),
 html:()=>`<div class="bento"><div class="hd" data-b="0"><p class="k">NGHỆ THUẬT</p><h1 class="kin sm">${K("Bốn dấu hiệu\n*của bài thơ*")}</h1></div>
  <div class="tile a" data-b="0"><small>01</small><b>Thể năm chữ</b><span>7 khổ × 4 câu, nhịp ngắn như sóng, gần lời ru.</span></div>
  <div class="tile" data-b="1"><small>02</small><b>Ẩn dụ</b><span>Thuyền và biển là hai con người.</span></div>
  <div class="tile" data-b="2"><small>03</small><b>Nhân hoá</b><span>Thuyền biết hiểu, biển biết nhớ.</span></div>
  <div class="tile" data-b="3"><small>04</small><b>Điệp cấu trúc &amp; câu hỏi tu từ</b><span>Nhấn nỗi nhớ xa cách và tiếng lo âu của người yêu.</span></div></div>`,
 beats:[
  {t:"Thể năm chữ",act:"Tiêu đề và ô 01.",n:"Về hình thức, bài thơ gồm bảy khổ, mỗi khổ bốn câu, năm chữ một dòng.",f:[["Cấu trúc","7 khổ × 4 câu","SGK; "+UNV+" với văn bản"]]},
  {t:"Ẩn dụ",act:"Ô 02.",n:"Thuyền và biển là ẩn dụ cho hai con người trong tình yêu."},
  {t:"Nhân hoá",act:"Ô 03.",n:"Thuyền biết hiểu, biển biết nhớ: những vật vô tri mang tình cảm của con người. (Kiểm tra lại với bài gốc.)"},
  {t:"Điệp & câu hỏi tu từ",act:"Ô 04.",n:"Cấu trúc lặp lại nhấn nỗi nhớ, còn những câu hỏi là tiếng lo âu của người yêu.",f:[["Thủ pháp","Điệp cấu trúc, câu hỏi tu từ","SGK/Loigiaihay"]]}]},

/* 11 — SO SÁNH: chia đôi màn hình */
{id:"compare",name:"Hai giọng thơ",th:"ink",ghost:"",
 html:()=>`<div class="cmp"><div class="half g" data-b="0"><p class="k">NỒNG NHIỆT · GIỤC GIÃ</p><h1 class="kin sm">${K("Xuân Diệu")}</h1><p class="s">Vội vàng · Yêu · Biển</p></div>
  <div class="half v" data-b="1"><p class="k">THÂN MẬT · GẮN BÓ</p><h1 class="kin sm">${K("Xuân Quỳnh")}</h1><p class="s">Lo âu rất đời thường.</p></div></div>
  <p class="verdict" data-b="2">Hai giọng thơ, không hơn kém.</p>`,
 beats:[
  {t:"Xuân Diệu",act:"Nửa trái vàng rực trượt vào.",n:"Hãy đặt cạnh một nhà thơ tình lớn khác là Xuân Diệu, người của những khát khao nồng nhiệt: Vội vàng, Yêu, Biển. (Chưa trích câu nào.)",f:[["Tác phẩm","Vội vàng, Yêu, Biển",UNV]]},
  {t:"Xuân Quỳnh",act:"Nửa phải ngà – tím trượt vào.",n:"Còn Xuân Quỳnh nói về tình yêu bằng giọng thân mật, gắn bó và nhiều lo âu của đời sống hằng ngày."},
  {t:"Hai cách yêu",act:"Dòng kết luận ở giữa.",n:"Mình không nói ai yêu mãnh liệt hơn ai. Đó là hai cá tính thơ khác nhau."}]},

/* 12 — KẾT */
{id:"end",name:"Biển vĩnh hằng",th:"white",ghost:"",sea:mk("white",.5,1.2,0,.38,.5),
 html:()=>`<div class="stackcap"><div class="sc center cap" data-b="0" data-o="1"><h1 class="kin sm">${K("Một cuộc đời có thể khép lại.\n*Nhưng những rung động thì còn ở lại.*")}</h1></div>
  <div class="sc center cap" data-b="1"><p class="k">1942 — 1988</p><h1 class="kin">${K("XUÂN QUỲNH")}</h1><p class="s">THANK YOU.</p></div></div>`,
 beats:[
  {t:"Biển vĩnh hằng",act:"Trở về biển lúc mở đầu.",n:"Một cuộc đời có thể khép lại, nhưng những rung động thì còn ở lại."},
  {t:"Kết",th:"ink",sea:mk("night",.5,1.2,0,.5,.5),act:"Tên, năm sinh – năm mất, lời cảm ơn.",n:"Xuân Quỳnh đã đi xa, nhưng mỗi lần có ai đó đọc Thuyền và biển, cô lại một lần nữa ở bên chúng ta. Xin cảm ơn thầy cô và các bạn đã lắng nghe."}]}
];
const STEPS = []; SC.forEach((s,si)=>s.beats.forEach((b,bi)=>STEPS.push({s:si,b:bi})));

/* ---------- Engine ---------- */
const view = new URLSearchParams(location.search).get("view") || "single";
document.body.className = "v-" + view;
const content = $("content");
let cur = -1, shown = -1, building = 0, lastSea, lastTh, T = 0, autoOn = false, ghostTw;

function showBeat(si,b,anim){
  const sc = SC[si], bt = sc.beats;
  content.querySelectorAll("[data-b]").forEach(e=>{
    const from = +e.dataset.b, to = e.dataset.o ? +e.dataset.o : 1e9, on = b>=from && b<to;
    if(on===e._on) return; e._on = on; gsap.killTweensOf(e);
    if(!anim || REDUCED){ gsap.set(e,{autoAlpha:on?1:0,y:0,filter:"none"}); return; }
    if(on){
      gsap.fromTo(e,{autoAlpha:0,y:26,filter:"blur(10px)"},{autoAlpha:1,y:0,filter:"blur(0px)",duration:1.1,ease:"power3.out",clearProps:"filter"});
      (e.matches(".kin")?[e]:[...e.querySelectorAll(".kin")]).forEach(k=>{
        gsap.fromTo(k.querySelectorAll("i"),{yPercent:105,opacity:0,filter:"blur(8px)"},{yPercent:0,opacity:1,filter:"blur(0px)",duration:1.3,stagger:.03,ease:"expo.out",clearProps:"filter"});
        k.classList.remove("ca"); void k.offsetWidth; k.classList.add("ca"); });
      e.querySelectorAll(".ph .im img").forEach(im=>{ gsap.fromTo(im,{clipPath:"inset(0 100% 0 0)",scale:1.14},{clipPath:"inset(0 0% 0 0)",duration:1.4,ease:"expo.inOut"}); gsap.to(im,{scale:1,duration:8,ease:"power1.out",delay:.2}); });
    } else gsap.to(e,{autoAlpha:0,y:-18,filter:"blur(8px)",duration:.6,ease:"power2.in"});
  });
  let sea = sc.sea||null, th = sc.th;
  for(let k=0;k<=b;k++){ if("sea" in bt[k]) sea = bt[k].sea; if(bt[k].th) th = bt[k].th; }
  if(sea!==lastSea){ lastSea = sea; setSea(sea,!anim); }
  if(th!==lastTh){ lastTh = th; document.body.dataset.th = th; }
  sc.hook && sc.hook(b,anim);
  if(bt[b].glitch && anim && !REDUCED){ document.body.classList.add("glitch"); setTimeout(()=>document.body.classList.remove("glitch"),420); }
}
function build(si){
  const sc = SC[si]; clearInterval(typer); gsap.killTweensOf("#content *");
  content.innerHTML = sc.html(); bindMiss(content);
  content.querySelectorAll("[data-b]").forEach(e=>{ e._on = false; gsap.set(e,{autoAlpha:0}); });
  lastSea = undefined; lastTh = undefined;
  $("ghost").textContent = (sc.ghost||"") ? (sc.ghost+"   ").repeat(2) : "";
  gsap.killTweensOf("#ghost"); gsap.set("#ghost",{x:0});
  if(sc.ghost && !REDUCED) gsap.to("#ghost",{x:"-50%",duration:90,ease:"none",repeat:-1});
  gsap.killTweensOf(content); gsap.set(content,{scale:1,autoAlpha:1});
  if(!REDUCED) gsap.to(content,{scale:1.035,duration:25,ease:"none"});       // đẩy máy chậm (slow push-in)
}
function flare(){ if(REDUCED) return; gsap.fromTo("#flare",{scaleX:0,opacity:1},{scaleX:1,opacity:0,duration:1.2,ease:"power2.out"}); whoosh(); }

function go(i,remote){
  i = Math.max(0,Math.min(STEPS.length-1,i)); if(i===cur) return;
  const delta = i-cur, first = cur<0, st = STEPS[i]; cur = i;
  if(!remote && view!=="audience" && bc) bc.postMessage({t:"go",i});
  if(st.s!==shown){
    shown = st.s; autoOn = false; clearTimeout(building);
    const apply = () => { building = 0; const s2 = STEPS[cur]; build(s2.s); showBeat(s2.s,s2.b,s2.b===0); };
    if(first||REDUCED) apply(); else { flare(); gsap.to(content,{autoAlpha:0,duration:.4}); building = setTimeout(apply,420); }
  } else if(!building) showBeat(st.s,st.b,Math.abs(delta)===1);
  $("bar-i").style.width = ((cur+1)/STEPS.length*100)+"%";
  if(view!=="audience") updatePanel();
  arm();
}
function arm(){
  clearTimeout(T); if(view==="audience") return;
  const st = STEPS[cur], sc = SC[st.s];
  if(st.b>=sc.beats.length-1){ autoOn = false; return; }
  if(autoOn || (sc.auto && st.b>0)) T = setTimeout(()=>go(cur+1), sc.beats[st.b].d || sc.auto || 3500);
}
function updatePanel(){
  const st = STEPS[cur], sc = SC[st.s], b = sc.beats[st.b], nx = STEPS[cur+1];
  $("p-chap").textContent = sc.name.toUpperCase();
  $("p-ctr").textContent = `NHỊP ${st.b+1} / ${sc.beats.length}${(autoOn||(sc.auto&&st.b>0))&&st.b<sc.beats.length-1?" · TỰ CHẠY":""}`;
  $("p-title").textContent = b.t; $("p-act").textContent = "Hình ảnh: " + b.act; $("p-notes").textContent = b.n;
  $("p-facts").innerHTML = (b.f||[]).length ? b.f.map(([a,v,c])=>`<li><b>${a}:</b> ${v}<br><small>Nguồn: ${c}</small></li>`).join("") : "<li>—</li>";
  $("p-next").textContent = nx ? `${SC[nx.s].name} · ${SC[nx.s].beats[nx.b].t}` : "Hết bài.";
  $("p-jump").value = cur;
}

/* ---------- Điều khiển & đồng bộ ---------- */
let bc = null; try { bc = new BroadcastChannel("xq-presentation-v2"); } catch(e){}
if(bc) bc.onmessage = e => { if(e.data.t==="go") go(e.data.i,true); if(e.data.t==="hello" && view!=="audience") bc.postMessage({t:"go",i:cur}); };
const next = () => go(cur+1), prev = () => go(cur-1);
function openAudience(){ const w = window.open(location.pathname+"?view=audience","xq-audience","popup,width=1280,height=720");
  $("p-msg").textContent = w ? "Đã mở cửa sổ khán giả. Kéo nó sang máy chiếu rồi bấm F." : "Trình duyệt chặn cửa sổ mới. Cho phép popup, hoặc dùng một cửa sổ (phím P)."; }
const toggleFs = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(()=>{});
const toggleSound = () => { sound = !sound; $("p-snd").textContent = "Âm thanh (M): " + (sound?"bật":"tắt"); };
const toggleAuto = () => { autoOn = !autoOn; arm(); updatePanel(); };
document.addEventListener("keydown",e=>{
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  if(k===" "||k==="ArrowRight"){ e.preventDefault(); if(!e.repeat) next(); }
  else if(k==="ArrowLeft"){ e.preventDefault(); if(!e.repeat) prev(); }
  else if(k==="Home"){ e.preventDefault(); go(0); }
  else if(k==="End"){ e.preventDefault(); go(STEPS.length-1); }
  else if(k==="p"||k==="P"){ if(view==="single") document.body.classList.toggle("show-pres"); }
  else if(k==="a"||k==="A") toggleAuto();
  else if(k==="f"||k==="F") toggleFs();
  else if(k==="m"||k==="M") toggleSound();
  else if(k==="Escape") document.body.classList.remove("show-pres");
});
document.addEventListener("click",e=>{ if(e.target.matches("button")) e.target.blur(); });
$("b-next").onclick = $("p-nextb").onclick = next; $("b-prev").onclick = $("p-prev").onclick = prev;
$("p-aud").onclick = openAudience; $("p-fs").onclick = toggleFs; $("p-snd").onclick = toggleSound; $("p-auto").onclick = toggleAuto;
$("p-jump").innerHTML = SC.map((s,si)=>`<optgroup label="${s.name}">${STEPS.map((x,i)=>x.s===si?`<option value="${i}">${s.beats[x.b].t}</option>`:"").join("")}</optgroup>`).join("");
$("p-jump").onchange = e => go(+e.target.value);
addEventListener("resize",()=>{ resize(); if(cur>=0 && view!=="presenter"){ const st = STEPS[cur]; build(st.s); showBeat(st.s,st.b,false); } });
resize(); go(0);
if(view==="audience" && bc) bc.postMessage({t:"hello"});

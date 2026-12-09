/* THE ART OF XUÂN QUỲNH — engine trình chiếu theo "moment". Mọi nội dung nằm trong mảng M (hàm add). */
"use strict";
const CHAPTERS = ["THE AWAKENING","THE WOMAN BEHIND THE WORDS","THE LIFE SHE LIVED","THE LITTLE ROOM","THE LAST CHAPTER","THE IMMORTAL LEGACY","THE MUSEUM OF POETRY","THUYỀN VÀ BIỂN","THE ETERNAL SEA"];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const UNV = "CẦN ĐỐI CHIẾU với Bảo tàng Văn học VN / tiểu sử xuất bản trước khi dùng";
const ARCH = "ẢNH TƯ LIỆU";

/* ---------- Biển (canvas 2D) + bụi vàng + hạt vàng nổ thành sóng ---------- */
const PAL = {
  night: ["rgb(23,21,26)","rgb(74,62,90)","rgb(198,161,91)"],
  white: ["rgb(255,255,255)","rgb(247,245,239)","rgb(113,96,128)"],
  gold:  ["rgb(52,36,16)","rgb(214,170,90)","rgb(120,78,28)"],
  violet:["rgb(247,245,239)","rgb(203,191,220)","rgb(113,96,128)"]
};
const sea = (pal,amp,boat,storm,sunY,bx) => ({pal,amp,boat,storm,sunY,bx:bx??.5});
const S = {c1:PAL.night[0],c2:PAL.night[1],c3:PAL.night[2],amp:.6,boat:1,storm:0,sunY:.45,bx:.5};
const cv = document.getElementById("sea"), cx = cv.getContext("2d");
const DUST = Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.8+.4,s:Math.random()*.02+.005}));
const BURST = Array.from({length:240},()=>({a:Math.random()*6.283,v:.3+Math.random()*.7,u:Math.random(),r:Math.random()*2+.6}));
let seaOn = false, raf = 0, burstT = -99;
function resize(){ cv.width = innerWidth; cv.height = innerHeight; }
function wave(x,l,t,a){ return Math.sin(x*.004*(1+l*.3)+t*(.6+l*.2))*a + Math.sin(x*.011+t*1.4+l)*a*S.storm*.8; }
function drawSea(ts){
  if(!seaOn){ raf = 0; return; }
  raf = requestAnimationFrame(drawSea);
  const W = cv.width, H = cv.height, t = ts/1000;
  const g = cx.createLinearGradient(0,0,0,H*.7); g.addColorStop(0,S.c1); g.addColorStop(1,S.c2);
  cx.fillStyle = g; cx.fillRect(0,0,W,H);
  cx.globalAlpha = .55; cx.fillStyle = "rgb(226,189,116)";
  cx.beginPath(); cx.arc(W*.5,H*S.sunY,H*.1,0,7); cx.fill(); cx.globalAlpha = 1;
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
  // bụi vàng trôi chậm
  cx.fillStyle = "rgb(226,189,116)";
  DUST.forEach(p=>{ p.y -= p.s*.1; if(p.y<0) p.y = 1;
    cx.globalAlpha = .25+.35*Math.sin(t+p.x*9);
    cx.beginPath(); cx.arc(p.x*W+Math.sin(t*.5+p.y*6)*14,p.y*H,p.r,0,7); cx.fill(); });
  // hạt vàng nổ rồi lắng thành mặt sóng
  const bt = t-burstT;
  if(bt>0 && bt<7){
    BURST.forEach(p=>{
      const bx = W/2+Math.cos(p.a)*p.v*W*.45, by = H*.45+Math.sin(p.a)*p.v*H*.45;
      let x,y;
      if(bt<.9){ const k = 1-Math.pow(1-bt/.9,3); x = W/2+(bx-W/2)*k; y = H*.45+(by-H*.45)*k; }
      else{ const f = Math.min(1,(bt-.9)/2.2), e = f*f*(3-2*f), tx = p.u*W, ty = H*.58+wave(tx,2,t,S.amp*H*.024);
        x = bx+(tx-bx)*e; y = by+(ty-by)*e; }
      cx.globalAlpha = Math.max(0,Math.min(1,(7-bt)/2))*.9;
      cx.beginPath(); cx.arc(x,y,p.r,0,7); cx.fill();
    });
  }
  cx.globalAlpha = 1;
}
function setSea(p, instant){
  const on = !!p;
  if(on && !seaOn){ seaOn = true; if(!raf) raf = requestAnimationFrame(drawSea); }
  cv.style.opacity = on ? 1 : 0;
  if(!on){ setTimeout(()=>{ if(cv.style.opacity==="0"){ seaOn = false; } },1300); return; }
  if(p.burst) burstT = performance.now()/1000;
  const c = PAL[p.pal], to = {c1:c[0],c2:c[1],c3:c[2],amp:p.amp,boat:p.boat,storm:p.storm,sunY:p.sunY,bx:p.bx};
  if(REDUCED||instant) Object.assign(S,to); else gsap.to(S,{...to,duration:2.2,ease:"power2.inOut",overwrite:true});
}

/* ---------- Âm thanh (WebAudio, không file ngoài, tắt mặc định) ---------- */
let sound = false, actx = null;
const ac = () => actx = actx || new (window.AudioContext||window.webkitAudioContext)();
function tick(){ if(!sound) return; const a = ac(), o = a.createOscillator(), g = a.createGain();
  o.frequency.value = 900+Math.random()*300; o.type = "square"; g.gain.value = .015;
  o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime+.025); }
function whoosh(){ if(!sound) return; const a = ac(), n = a.sampleRate*1.4, b = a.createBuffer(1,n,a.sampleRate), d = b.getChannelData(0);
  for(let i=0;i<n;i++) d[i] = (Math.random()*2-1)*Math.sin(Math.PI*i/n);
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  f.type = "lowpass"; f.frequency.value = 600; g.gain.value = .05; s.buffer = b; s.connect(f); f.connect(g); g.connect(a.destination); s.start(); }

/* ---------- Dữ liệu moment ---------- */
const M = [];
const add = (ch,t,o) => M.push({ch,t,th:"ivory",sea:null,type:"gen",v:{},n:"",f:[],act:"",...o});

/* CHƯƠNG 1 */
add(1,"Màn đen, con trỏ",{th:"ink",type:"cursor",act:"Màn đen, con trỏ nhấp nháy.",
  n:"(Chờ khán giả im lặng. Chưa nói gì — để con trỏ nhấp nháy vài giây rồi bấm SPACE.)"});
add(1,"Gõ câu hỏi",{th:"ink",type:"chat",chat:1,act:"Giao diện chatbot hiện ra, câu hỏi được gõ từng chữ.",
  n:"Mỗi câu chuyện đều bắt đầu từ một câu hỏi. Hôm nay mình bắt đầu bằng một câu hỏi rất đơn giản, và mình cũng không chắc máy sẽ trả lời ra sao..."});
add(1,"Chatbot trả lời",{th:"ink",type:"chat",chat:2,act:"Chatbot đáp lại (kịch bản dựng sẵn, không phải AI thật).",
  n:"Và đây là câu trả lời. Một cái tên hiện ra: Xuân Quỳnh. Bấm tiếp để cùng ra biển với cô."});
add(1,"Tên đề tài",{th:"ink",type:"gen",glitch:true,sea:{...sea("night",.8,1.2,0,.5),burst:1},
  v:{k:"MỘT HÀNH TRÌNH QUA THI CA VÀ CUỘC ĐỜI",t:"THUYỀN VÀ BIỂN<br><em>Xuân Quỳnh</em>",cls:"center"},
  act:"Nhiễu hình ngắn → hạt vàng nổ rồi lắng thành sóng → con thuyền hiện → tiêu đề lớn.",
  n:"Kính chào thầy cô và các bạn. Hôm nay mình xin kể về một người phụ nữ đã biến những rung động của trái tim thành thơ ca: nhà thơ Xuân Quỳnh. Cô sống chỉ 45 năm, nhưng để lại những câu thơ về tình yêu, về gia đình, về nỗi lo mất mát mà đến nay vẫn làm ta xúc động. Bài thuyết trình đi qua cuộc đời cô, qua những người cô yêu thương, rồi dừng lâu nhất ở một bài thơ: Thuyền và biển. Mời thầy cô và các bạn cùng ra khơi.",
  f:[["Năm","1942–1988","Đề bài"]]});

/* CHƯƠNG 2 */
add(2,"Người đàn bà sau những con chữ",{v:{k:"CHƯƠNG 02",t:"Người đàn bà<br><em>sau những con chữ</em>"},act:"Tiêu đề chương, chữ trồi lên qua mặt nạ.",
  n:"Trước khi là một cái tên trong sách giáo khoa, Xuân Quỳnh là một con người bằng xương bằng thịt. Mình xin bắt đầu từ đó."});
add(2,"Chân dung",{v:{k:"6.10.1942",t:"Nguyễn Thị<br>Xuân Quỳnh",cls:"has-img",img:["xuan-quynh-portrait.jpg","Chân dung Xuân Quỳnh",ARCH]},
  act:"Ảnh chân dung mở bằng màn quét, phóng chậm (Ken Burns); ngày sinh hiện cùng tên.",
  n:"Cô tên khai sinh là Nguyễn Thị Xuân Quỳnh, sinh ngày 6 tháng 10 năm 1942.",
  f:[["Ngày sinh","6/10/1942","Đề bài; CẦN ghi nguồn tiểu sử cụ thể"],["Ảnh","xuan-quynh-portrait.jpg","CHƯA có file — cần nguồn/giấy phép"]]});
add(2,"Quê hương",{v:{k:"QUÊ HƯƠNG",t:"Hà Đông",s:"Nơi Xuân Quỳnh sinh ra."},act:"Một dữ kiện: Hà Đông.",
  n:"Cô sinh ra ở Hà Đông, nay thuộc Hà Nội. Mình chỉ giữ một dữ kiện này trên màn hình để cả lớp nhớ.",f:[["Quê","Hà Đông","Đề bài"]]});
add(2,"Thời trẻ",{v:{k:"THỜI TRẺ",t:"Trước khi làm thơ,<br>cô từng múa.",cls:"has-img imgr",img:["xuan-quynh-young.jpg","Xuân Quỳnh thời trẻ",ARCH]},
  act:"Ảnh thời trẻ + một câu về nghề múa.",
  n:"Ít người biết trước khi chuyên tâm viết, Xuân Quỳnh từng là diễn viên múa. Có lẽ vì vậy, thơ cô có nhịp điệu rất riêng. (Câu 'có lẽ' là suy luận để dẫn dắt, đừng nói như sự thật đã kiểm chứng.)",
  f:[["Nghề múa","Có nhiều nguồn nhắc","CẦN đối chiếu"]]});
add(2,"1955 — Diễn viên múa",{v:{k:"THÁNG 2 · 1955",t:"Gia nhập<br><em>Đoàn Văn công nhân dân Trung ương</em>",s:"Được đào tạo thành diễn viên múa.",cls:"center"},
  act:"Một mốc thời gian lớn, nền ngà.",n:"Tháng 2 năm 1955, khi còn rất nhỏ, cô vào Đoàn Văn công nhân dân Trung ương và được đào tạo thành diễn viên múa.",
  f:[["Mốc","2/1955","Bài giới thiệu tác giả trên mạng; CẦN đối chiếu tiểu sử xuất bản"]]});
add(2,"1959 — Viên",{v:{k:"1959",t:"Đại hội Thanh niên<br>Sinh viên Thế giới",s:"Vienna, Áo.",cls:"center"},
  act:"Tên thành phố hiện dưới tiêu đề.",n:"Năm 1959, cô tham gia Đại hội Thanh niên Sinh viên Thế giới ở Vienna. Mình chỉ nêu mốc này, không thêm chi tiết chưa kiểm chứng.",
  f:[["Mốc","1959, Vienna","Cùng nguồn trên; CẦN đối chiếu"]]});
add(2,"1967–1973 — Chiến trường",{v:{k:"1967 — 1973",t:"Đi tới<br><em>nơi có bom đạn</em>",s:"Vĩnh Linh, Quảng Bình, Quảng Trị, Cồn Cỏ.",cls:"center"},
  act:"Tên các vùng đất hiện lần lượt trong một dòng.",n:"Trong những năm kháng chiến chống Mỹ, cô không ngại lăn xả đến nhiều vùng đất để sống và ghi chép cùng quân dân.",
  f:[["Địa danh","Vĩnh Linh, Quảng Bình, Quảng Trị, Cồn Cỏ","Báo Znews (sách 'Trong đáy mắt trời xanh là vĩnh viễn')"]]});
add(2,"1968 — Hoa dọc chiến hào",{v:{k:"1968",t:"Hoa dọc<br><em>chiến hào</em>",s:"Tập thơ in chung bài Thuyền và biển.",cls:"center"},
  act:"Tên tập thơ hiện, năm 1968 mờ phía sau.",n:"Năm 1968, tập Hoa dọc chiến hào ra đời. Hãy nhớ tên tập này, vì bài thơ chúng ta sẽ phân tích nằm trong đó.",
  f:[["Tập thơ","Hoa dọc chiến hào (1968)","Nhiều nguồn báo chí/SGK; CẦN đối chiếu bìa"]]});

/* CHƯƠNG 3 */
add(3,"Những người cô yêu thương",{v:{k:"CHƯƠNG 03",t:"Cuộc đời<br><em>cô đã sống</em>"},act:"Tiêu đề chương.",
  n:"Thơ Xuân Quỳnh gắn rất chặt với đời sống riêng, nên mình cần kể rõ những mối quan hệ. Mình sẽ đi chậm, từng người một, để không ai bị nhầm với ai."});
add(3,"Lưu Quang Vũ",{v:{k:"CHỒNG SAU CỦA XUÂN QUỲNH",t:"Lưu Quang Vũ",s:"Nhà thơ, nhà viết kịch.",cls:"has-img",img:["luu-quang-vu.jpg","Lưu Quang Vũ",ARCH]},
  act:"Ảnh Lưu Quang Vũ hiện khi giới thiệu tên.",n:"Người đầu tiên là Lưu Quang Vũ — nhà thơ, nhà viết kịch, người về sau trở thành chồng của Xuân Quỳnh.",
  f:[["Ảnh","luu-quang-vu.jpg","CHƯA có file — cần nguồn/giấy phép"]]});
add(3,"Tố Uyên",{v:{k:"VỢ ĐẦU CỦA LƯU QUANG VŨ",t:"Tố Uyên",s:"Không phải vợ của Xuân Quỳnh.",cls:"has-img imgr",img:["to-uyen.jpg","Tố Uyên",ARCH]},
  act:"Ảnh Tố Uyên đúng lúc nhắc tên.",n:"Trước Xuân Quỳnh, Lưu Quang Vũ đã có một cuộc hôn nhân với bà Tố Uyên. Xin lưu ý: Tố Uyên là vợ cũ của Lưu Quang Vũ, không phải của Xuân Quỳnh.",
  f:[["Quan hệ","Vợ đầu của Lưu Quang Vũ","CẦN ghi nguồn cụ thể"],["Ảnh","to-uyen.jpg","CHƯA có file"]]});
add(3,"Bản đồ quan hệ",{th:"violet",type:"map",act:"Sơ đồ: hai cuộc hôn nhân tách bạch.",
  n:"Để khỏi nhầm, mình vẽ lại: bên trái là người chồng đầu của Xuân Quỳnh, mình không nêu tên vì chưa kiểm chứng được. Bên phải là bà Tố Uyên, vợ đầu của Lưu Quang Vũ. Ở giữa là Xuân Quỳnh và Lưu Quang Vũ. Hai nhóm này tách bạch.",
  f:[["Chồng đầu của XQ","Không nêu tên",UNV],["Tố Uyên","Vợ đầu của LQV","CẦN nguồn"]]});
add(3,"Hai người cùng khung hình",{v:{k:"MỘT GIA ĐÌNH",t:"Xuân Quỳnh<br>&amp; Lưu Quang Vũ",cls:"has-img",img:["xuan-quynh-luu-quang-vu.jpg","Xuân Quỳnh và Lưu Quang Vũ",ARCH]},
  act:"Ảnh chung hiện bằng màn quét.",
  n:"Và đây là hai người cùng trong một khung hình. (Giai thoại 'Xuân Quỳnh giúp chồng cũ tìm người bạn đời mới' CHƯA kiểm chứng — không đưa lên màn hình.)",
  f:[["Giai thoại chồng cũ",UNV,"KHÔNG hiển thị"]]});

/* CHƯƠNG 4 */
add(4,"Căn phòng nhỏ",{v:{k:"CHƯƠNG 04",t:"Căn phòng<br><em>nhỏ</em>"},act:"Tiêu đề chương.",
  n:"Có một căn phòng rất nhỏ gắn với đôi vợ chồng này. Mình xin dựng nó lên."});
add(4,"Sàn nhà ~6 m²",{type:"room",room:1,act:"Vẽ viền sàn khoảng 6 m². Đây là MINH HOẠ.",
  n:"Khoảng sáu mét vuông — bằng một chiếc chiếu trải rộng. Đây là hình minh hoạ do nhóm vẽ, không phải ảnh tư liệu.",f:[["Diện tích","~6 m²",UNV]]});
add(4,"Đồ đạc",{type:"room",room:2,act:"Thêm bàn viết và chỗ nằm (MINH HOẠ).",
  n:"Trong không gian ấy có một chiếc bàn nhỏ, nơi những vần thơ và trang kịch được viết ra. Mình nhắc lại: hình này chỉ để hình dung."});

/* CHƯƠNG 5 */
add(5,"Yên lặng",{th:"grey",v:{k:"CHƯƠNG 05",t:"Chương cuối",cls:"center"},act:"Nền xám tím.",
  n:"(Nói chậm.) Mình xin phép nói về phần buồn nhất, bằng sự tôn trọng."});
add(5,"29.08.1988",{th:"grey",v:{t:"29.08.1988",s:"Xuân Quỳnh, Lưu Quang Vũ và con trai Lưu Quỳnh Thơ qua đời trong một tai nạn giao thông tại Hải Dương.",cls:"center"},
  act:"Hiện ngày, giữ im lặng vài giây. Không mô tả tai nạn.",
  n:"Ngày 29 tháng 8 năm 1988, Xuân Quỳnh, Lưu Quang Vũ và con trai Lưu Quỳnh Thơ qua đời trong một vụ tai nạn giao thông ở Hải Dương. (Dừng khoảng 5 giây. Không kể chi tiết.)",
  f:[["Ngày","29/8/1988","Đề bài; CẦN nguồn báo chí/tiểu sử"],["Con trai","13 tuổi","Wikipedia; CẦN nguồn báo"]]});
add(5,"Im lặng",{th:"grey",v:{t:"…",cls:"center"},act:"Màn hình gần như trống. Giữ im lặng.",
  n:"(Dừng. Không nói gì khoảng 5 giây rồi chuyển sang phần di sản.)"});

/* CHƯƠNG 6 */
add(6,"Di sản",{th:"white",v:{k:"CHƯƠNG 06",t:"Di sản<br><em>còn ở lại</em>"},act:"Tiêu đề chương.",n:"Cuộc đời khép lại, nhưng thơ thì ở lại."});
add(6,"Giải thưởng Nhà nước 2001",{th:"white",v:{k:"2001",t:"Giải thưởng Nhà nước<br>về Văn học nghệ thuật",cls:"center"},act:"Một giải thưởng, một năm.",
  n:"Năm 2001, Xuân Quỳnh được truy tặng Giải thưởng Nhà nước về văn học nghệ thuật.",f:[["Giải","Giải thưởng Nhà nước VHNT, 2001","Đề bài; CẦN đối chiếu văn bản chính thức"]]});
add(6,"Giải thưởng Hồ Chí Minh 2017",{th:"white",v:{k:"2017",t:"Giải thưởng Hồ Chí Minh<br>về Văn học nghệ thuật",cls:"center"},act:"Một giải thưởng, một năm.",
  n:"Và năm 2017, cô được truy tặng Giải thưởng Hồ Chí Minh. Mình chỉ dùng đúng tên giải, không thêm danh xưng nào khác.",f:[["Giải","Giải thưởng Hồ Chí Minh, 2017","Đề bài; CẦN đối chiếu"]]});
add(6,"Google Doodle 2019",{th:"white",v:{k:"6.10.2019",t:"Google Doodle<br><em>kỷ niệm sinh nhật thứ 77</em>",cls:"center"},act:"Một dòng, không ảnh (chưa có quyền dùng ảnh Doodle).",
  n:"Năm 2019, Google dành Doodle cho Xuân Quỳnh nhân sinh nhật thứ 77 của cô — một dấu hiệu cho thấy thơ cô vẫn được nhắc đến ở tầm quốc tế.",
  f:[["Sự kiện","Doodle 6/10/2019","doodles.google (trang chính thức)"]]});
add(6,"80 năm ngày sinh",{th:"white",v:{k:"6.10.2022",t:"80 năm<br><em>ngày sinh</em>",s:"Sách «Trong đáy mắt trời xanh là vĩnh viễn» (Nhã Nam) ra mắt.",cls:"center"},act:"Mốc 2022 và tên cuốn sách.",
  n:"Năm 2022, nhân 80 năm ngày sinh, gia đình cùng Nhã Nam ra mắt cuốn sách gồm những trang viết lần đầu được công bố.",
  f:[["Sự kiện","80 năm ngày sinh, 6/10/2022","Báo Nhân Dân"]]});

/* CHƯƠNG 7 — bảo tàng 2.5D: camera tự đi dọc hành lang tranh bằng CSS perspective (không phải 3D thật) */
const WORKS = [
["Chồi biếc","choi-biec.jpg","CẦN tra (in chung, tập đầu)"],
["Hoa dọc chiến hào","hoa-doc-chien-hao.jpg","1968"],
["Gió Lào, cát trắng","gio-lao-cat-trang.jpg","1974"],
["Sân ga chiều em đi","san-ga-chieu-em-di.jpg","1984"],
["Tự hát","tu-hat.jpg","1984"],
["Lời ru trên mặt đất","loi-ru-tren-mat-dat.jpg","1987"],
["Hoa cỏ may","hoa-co-may.jpg","1989 (sau khi cô mất)"],
["Trong đáy mắt trời xanh là vĩnh viễn","trong-day-mat-troi-xanh.jpg","Nhã Nam, 2022"],
["Bản thảo / trang thơ","ban-thao.jpg","CẦN nguồn"],
["Thuyền và biển trong sách giáo khoa","sgk-thuyen-va-bien.jpg","CẦN nguồn"],
["Giấy chứng nhận giải thưởng","giai-thuong.jpg","CẦN nguồn"],
["Google Doodle 2019","doodle-2019.jpg","CẦN xin phép"]];
add(7,"Bảo tàng thơ",{th:"white",v:{k:"CHƯƠNG 07",t:"Bảo tàng<br><em>của thi ca</em>"},act:"Phòng trưng bày trắng. Bấm tiếp: camera bắt đầu đi vào hành lang.",
  n:"Giờ mình mời cả lớp bước vào một phòng trưng bày nhỏ, nơi mỗi tập thơ là một bức tranh."});
WORKS.forEach(([w,f,y],i)=>add(7,w,{th:"white",type:"gal",gal:i,
  act:"Camera trượt tới "+w+"; tranh quay thẳng về phía khán giả, các tranh khác mờ lùi.",
  n:"Tác phẩm: "+w+". (Bổ sung lời dẫn sau khi tra cứu; không dựng bìa giả nếu thiếu ảnh.)",
  f:[["Năm",y,UNV],["Ảnh",f,"CHƯA có file — bạn tự thêm"]]}));

/* CHƯƠNG 8 */
add(8,"Thuyền và biển",{th:"white",sea:sea("white",.5,0,0,.38),v:{k:"CHƯƠNG 08",t:"Thuyền<br><em>và biển</em>",cls:"center"},
  act:"Phòng trắng chuyển thành đại dương trắng.",n:"Từ căn phòng trắng, ta bước ra biển. Đây là trung tâm của buổi hôm nay."});
add(8,"Bối cảnh bài thơ",{th:"white",sea:sea("white",.5,.6,0,.38),v:{k:"BỐI CẢNH",t:"In trong tập<br><em>Hoa dọc chiến hào</em>",s:"Một bài thơ có trước cuộc hôn nhân với Lưu Quang Vũ.",cls:"center"},
  act:"Chữ nhỏ, biển lặng.",n:"Bài thơ in trong Hoa dọc chiến hào, năm 1968. Mình nói rõ: thuyền và biển ở đây không phải là chuyện của Xuân Quỳnh và Lưu Quang Vũ, vì họ đến với nhau muộn hơn.",
  f:[["In trong","Hoa dọc chiến hào (1968)","SGK, báo Nhân Dân"],["Năm sáng tác",UNV,"Các nguồn không thống nhất — KHÔNG nêu năm trên màn hình"],["Năm kết hôn với LQV","Khoảng 1973",UNV]]});
add(8,"Cấu trúc bài thơ",{th:"white",sea:sea("white",.6,.8,0,.38),v:{k:"HÌNH THỨC",t:"7 khổ,<br>mỗi khổ 4 câu",s:"Thể năm chữ, nhịp như sóng.",cls:"center"},
  act:"Số 7 × 4 hiện lớn, sóng nhịp theo.",n:"Bài thơ gồm bảy khổ, mỗi khổ bốn câu, năm chữ một dòng.",f:[["Cấu trúc","7 khổ × 4 câu","SGK Ngữ văn; CẦN đối chiếu văn bản"]]});
add(8,"Cảnh A — Con thuyền",{th:"white",sea:sea("white",.5,1.3,0,.38,.5),v:{k:"CẢNH A",t:"Con thuyền",s:"Nhỏ, mong manh, biết đi tìm.",cls:"center"},
  act:"Chiếc thuyền nhỏ hiện trên mặt biển lặng.",n:"Trước hết là con thuyền: nhỏ bé, mong manh, nhưng biết hướng về một nơi."});
add(8,"Cảnh B — Biển",{th:"white",sea:sea("white",.9,.35,0,.3,.5),v:{k:"CẢNH B",t:"Biển",s:"Rộng lớn, nhiều tầng, vẫn rất dịu dàng.",cls:"center"},
  act:"Camera nới ra: biển mênh mông.",n:"Rồi đến biển: mênh mông, sâu thẳm. Hai hình ảnh ấy đặt cạnh nhau cho ta cảm giác về hai con người."});
add(8,"Ẩn dụ",{th:"white",sea:sea("white",.8,.7,0,.34),v:{k:"ĐỌC BÀI THƠ",t:"Thuyền — người con trai.<br>Biển — người con gái.",s:"Cách hiểu phổ biến trong sách giáo khoa.",cls:"center"},
  act:"Hai dòng hiện lần lượt.",n:"Cách hiểu thường gặp là thuyền tượng trưng cho người con trai, biển cho người con gái, hai hình ảnh gắn với nhau trong tình yêu.",
  f:[["Cách hiểu","Thuyền = anh, biển = em","Bài phân tích SGK/Loigiaihay; một cách đọc, không phải duy nhất"]]});
add(8,"Cảnh C — Gắn kết",{th:"violet",sea:sea("violet",.7,.9,0,.4,.5),v:{k:"CẢNH C",t:"Thuyền hiểu biển.<br><em>Biển cần thuyền.</em>",s:"Hiểu nhau là điều gắn kết họ.",cls:"center",cls2:"sm"},
  act:"Thuyền và biển vào cùng một khung.",n:"Ở khổ thơ nổi tiếng, bài thơ nói rằng chỉ thuyền mới hiểu biển mênh mông đến đâu. (Muốn trích hai dòng thì tự lấy từ văn bản gốc.)",
  f:[["Trích","Tự thêm 2 dòng ngắn","Bài thơ còn trong thời hạn bản quyền"]]});
add(8,"Điệp cấu trúc",{th:"violet",sea:sea("violet",1.1,.5,.3,.5),v:{k:"NGHỆ THUẬT",t:"Điệp cấu trúc<br><em>nhấn nỗi nhớ</em>",cls:"center"},
  act:"Chữ hiện chậm, biển dịu.",n:"Cấu trúc 'những ngày không gặp nhau' được lặp lại để nhấn vào nỗi nhớ của những ngày xa cách.",f:[["Thủ pháp","Điệp cấu trúc","SGK; kiểm lại với bài gốc"]]});
add(8,"Cảnh D — Sóng gió",{th:"grey",sea:sea("violet",1.7,.8,1,.55,.5),v:{k:"CẢNH D",t:"Sóng gió",s:"Biển động. Lo âu xuất hiện: nếu một ngày xa nhau?",cls:"center"},
  act:"Biển động mạnh hơn, thuyền chao.",n:"Nhưng tình yêu luôn đi kèm lo âu. Biển động, và câu hỏi cũng hiện ra: nếu có ngày xa nhau thì sao?"});
add(8,"Cảnh E — Xa cách",{th:"grey",sea:sea("violet",1.1,.3,.4,.6,.78),v:{k:"CẢNH E",t:"Khoảng cách",s:"Con thuyền nhỏ dần trong khung hình.",cls:"center"},
  act:"Thuyền nhỏ lại, trôi về mép phải.",n:"Con thuyền nhỏ dần trong khung hình. Đó là nỗi sợ xa cách mà bài thơ nói thật thà."});
add(8,"Cảnh F — Trở về",{th:"gold",sea:sea("gold",.6,1.1,0,.42,.45),v:{k:"CẢNH F",t:"Ánh vàng<br>trở lại",s:"Niềm tin vào sự gắn bó.",cls:"center"},
  act:"Ánh vàng trở lại, thuyền về giữa khung.",n:"Cuối cùng, ánh vàng trở lại: bài thơ khép lại bằng niềm tin vào sự gắn bó."});
add(8,"Nghệ thuật",{th:"violet",sea:sea("violet",.6,.8,0,.4,.5),type:"list",
  v:{k:"NGHỆ THUẬT",t:"Bốn dấu hiệu của bài thơ",list:["Ẩn dụ: thuyền – biển là hai con người","Nhân hoá: thuyền biết hiểu, biển biết nhớ","Thể năm chữ: nhịp ngắn, gần lời ru","Câu hỏi tu từ: tiếng lo âu của người yêu"]},
  act:"Danh sách bốn thủ pháp, hiện lần lượt.",n:"Về nghệ thuật: ẩn dụ, nhân hoá, thể thơ năm chữ và những câu hỏi tu từ. (Kiểm tra lại từng nhận định với bài thơ gốc.)",
  f:[["Thể thơ","Năm chữ","SGK; CẦN đối chiếu"]]});
add(8,"Xuân Diệu",{th:"gold",sea:sea("gold",1.5,.5,.8,.4,.35),v:{k:"SO SÁNH",t:"Xuân Diệu",s:"Nhà thơ tình lớn của Việt Nam. Nồng nhiệt, giục giã: «Vội vàng», «Yêu», «Biển».",cls:"center"},
  act:"Biển vàng, rực, nhiều năng lượng.",n:"Hãy đặt cạnh một nhà thơ tình lớn khác là Xuân Diệu, người của những khát khao nồng nhiệt: Vội vàng, Yêu, Biển. (Chưa trích câu nào — cần đối chiếu.)",
  f:[["Tác phẩm","Vội vàng, Yêu, Biển","CẦN đối chiếu"]]});
add(8,"Xuân Quỳnh — giọng riêng",{th:"violet",sea:sea("violet",.6,.9,.1,.42,.5),v:{k:"SO SÁNH",t:"Xuân Quỳnh",s:"Thân mật, gắn bó, lo âu rất đời thường.",cls:"center"},
  act:"Biển ngà – tím, ánh vàng dịu.",n:"Còn Xuân Quỳnh nói về tình yêu bằng giọng thân mật, gắn bó và nhiều lo âu của đời sống hằng ngày."});
add(8,"Hai cách yêu",{th:"ivory",sea:sea("white",.7,.9,0,.4,.5),v:{k:"KẾT LUẬN",t:"Hai giọng thơ,<br>không hơn kém.",s:"Không nói ai yêu nhiều hơn ai. Chỉ là hai cách nói về trái tim.",cls:"center"},
  act:"Hai biển hoà vào nhau.",n:"Mình không nói ai yêu mãnh liệt hơn ai. Đó là hai cá tính thơ khác nhau."});

/* CHƯƠNG 9 */
add(9,"Biển vĩnh hằng",{th:"white",sea:sea("white",.5,1.2,0,.38,.5),v:{t:"Một cuộc đời có thể khép lại.<br><em>Nhưng những rung động thì còn ở lại.</em>",cls:"center"},
  act:"Trở về biển lúc mở đầu, bớt dần chi tiết.",n:"Một cuộc đời có thể khép lại, nhưng những rung động thì còn ở lại."});
add(9,"Kết",{th:"ink",sea:sea("night",.5,1.2,0,.5,.5),v:{k:"1942–1988",t:"XUÂN QUỲNH",s:"THANK YOU.",cls:"center"},
  act:"Tên, năm sinh – năm mất, lời cảm ơn.",
  n:"Xuân Quỳnh đã đi xa, nhưng mỗi lần có ai đó đọc Thuyền và biển, cô lại một lần nữa ở bên chúng ta. Xin cảm ơn thầy cô và các bạn đã lắng nghe."});

/* ---------- Dựng giao diện ---------- */
const $ = id => document.getElementById(id);
const view = new URLSearchParams(location.search).get("view") || "single";
document.body.className = "v-" + view;
const content = $("content");
let cur = -1, typer = 0, galI = -1;
const pad = n => String(n).padStart(3,"0");

function imgBox([file,cap,kind]){
  return `<figure class="ph"><img src="${file}" alt="${cap}" data-f="${file}"><figcaption>${kind} · ${cap}</figcaption></figure>`;
}
function bindMiss(root){
  root.querySelectorAll("img").forEach(im=>im.addEventListener("error",()=>{
    const d = document.createElement("div"); d.className = "miss"; d.textContent = "Chưa có ảnh: "+im.dataset.f; im.replaceWith(d); }));
}
function typeInto(el,text,done){
  clearInterval(typer); el.textContent = ""; el.classList.add("cur"); let i = 0;
  if(REDUCED){ el.textContent = text; el.classList.remove("cur"); done&&done(); return; }
  typer = setInterval(()=>{ el.textContent = text.slice(0,++i); tick();
    if(i>=text.length){ clearInterval(typer); el.classList.remove("cur"); done&&done(); } }, 38);
}
const PROMPT = "Hãy cho tôi biết về một người phụ nữ đã biến những rung động của trái tim thành thơ ca...";
const REPLY = "Đó có thể là Xuân Quỳnh (1942–1988) — người viết về tình yêu bằng giọng của một trái tim rất đời thường. Hãy ra biển cùng cô.";

function html(m){
  const v = m.v;
  if(m.type==="cursor") return `<div class="bigcur cur"></div>`;
  if(m.type==="chat") return `<div class="chat"><div class="u" id="cu"></div><div class="b" id="cb"></div></div>`;
  if(m.type==="map") return `<div class="map">
    <div class="node"><b>Người chồng đầu</b><small>của Xuân Quỳnh · không nêu tên</small></div><div class="link dash">đã chia tay</div>
    <div class="node core"><b>Xuân Quỳnh</b><small>1942–1988</small></div><div class="link">vợ chồng</div>
    <div class="node core"><b>Lưu Quang Vũ</b><small>nhà thơ, nhà viết kịch</small></div><div class="link dash">trước đó đã kết hôn</div>
    <div class="node"><b>Tố Uyên</b><small>vợ đầu của Lưu Quang Vũ</small></div></div>`;
  if(m.type==="room") return `<div class="sc center room"><svg viewBox="0 0 300 220" role="img" aria-label="Minh hoạ căn phòng khoảng 6 mét vuông">
    <rect id="rm" x="40" y="30" width="220" height="160" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${m.room>1?0:1}"/>
    <text x="150" y="115" text-anchor="middle" fill="currentColor" font-size="14" font-family="Cormorant Garamond">~ 6 m²</text>
    ${m.room>1?`<rect class="fur" x="52" y="42" width="70" height="28"/><rect class="fur" x="190" y="130" width="60" height="50"/><line class="fur" x1="52" y1="80" x2="90" y2="80"/>`:""}
    </svg><p class="tag">MINH HOẠ — KHÔNG PHẢI ẢNH TƯ LIỆU</p></div>`;
  if(m.type==="list") return `<div class="sc"><div><p class="k">${v.k}</p><h1 class="sm">${v.t}</h1></div><div class="works">${v.list.map(x=>`<p class="s">${x}</p>`).join("")}</div></div>`;
  return `<section class="sc ${v.cls||""}">${v.img?imgBox(v.img):""}<div class="tx">${v.k?`<p class="k">${v.k}</p>`:""}${v.t?`<h1 class="${v.cls2||""}">${v.t}</h1>`:""}${v.s?`<p class="s">${v.s}</p>`:""}</div></section>`;
}

/* Hành lang bảo tàng 2.5D: mỗi tranh nằm ở độ sâu z riêng, luân phiên trái/phải; camera = dịch #hall */
const galDims = () => ({X:innerWidth*.27, Z:innerWidth*.34});
const galSide = i => i%2 ? 1 : -1;
function mountHall(){
  content.innerHTML = `<div class="hallwrap"><div id="hall">${WORKS.map(([w,f,y],i)=>
    `<figure class="gf" data-i="${i}"><img src="${f}" alt="${w}" data-f="${f}" decoding="async"><figcaption><b>${w}</b>${y}</figcaption></figure>`).join("")}</div></div>`;
  bindMiss(content);
  const {X,Z} = galDims();
  content.querySelectorAll(".gf").forEach(f=>{ const i = +f.dataset.i;
    gsap.set(f,{xPercent:-50,yPercent:-50,x:galSide(i)*X,z:-i*Z,rotationY:-galSide(i)*40}); });
}
function galGo(i,instant){
  const {X,Z} = galDims(), s = galSide(i), d = (instant||REDUCED) ? 0 : 2.4;
  gsap.to("#hall",{x:-s*X,z:i*Z-110,duration:d,ease:"power3.inOut",overwrite:"auto"});
  content.querySelectorAll(".gf").forEach(f=>{ const j = +f.dataset.i, near = Math.abs(j-i);
    gsap.to(f,{rotationY:j===i?0:-galSide(j)*40,scale:j===i?1.18:1,opacity:j===i?1:(near>3?0:.28),duration:d,ease:"power3.inOut",overwrite:"auto"}); });
}

function render(){
  const m = M[cur];
  if(view!=="audience") updatePanel();
  $("bar-i").style.width = ((cur+1)/M.length*100)+"%";
  $("ctr").textContent = `${pad(cur+1)} / ${pad(M.length)}`;
  if(view==="presenter") return;
  clearInterval(typer);
  document.body.dataset.th = m.th; setSea(m.sea);
  $("chap").textContent = m.type==="cursor"||m.type==="chat" ? "" : `CHAPTER ${String(m.ch).padStart(2,"0")} / 09 · ${CHAPTERS[m.ch-1]}`;
  if(m.type==="gal"){
    if(!$("hall")){ mountHall(); const p = galI>=0 ? galI : Math.max(0,m.gal-1); galGo(p,true); }
    whoosh(); galGo(m.gal); galI = m.gal; return;
  }
  galI = -1; gsap.killTweensOf("#content *");
  content.innerHTML = html(m); bindMiss(content);
  if(m.type==="chat"){
    const u = $("cu"), b = $("cb");
    if(m.chat===1) typeInto(u,PROMPT); else { u.textContent = PROMPT; typeInto(b,REPLY); }
  }
  if(m.type==="room" && m.room===1 && !REDUCED) gsap.to("#rm",{strokeDashoffset:0,duration:1.8,ease:"power2.inOut"});
  if(!REDUCED){
    const kids = content.querySelectorAll(".tx > :not(h1), .node, .works p, .tag, .link");
    if(kids.length) gsap.from(kids,{opacity:0,y:18,duration:.9,stagger:.12,ease:"power3.out"});
    gsap.from("#content h1",{clipPath:"inset(0 0 100% 0)",yPercent:35,duration:1.3,ease:"expo.out"});
    gsap.from(".ph img",{clipPath:"inset(0 100% 0 0)",duration:1.4,ease:"expo.inOut"});
    gsap.fromTo(".ph img",{scale:1.14},{scale:1,duration:7,ease:"power1.out"});
  }
  if(m.glitch && !REDUCED){ document.body.classList.add("glitch"); setTimeout(()=>document.body.classList.remove("glitch"),400); }
  M.slice(cur+1,cur+3).forEach(x=>{ if(x.v.img){ const i = new Image(); i.src = x.v.img[0]; } });
}
function updatePanel(){
  const m = M[cur], n = M[cur+1];
  $("p-chap").textContent = `CHƯƠNG ${String(m.ch).padStart(2,"0")} / 09 · ${CHAPTERS[m.ch-1]}`;
  $("p-ctr").textContent = `MOMENT ${pad(cur+1)} / ${pad(M.length)}`;
  $("p-title").textContent = m.t;
  $("p-act").textContent = "Hình ảnh: " + m.act;
  $("p-notes").textContent = m.n;
  $("p-facts").innerHTML = m.f.length ? m.f.map(([a,b,c])=>`<li><b>${a}:</b> ${b}<br><small>Nguồn: ${c}</small></li>`).join("") : "<li>—</li>";
  $("p-next").textContent = n ? `${pad(cur+2)} · ${n.t} — ${n.act}` : "Hết bài.";
  $("p-jump").value = cur;
}

/* ---------- Điều hướng & đồng bộ ---------- */
let bc = null;
try { bc = new BroadcastChannel("xq-presentation"); } catch(e){}
function go(i,remote){
  i = Math.max(0,Math.min(M.length-1,i));
  if(i===cur) return;
  cur = i; render();
  if(!remote && bc) bc.postMessage({t:"go",i});
}
if(bc) bc.onmessage = e => {
  if(e.data.t==="go") go(e.data.i,true);
  if(e.data.t==="hello" && view!=="audience") bc.postMessage({t:"go",i:cur});
};
const next = () => go(cur+1), prev = () => go(cur-1);
function openAudience(){
  const w = window.open(location.pathname+"?view=audience","xq-audience","popup,width=1280,height=720");
  $("p-msg").textContent = w ? "Đã mở cửa sổ khán giả. Kéo nó sang máy chiếu rồi bấm F." : "Trình duyệt chặn cửa sổ mới. Cho phép popup, hoặc dùng một cửa sổ (phím P).";
}
function toggleFs(){ document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(()=>{}); }
function toggleSound(){ sound = !sound; $("p-snd").textContent = "Âm thanh (M): " + (sound?"bật":"tắt"); }

document.addEventListener("keydown",e=>{
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  if(k===" "||k==="ArrowRight"){ e.preventDefault(); if(!e.repeat) next(); }
  else if(k==="ArrowLeft"){ e.preventDefault(); if(!e.repeat) prev(); }
  else if(k==="Home"){ e.preventDefault(); go(0); }
  else if(k==="End"){ e.preventDefault(); go(M.length-1); }
  else if(k==="p"||k==="P"){ if(view==="single") document.body.classList.toggle("show-pres"); }
  else if(k==="f"||k==="F") toggleFs();
  else if(k==="m"||k==="M") toggleSound();
  else if(k==="Escape"){ document.body.classList.remove("show-pres"); }
});
document.addEventListener("click",e=>{ if(e.target.matches("button")) e.target.blur(); });
$("b-next").onclick = $("p-nextb").onclick = next;
$("b-prev").onclick = $("p-prev").onclick = prev;
$("p-aud").onclick = openAudience; $("p-fs").onclick = toggleFs; $("p-snd").onclick = toggleSound;
$("p-jump").innerHTML = M.map((m,i)=>`<option value="${i}">${pad(i+1)} · ${m.t}</option>`).join("");
$("p-jump").onchange = e => go(+e.target.value);
addEventListener("resize",()=>{ resize(); if($("hall") && galI>=0){ mountHall(); galGo(galI,true); } }); resize();
go(0);
if(view==="audience" && bc) bc.postMessage({t:"hello"});

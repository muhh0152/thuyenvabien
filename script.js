// MỖI DÒNG LÀ MỘT TRANG. t: tiêu đề, h: chữ trên màn, anh: tên file ảnh (thêm/bớt thoải mái, tối đa 6), n: lời dẫn
const S=[
{"ch":1,"t":"","look":"dark","h":"<div class=\"bigcur\"></div>","n":"Chờ cả lớp im lặng rồi bấm Space. Khung hỏi đáp sẽ tự gõ và tự sang trang tiêu đề."},
{"ch":1,"t":"","look":"dark","n":"Kính chào thầy cô và các bạn. Trước khi bắt đầu, mình thử hỏi một câu: ai là người phụ nữ đã biến những rung động của trái tim thành thơ? Câu trả lời dẫn chúng ta đến với Xuân Quỳnh.","q":"Bà hoàng thơ tình của văn học Việt Nam","a":"∞% chính là Xuân Quỳnh!! Uy tín! Không trượt đi đâu được."},
{"ch":1,"t":"Thuyền và biển","look":"dark cover near","h":"<p>Xuân Quỳnh (1942–1988)<br>Một hành trình qua cuộc đời và thơ ca</p>","n":"Bài trình bày hôm nay đi qua ba chặng: con người và cuộc đời Xuân Quỳnh, sự nghiệp của chị, và cuối cùng là bài thơ Thuyền và biển."},
{"ch":2,"t":"Tuổi thơ ở La Khê","h":"<p>Xuân Quỳnh tên đầy đủ là Nguyễn Thị Xuân Quỳnh, sinh ngày 6/10/1942 tại La Khê, Hà Đông.</p><p>Mẹ mất sớm, cha thường đi làm xa, chị lớn lên chủ yếu trong sự chăm sóc của bà nội.</p>","n":"Xuân Quỳnh sinh năm 1942 ở làng La Khê, Hà Đông. Chị mồ côi mẹ từ nhỏ và sống với bà. Sự thiếu vắng ấy giúp ta hiểu vì sao thơ chị luôn tha thiết với tình thân và một mái nhà.","anh":["xuan-quynh-portrait.jpg","xuan-quynh-young.jpg","04-c.jpg"]},
{"ch":2,"t":"Người tự học","h":"<p>Theo hồi ức của con trai Lưu Tuấn Anh, Xuân Quỳnh chỉ học hết lớp 4.</p><p>Chị tự học tiếng Việt qua đọc và viết, học tiếng Pháp bằng sách và từ điển.</p>","n":"Một chi tiết ít người biết, theo lời con trai chị: Xuân Quỳnh chỉ học đến lớp 4, nhưng bền bỉ tự học, kể cả tiếng Pháp. Vì thế chị rất coi trọng việc học của các con.","anh":["05-a.jpg","05-b.jpg"]},
{"ch":2,"t":"Từ diễn viên múa đến nhà thơ","n":"Con đường của chị không bắt đầu từ văn chương. Năm 1955 chị vào đoàn văn công và học múa. Năm 1959 chị đi dự đại hội ở Vienna. Đến năm 1968, chị đã có tập thơ Hoa dọc chiến hào.","tour":"tl"},
{"ch":3,"t":"Hai cuộc hôn nhân","h":"<div class=\"map\"><b>Lưu Tuấn<small>nghệ sĩ violin, chồng trước</small></b><i>đã chia tay</i><b>Xuân Quỳnh</b><i>kết hôn 1973</i><b>Lưu Quang Vũ</b><i>trước đó</i><b>Tố Uyên<small>vợ trước của Vũ</small></b></div><p>Xuân Quỳnh và Lưu Tuấn có con trai Lưu Tuấn Anh. Lưu Quang Vũ và Tố Uyên có con trai Lưu Minh Vũ.</p>","n":"Cả hai đều từng đổ vỡ trước khi đến với nhau. Xin đừng nhầm: chồng trước của Xuân Quỳnh là nghệ sĩ violin Lưu Tuấn, còn Tố Uyên là vợ trước của Lưu Quang Vũ. Năm 1973, Xuân Quỳnh và Lưu Quang Vũ thành vợ chồng.","anh":["07-a.jpg","xuan-quynh-portrait.jpg","luu-quang-vu.jpg","to-uyen.jpg"],"map":true},
{"ch":3,"t":"Tố Uyên","h":"<p>Tố Uyên là người vợ đầu của Lưu Quang Vũ và là mẹ của Lưu Minh Vũ.</p><p>Sau này, Minh Vũ sống cùng cha, Xuân Quỳnh và em Quỳnh Thơ.</p>","n":"Chúng ta nhắc đến bà Tố Uyên để câu chuyện gia đình được đầy đủ và công bằng, không phải để phán xét ai. Con trai của bà, Lưu Minh Vũ, lớn lên trong mái nhà có cả Xuân Quỳnh.","anh":["to-uyen.jpg","08-b.jpg"]},
{"ch":3,"t":"Xuân Quỳnh và Lưu Quang Vũ","h":"<p>Lưu Quang Vũ là nhà thơ, nhà viết kịch nổi bật của những năm 1980.</p><p>Hai người cùng viết, cùng nuôi các con, trong đó có Lưu Quỳnh Thơ, sinh năm 1975.</p>","n":"Đây là cuộc gặp của hai người cầm bút. Họ chia sẻ với nhau cả chuyện cơm áo lẫn chuyện sáng tác. Trong tổ ấm ấy có thêm cậu con trai Lưu Quỳnh Thơ.","anh":["xuan-quynh-luu-quang-vu.jpg","luu-quang-vu.jpg","09-c.jpg"]},
{"ch":4,"t":"Căn phòng 6 m²","h":"<p class=\"tag\">Gia đình từng ở căn phòng chỉ khoảng 6 m² trên phố Huế, Hà Nội.</p>","n":"Hãy hình dung một không gian chỉ bằng vài viên gạch hoa mỗi chiều. Ăn, ngủ, chăm con và viết đều ở đó. Sự ấm áp trong thơ Xuân Quỳnh được giữ gìn giữa rất nhiều thiếu thốn.","anh":["10-a.jpg","10-b.jpg","10-c.jpg"]},
{"ch":4,"t":"Một góc để viết","h":"<p class=\"tag\">Ăn, ngủ, chăm con và viết trong cùng một chỗ.</p>","n":"Hãy nhìn gần hơn vào chiếc bàn nhỏ. Sự ấm áp trong thơ Xuân Quỳnh được giữ gìn giữa rất nhiều thiếu thốn.","anh":["11-a.jpg","11-b.jpg","11-c.jpg"]},
{"ch":5,"t":"Ngày 29 tháng 8 năm 1988","look":"dark far","h":"<p>Xuân Quỳnh, Lưu Quang Vũ và con trai Lưu Quỳnh Thơ qua đời trong một tai nạn giao thông tại Hải Dương.</p><p>Chị khi ấy chưa tròn 46 tuổi.</p>","n":"Ngày 29 tháng 8 năm 1988, một tai nạn ở Hải Dương đã cướp đi cả ba người. (Dừng vài giây trước khi chuyển trang.)"},
{"ch":6,"t":"Những tập thơ chính","h":"<table><tr><th>Tập thơ</th><th>Năm in</th></tr><tr><td>Tơ tằm – Chồi biếc (in chung)</td><td>1963</td></tr><tr><td>Hoa dọc chiến hào</td><td>1968</td></tr><tr><td>Gió Lào, cát trắng</td><td>1974</td></tr><tr><td>Lời ru trên mặt đất</td><td>1978</td></tr><tr><td>Sân ga chiều em đi; Tự hát</td><td>1984</td></tr><tr><td>Hoa cỏ may</td><td>1989</td></tr></table>","n":"Trong khoảng hai mươi lăm năm, Xuân Quỳnh để lại nhiều tập thơ, cùng các tác phẩm cho thiếu nhi. Đề tài quen thuộc là tình yêu, gia đình, con trẻ và đất nước trong chiến tranh.","anh":["13-a.jpg","13-b.jpg"]},
{"ch":6,"t":"Phòng trưng bày thơ","n":"Mời các bạn bước vào một phòng trưng bày nhỏ. Mỗi khung là một chặng thơ của Xuân Quỳnh.","tour":"museum"},
{"ch":7,"t":"Sự ghi nhận","h":"<p>Năm 2001: Giải thưởng Nhà nước về Văn học Nghệ thuật.</p><p>Năm 2017: Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật.</p><p>Nhiều bài thơ của chị được đưa vào sách giáo khoa hoặc phổ nhạc, như <span data-fly>Thuyền và biển</span>, <i>Sóng</i>, <i>Tiếng gà trưa</i>.</p>","n":"Hai giải thưởng đều được trao sau khi chị mất. Nhưng sự ghi nhận bền nhất có lẽ là việc nhiều thế hệ học sinh vẫn đọc và hát thơ Xuân Quỳnh.","anh":["giai-thuong.jpg","15-b.jpg","15-c.jpg"]},
{"ch":8,"t":"Thuyền và biển","look":"violet near","h":"<p>Bài thơ in trong tập <i>Hoa dọc chiến hào</i> (1968), viết theo thể năm chữ.</p><p>Nhà thơ mở lời như đang kể một câu chuyện. Qua chuyện con thuyền và biển cả, người đọc nhận ra chuyện tình yêu.</p>","n":"Chúng ta đến với phần trọng tâm. Thể thơ năm chữ tạo nhịp ngắn, đều, giống nhịp sóng và cũng giống lời thủ thỉ. Cách mở đầu như kể chuyện khiến một cảm xúc riêng trở nên gần gũi.","anh":["sgk-thuyen-va-bien.jpg","16-b.jpg","16-c.jpg"]},
{"ch":8,"t":"Hai hình tượng","look":"violet near","h":"<p><b>Thuyền</b> là người ra đi, khao khát khám phá, gợi hình ảnh người con trai.</p><p><b>Biển</b> rộng lớn, nhiều trạng thái, gợi tâm hồn người con gái.</p><p>Ẩn dụ và nhân hoá làm cho thuyền và biển biết hiểu, biết nhớ như con người.</p>","n":"Thuyền và biển là cặp hình ảnh không thể tách rời. Thuyền có ý nghĩa khi ra khơi, biển có ý nghĩa khi có thuyền. Đó là cách nói kín đáo về hai người yêu nhau.","anh":["17-a.jpg","17-b.jpg"]},
{"ch":8,"t":"Hiểu nhau, giận hờn, bão tố","look":"violet storm","h":"<p>Tình yêu trong bài đi từ sự thấu hiểu đến những lúc biển thao thức, giận dữ.</p><p>Biển không phải lúc nào cũng êm. Người đang yêu cũng vậy: càng gắn bó càng dễ bất an.</p>","n":"Xuân Quỳnh không vẽ một tình yêu chỉ có ngọt ngào. Có lúc dịu dàng, có lúc ào ạt. Những biến động ấy không phủ nhận tình yêu mà cho thấy nó đang sống thật.","anh":["18-a.jpg","18-b.jpg"]},
{"ch":8,"t":"Nỗi sợ xa cách","look":"violet far","h":"<p>Cuối bài, thiếu nhau được hình dung là nỗi đau của cả hai phía.</p><p>Lối giả định ở khổ kết đưa câu chuyện từ thuyền và biển về thẳng cái <b>tôi</b> đang yêu: mất người mình yêu cũng như biển mất thuyền.</p>","n":"Đến cuối, lớp vỏ câu chuyện gần như được gỡ ra. Người kể không còn nói chuyện của ai khác mà nói về chính mình. Đây là chỗ cảm xúc trực tiếp và mạnh nhất.","anh":["19-a.jpg","19-b.jpg"]},
{"ch":8,"t":"Nghệ thuật kể và hát","look":"violet","h":"<ul><li>Thể năm chữ, nhịp ngắn và đều như sóng.</li><li>Ẩn dụ và nhân hoá: thuyền, biển mang tâm tư con người.</li><li>Câu hỏi tu từ và cấu trúc lặp làm nỗi lo âu rõ hơn.</li><li>Tự sự đi cùng trữ tình: kể chuyện để nói lòng mình.</li></ul>","n":"Tóm lại về nghệ thuật có bốn điểm. Điều đáng quý là chúng không phô trương: người đọc trước hết nghe một câu chuyện, rồi mới nhận ra đó là tiếng lòng.","anh":["ban-thao.jpg","20-b.jpg"]},
{"ch":8,"t":"Biển của Xuân Diệu và Xuân Quỳnh","h":"<table><tr><th></th><th>Xuân Diệu, <i>Biển</i></th><th>Xuân Quỳnh, <i>Thuyền và biển</i></th></tr><tr><td>Người yêu</td><td>Anh ví mình với sóng, em với bờ cát</td><td>Con trai là thuyền, con gái là biển</td></tr><tr><td>Giọng điệu</td><td>Nồng nàn, dồn dập, chủ động bày tỏ</td><td>Thủ thỉ, tự sự, nhiều trăn trở</td></tr><tr><td>Mối bận tâm</td><td>Được yêu trọn vẹn, không thôi</td><td>Thấu hiểu và nỗi lo xa cách</td></tr></table>","n":"Xuân Diệu cũng mượn biển để nói tình yêu. Cái tôi của ông sôi nổi, muốn gắn bó đến tận cùng. Xuân Quỳnh lại đi từ lời kể nhỏ nhẹ đến nỗi lo mất nhau. Đây là hai cá tính thơ khác nhau, không phải ai yêu nhiều hơn ai.","anh":["21-a.jpg","xuan-quynh-portrait.jpg"]},
{"ch":9,"t":"Những khoảnh khắc","tour":"album","n":"Trước khi chia tay, mời các bạn nhìn lại một vài hình ảnh."},
{"ch":9,"t":"Biển vẫn còn đó","look":"dark end near","h":"<p>Một cuộc đời có thể khép lại.<br>Nhưng những rung động thì còn ở lại.</p><p>Xuân Quỳnh, 1942–1988</p><p>Xin cảm ơn thầy cô và các bạn.</p>","n":"Xuân Quỳnh sống chưa đầy 46 năm, nhiều vất vả, nhưng để lại những câu thơ rất thật về yêu và được yêu. Mong rằng sau hôm nay, khi nhìn ra biển, các bạn sẽ nhớ đến con thuyền của chị. Xin cảm ơn."}
];
const CH=["Who?","Người ấy là ai?","Cuộc đời","Căn phòng nhỏ","=((((","Bảo tàng thơ (chu chu)","Di sản","Thuyền và biển","Wood bye"];
const WK=[["Chồi biếc","choi-biec",""],["Hoa dọc chiến hào","hoa-doc-chien-hao","1968"],["Gió Lào, cát trắng","gio-lao-cat-trang","1974"],["Sân ga chiều em đi","san-ga-chieu-em-di","1984"],["Tự hát","tu-hat","1984"],["Lời ru trên mặt đất","loi-ru-tren-mat-dat",""],["Hoa cỏ may","hoa-co-may","1989"],["Trong đáy mắt trời xanh là vĩnh viễn","trong-day-mat-troi-xanh","2022"],["Bản thảo","ban-thao",""],["Thuyền và biển trong sách giáo khoa","sgk-thuyen-va-bien",""],["Giấy chứng nhận giải thưởng","giai-thuong",""],["Google Doodle 2019","doodle-2019","2019"]];
const TL=[["1942","Sinh ra ở Hà Đông"],["1955","Vào Đoàn Văn công, học múa"],["1959","Dự đại hội ở Vienna"],["1968","Hoa dọc chiến hào"],["1973","Kết hôn với Lưu Quang Vũ"]];

const $=id=>document.getElementById(id),G=window.gsap;
let i=-1,w=0,W=1600,H=900,timers=[],auto,R,calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const img=n=>`<img data-n="${n.replace(/\.\w+$/,"")}" data-x="0" src="${n}" alt="" onerror="nx(this)">`;
function nx(e){const x=["jpg","jpeg","png","webp","JPG","PNG"],k=+e.dataset.x;
  if(k<x.length){e.dataset.x=k+1;e.src=e.dataset.n+"."+x[k];return;}
  const f=e.closest("figure");if(f)f.classList.add("miss");e.remove();}
const stage=$("stage"),slide=$("slide");
stage.insertAdjacentHTML("afterbegin",'<div id="bg"></div><div id="leak"></div><div id="ghost"></div><canvas id="cv"></canvas><div id="flare"></div>');
const P={amp:14,storm:0,boat:1,bx:1360},cx=$("cv").getContext("2d");let burst=-9;
const dust=Array.from({length:110},()=>[Math.random()*1600,Math.random()*1900,Math.random()*2.4+.5]);
function sea(ms){
  const t=ms/1000,dk=stage.classList.contains("dark"),col=getComputedStyle(stage).getPropertyValue("--water");
  cx.clearRect(0,0,W,H);
  cx.fillStyle="#e2bd74";
  dust.forEach(([x,y,r],k)=>{cx.globalAlpha=(dk?.7:.35)*Math.abs(Math.sin(t*.8+k));cx.beginPath();cx.arc(x*W/1600+Math.sin(t*.3+k)*30,(y-t*9%H+H)%H,r,0,7);cx.fill();});
  const wy=(x,l)=>H-160+l*36+Math.sin(x*.006*(1+l*.2)+t*(1+l*.3)*(1+P.storm*2))*P.amp*(1+l*.2)+Math.sin(x*.017+t*2)*P.storm*18;
  cx.fillStyle=col;
  for(let l=0;l<4;l++){cx.globalAlpha=.25+l*.17;cx.beginPath();cx.moveTo(0,H);for(let x=0;x<=W+20;x+=20)cx.lineTo(x,wy(x,l));cx.lineTo(W,H);cx.fill();
    if(l===1&&P.boat>.05){cx.save();cx.globalAlpha=1;cx.translate(P.bx*W/1600,wy(P.bx*W/1600,1));cx.rotate(Math.sin(t*1.3)*(.05+P.storm*.18));cx.scale(P.boat,P.boat);
      cx.fillStyle=dk?"#f3efe6":"#4d3f5e";cx.beginPath();cx.moveTo(4,-130);cx.lineTo(62,-18);cx.lineTo(4,-18);cx.moveTo(-4,-108);cx.lineTo(-54,-18);cx.lineTo(-4,-18);cx.moveTo(-72,-10);cx.lineTo(74,-10);cx.lineTo(48,18);cx.lineTo(-48,18);cx.fill();cx.restore();cx.fillStyle=col;}}
  const b=t-burst;
  if(b>0&&b<5){cx.fillStyle="#ffd57a";for(let k=0;k<320;k++){const a=k*2.4,v=200+(k*37)%600,e=1-Math.pow(1-Math.min(1,b/1.1),3),f=Math.max(0,Math.min(1,(b-1.1)/2));
    const x=W/2+Math.cos(a)*v*e,y=H*.42+Math.sin(a)*v*.6*e,tx=k*5;cx.globalAlpha=Math.min(1,(5-b)/1.5);cx.beginPath();cx.arc(x+(tx-x)*f,y+(wy(tx,1)-y)*f,2.5,0,7);cx.fill();}}
  cx.globalAlpha=1;
  requestAnimationFrame(sea);
}

function collage(list,p){
  return list.length?`<div class="shots n${Math.min(list.length,6)}">${list.slice(0,6).map(f=>`<figure data-n="Ảnh ${f}">${img(f)}</figure>`).join("")}</div>`:"";
}
function render(){
  const s=S[i],n=String(i+1).padStart(2,"0"),old=slide.querySelector("[data-fly]");
  const from=old&&{t:old.textContent,r:old.getBoundingClientRect(),f:parseFloat(getComputedStyle(old).fontSize)};
  timers.forEach(clearTimeout);timers=[];stage.querySelectorAll(".fly").forEach(e=>e.remove());
  stage.className=(s.look||"")+(H>W?" port":"")+(calm?" calm":"");
  if(G){G.killTweensOf(slide);G.set(slide,{clearProps:"transform"});}
  let h=s.h||"",shots=collage(s.anh||[]);
  if(s.q)h='<div class="win"><header><u></u><u></u><u></u> Trợ lý văn học</header><p class="me"></p><div class="dots"><u></u><u></u><u></u></div><p class="bot"></p><footer>Nhập câu hỏi… <span>↑</span></footer></div>';
  if(s.tour==="tl")h=`<div class="tl"><b id="yr">1942</b><div id="trk">${TL.map(([y,t])=>`<div><b>${y}</b><p>${t}</p></div>`).join("")}</div></div>`;
  if(s.tour==="museum")h=`<div class="museum"><div id="hall">${WK.map(([t,f,y])=>`<figure class="gf"><div><b>${t}</b>${img(f+".jpg")}</div><figcaption>${t} ${y}</figcaption></figure>`).join("")}</div></div>`;
  if(s.tour==="album"){
    const all=[...new Set([...S.flatMap(x=>x.anh||[]),...WK.map(x=>x[1]+".jpg")])];
    h=[0,1].map(r=>`<div class="strip"><div>${[...all,...all].filter((_,k)=>k%2===r||all.length%2).map(f=>`<figure>${img(f)}</figure>`).join("")}</div></div>`).join("");
  }
  slide.innerHTML=`<div class="text">${s.t?`<h1>${s.t}</h1>`:""}${h}</div>${s.map?"":shots}`;
  slide.style.flexDirection=H>W?"column":i%2?"row-reverse":"row";
  if(s.map)slide.querySelectorAll(".map b").forEach((b,k)=>b.insertAdjacentHTML("afterbegin",`<figure data-n="${s.anh[k]}">${img(s.anh[k])}</figure>`));
  slide.querySelectorAll(".strip figure").forEach(f=>f.querySelector("img").addEventListener("error",()=>setTimeout(()=>{if(!f.querySelector("img"))f.remove();})));
  /* thu nhỏ vừa đủ nếu chữ và ảnh cao hơn khung */
  const parts=[...slide.children],need=H>W?parts.reduce((a,e)=>a+e.offsetHeight,0)+(parts.length-1)*30:Math.max(...parts.map(e=>e.offsetHeight));
  if(need>slide.clientHeight)parts.forEach(e=>e.style.zoom=slide.clientHeight/need);
  $("bg").innerHTML=i>1?img("bg-"+n+".jpg"):"";
  $("ghost").textContent=(CH[s.ch-1]+"   ").repeat(4);
  const newCh=$("chap").dataset.c!=s.ch;$("chap").dataset.c=s.ch;
  $("chap").textContent=`CHƯƠNG ${String(s.ch).padStart(2,"0")} / 09 · ${CH[s.ch-1]}`;
  $("num").textContent=`${i+1} / ${S.length}`;$("bar").style.width=(i+1)/S.length*100+"%";
  const L=s.look||"";
  Object.entries({amp:/storm/.test(L)?36:14,storm:/storm/.test(L)?1:0,boat:i<2?0:/far/.test(L)?.45:/near/.test(L)?1.2:.8,bx:/near/.test(L)?800:/storm/.test(L)?900:1420}).forEach(([k,v])=>{if(G&&!calm)G.to(P,{[k]:v,duration:2,overwrite:"auto"});else P[k]=v;});
  w=0;if(s.tour==="tl"||s.tour==="museum")cam(0);
  if(s.q)chat(s.q,s.a);
  if(calm||!G)return;
  const t=slide.querySelector("h1"),fly=from&&t&&t.textContent===from.t;
  if(fly){
    const st=stage.getBoundingClientRect(),z=st.width/W,to=t.getBoundingClientRect(),cs=getComputedStyle(t),c=document.createElement("div");
    c.className="fly";c.textContent=from.t;c.style.font=cs.font;stage.appendChild(c);t.style.opacity=0;
    const cw=c.offsetWidth,big=Math.min(2.3,W*.92/cw);
    G.timeline({onComplete:()=>{t.style.opacity=1;c.remove();}})
     .fromTo(c,{x:(from.r.left-st.left)/z,y:(from.r.top-st.top)/z,scale:from.f/parseFloat(cs.fontSize)},{x:(W-cw*big)/2,y:H*.33,scale:big,duration:1.2,ease:"expo.inOut"})
     .to(c,{x:(to.left-st.left)/z,y:(to.top-st.top)/z,scale:to.width&&parseFloat(t.parentNode.style.zoom)||1,duration:1,ease:"expo.inOut"},"+=.4");
    timers.push(setTimeout(()=>t.style.opacity=1,2900));
  }else if(t)kinetic(t);
  G.from(slide.querySelectorAll(".text>:not(h1),.map b,.map i"),{opacity:0,y:30,filter:"blur(8px)",duration:1,stagger:.22,delay:fly?2.4:.3,clearProps:"filter"});
  slide.querySelectorAll(".shots figure").forEach((f,k)=>{G.from(f,{opacity:0,x:(i%2?-1:1)*350,rotation:k%2?-25:25,scale:.7,duration:1.5,delay:.3+k*.3,ease:"expo.out"});
    const m=f.querySelector("img");if(m)G.fromTo(m,{clipPath:"inset(0 100% 0 0)",scale:1.3},{clipPath:"inset(0 0% 0 0)",scale:1,duration:2.2,delay:.5+k*.3,ease:"expo.inOut"});});
  if(newCh)G.fromTo("#flare",{scaleX:0,opacity:1},{scaleX:1,opacity:0,duration:1.5,ease:"power2.out"});
  if(i===2){burst=performance.now()/1000;stage.classList.add("glitch");}
}
function kinetic(h){
  h.innerHTML=h.textContent.split(" ").map(x=>`<span class="w">${[...x].map(c=>`<i>${c}</i>`).join("")}</span>`).join(" ");
  G.from(h.querySelectorAll("i"),{yPercent:110,opacity:0,rotate:8,filter:"blur(10px)",duration:1.2,stagger:.035,ease:"expo.out",clearProps:"filter"});
  h.classList.add("ca");
}
function cam(n){
  w=n;const d=calm||!G?0:2.2;
  const trk=$("trk");
  if(trk){const y=$("yr"),o={v:+y.textContent};
    G?G.to(trk,{x:-n*460,duration:d*.7,ease:"power3.inOut"}):trk.style.transform=`translateX(${-n*460}px)`;
    if(G)G.to(o,{v:+TL[n][0],duration:d*.7,onUpdate:()=>y.textContent=Math.round(o.v)});else y.textContent=TL[n][0];
    [...trk.children].forEach((c,k)=>c.className=k===n?"on":"");}
  if($("hall")&&G){const X=W*.27,Z=540,side=k=>k%2?1:-1;
    G.to("#hall",{x:-side(n)*X,z:n*Z-60,duration:d,ease:"power3.inOut",overwrite:"auto"});
    document.querySelectorAll(".gf").forEach((f,k)=>G.to(f,{xPercent:-50,yPercent:-50,x:side(k)*X,z:-k*Z,rotationY:k===n?0:-side(k)*40,scale:k===n?1.2:1,opacity:k===n?1:Math.abs(k-n)>3||k<n?0:.35,duration:d,ease:"power3.inOut",overwrite:"auto"}));}
}

function chat(q,a){
  const me=slide.querySelector(".me"),bot=slide.querySelector(".bot"),dots=slide.querySelector(".dots");
  if(calm){me.textContent=q;bot.textContent=a;return;}
  let t=700;const type=(el,x,sp)=>{for(let k=1;k<=x.length;k++)timers.push(setTimeout(()=>el.textContent=x.slice(0,k),t+=sp));};
  type(me,q,55);timers.push(setTimeout(()=>dots.classList.add("go"),t+=300),setTimeout(()=>dots.classList.remove("go"),t+=1300));type(bot,a,45);
  timers.push(setTimeout(()=>show(i+1),t+2500));
}
function show(k){k=Math.max(0,Math.min(S.length-1,k));if(k===i)return;clearTimeout(auto);i=k;render();}
const count=()=>S[i].tour==="tl"?TL.length:S[i].tour==="museum"?WK.length:1;
function step(n,go){clearTimeout(auto);cam(n);if(go&&n<count()-1)auto=setTimeout(()=>step(n+1,true),3200);}
const next=()=>w<count()-1?step(w+1,true):show(i+1),prev=()=>w>0?step(w-1):show(i-1);
function fit(){
  const port=innerHeight>innerWidth;W=port?900:1600;H=port?Math.round(Math.min(1950,Math.max(1300,900*innerHeight/innerWidth))):900;
  stage.style.width=W+"px";stage.style.height=H+"px";$("cv").width=W;$("cv").height=H;
  stage.style.transform=`translate(-50%,-50%) scale(${Math.min(innerWidth/W,innerHeight/H)})`;
}
const zoomBox=$("zoom");
slide.addEventListener("click",e=>{const m=e.target.closest(".shots img,.map img,.strip img,.gf img");if(m){zoomBox.firstElementChild.src=m.src;zoomBox.hidden=false;}});
zoomBox.onclick=()=>zoomBox.hidden=true;
addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key,f=[" ","ArrowRight","ArrowDown","PageDown"].includes(k)?next:["ArrowLeft","ArrowUp","PageUp"].includes(k)?prev:k==="Home"?()=>show(0):k==="End"?()=>show(S.length-1):null;
  if(k==="Escape")zoomBox.hidden=true;
  if(f){e.preventDefault();if(!e.repeat){zoomBox.hidden=true;f();}}
});
let tx,ty,wheelAt=0;
addEventListener("touchstart",e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;},{passive:true});
addEventListener("touchend",e=>{if(!zoomBox.hidden||e.target.closest("button"))return;
  const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty,d=Math.abs(dx)>Math.abs(dy)?dx:dy;
  if(Math.abs(d)>45)d<0?next():prev();},{passive:true});
addEventListener("wheel",e=>{if(Math.abs(e.deltaY)<25||Date.now()-wheelAt<900)return;wheelAt=Date.now();e.deltaY>0?next():prev();},{passive:true});
$("next").onclick=e=>{e.currentTarget.blur();next();};$("prev").onclick=e=>{e.currentTarget.blur();prev();};
addEventListener("resize",()=>{fit();const k=i;i=-1;show(k);});
fit();show(0);requestAnimationFrame(sea);

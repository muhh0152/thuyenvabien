// Mỗi phần tử là một trang. c: phần, t: tiêu đề, h: nội dung, n: lời dẫn,
// img: ảnh đặt cạnh index.html, look: "dark|violet|cover|end|storm|far|near"
const S=[
{c:"Mở đầu",look:"dark",t:"",h:'<div class="chat"><p>Hãy cho tôi biết về một người phụ nữ đã biến những rung động của trái tim thành thơ ca.</p><p>Đó là Xuân Quỳnh, người viết về tình yêu và mái ấm bằng tiếng nói chân thành, nữ tính.</p></div>',
n:"Kính chào thầy cô và các bạn. Trước khi bắt đầu, mình thử hỏi một câu: ai là người phụ nữ đã biến những rung động của trái tim thành thơ? Câu trả lời dẫn chúng ta đến với Xuân Quỳnh."},
{c:"Mở đầu",look:"dark cover near",t:"Thuyền và biển",h:"<p>Xuân Quỳnh (1942–1988)<br>Một hành trình qua cuộc đời và thơ ca</p>",
n:"Bài trình bày hôm nay đi qua ba chặng: con người và cuộc đời Xuân Quỳnh, sự nghiệp của chị, và cuối cùng là bài thơ Thuyền và biển."},
{c:"Cuộc đời",t:"Tuổi thơ ở La Khê",img:"xuan-quynh-portrait.jpg",cap:"Nhà thơ Xuân Quỳnh",h:"<p>Xuân Quỳnh tên đầy đủ là Nguyễn Thị Xuân Quỳnh, sinh ngày 6/10/1942 tại La Khê, Hà Đông.</p><p>Mẹ mất sớm, cha thường đi làm xa, chị lớn lên chủ yếu trong sự chăm sóc của bà nội.</p>",
n:"Xuân Quỳnh sinh năm 1942 ở làng La Khê, Hà Đông. Chị mồ côi mẹ từ nhỏ và sống với bà. Sự thiếu vắng ấy giúp ta hiểu vì sao thơ chị luôn tha thiết với tình thân và một mái nhà."},
{c:"Cuộc đời",t:"Từ diễn viên múa đến nhà thơ",h:"<table><tr><td>1955</td><td>Vào Đoàn Văn công nhân dân Trung ương, được đào tạo làm diễn viên múa.</td></tr><tr><td>1962–1964</td><td>Học lớp bồi dưỡng những người viết văn trẻ của Hội Nhà văn.</td></tr><tr><td>Sau đó</td><td>Làm báo Văn nghệ, báo Phụ nữ Việt Nam.</td></tr><tr><td>Từ 1978</td><td>Biên tập viên Nhà xuất bản Tác phẩm mới.</td></tr></table>",
n:"Con đường của chị không bắt đầu từ văn chương. Mười ba tuổi, chị vào đoàn văn công và trở thành diễn viên múa. Đầu những năm 1960, chị học lớp viết văn trẻ, rồi chuyển hẳn sang làm báo, biên tập và sáng tác."},
{c:"Gia đình",t:"Hai cuộc hôn nhân",h:"<p>Cuộc hôn nhân đầu của Xuân Quỳnh là với một nhạc công cùng đoàn văn công. Hai người có con trai Lưu Tuấn Anh rồi chia tay.</p><p>Lưu Quang Vũ trước đó kết hôn với diễn viên Tố Uyên và có con trai Lưu Minh Vũ. Cuộc hôn nhân này cũng kết thúc.</p><p>Năm 1973, Xuân Quỳnh và Lưu Quang Vũ thành vợ chồng.</p>",
n:"Cả Xuân Quỳnh và Lưu Quang Vũ đều từng đổ vỡ trước khi đến với nhau. Cần phân biệt rõ: chồng trước của Xuân Quỳnh là một nhạc công, còn Tố Uyên là vợ trước của Lưu Quang Vũ. Họ kết hôn năm 1973."},
{c:"Gia đình",t:"Tố Uyên",img:"to-uyen.jpg",cap:"Diễn viên Tố Uyên",h:"<p>Tố Uyên được nhiều khán giả biết đến từ vai bé Nga trong phim <i>Con chim vành khuyên</i>.</p><p>Bà là người vợ đầu của Lưu Quang Vũ và là mẹ của Lưu Minh Vũ.</p>",
n:"Tố Uyên là một diễn viên điện ảnh, được nhớ đến với phim Con chim vành khuyên. Chúng ta nhắc đến bà để câu chuyện gia đình được đầy đủ và công bằng, không phải để phán xét ai."},
{c:"Gia đình",t:"Xuân Quỳnh và Lưu Quang Vũ",img:"xuan-quynh-luu-quang-vu.jpg",cap:"Xuân Quỳnh và Lưu Quang Vũ",h:"<p>Lưu Quang Vũ là nhà thơ, nhà viết kịch nổi bật của những năm 1980.</p><p>Hai người cùng viết, cùng nuôi các con, trong đó có Lưu Quỳnh Thơ, sinh năm 1975.</p>",
n:"Đây là cuộc gặp của hai người cầm bút. Họ chia sẻ với nhau cả chuyện cơm áo lẫn chuyện sáng tác. Trong tổ ấm ấy có thêm cậu con trai Lưu Quỳnh Thơ."},
{c:"Gia đình",t:"Căn phòng khoảng 6 m²",h:"<p>Trong những năm khó khăn, gia đình từng sống trong một căn phòng rất chật, thường được nhắc là khoảng 6 m².</p><p>Đó vừa là chỗ ngủ, chỗ sinh hoạt, vừa là nơi hai người viết.</p>",
n:"Hãy hình dung một không gian chỉ bằng vài viên gạch hoa mỗi chiều. Ăn, ngủ, chăm con và viết đều ở đó. Sự ấm áp trong thơ Xuân Quỳnh được giữ gìn giữa rất nhiều thiếu thốn."},
{c:"Ra đi",look:"dark far",t:"Ngày 29 tháng 8 năm 1988",h:"<p>Xuân Quỳnh, Lưu Quang Vũ và con trai Lưu Quỳnh Thơ qua đời trong một tai nạn giao thông tại Hải Dương.</p><p>Chị khi ấy chưa tròn 46 tuổi.</p>",
n:"Ngày 29 tháng 8 năm 1988, một tai nạn ở Hải Dương đã cướp đi cả ba người. (Dừng vài giây trước khi chuyển trang.)"},
{c:"Sự nghiệp",t:"Những tập thơ chính",h:"<table><tr><th>Tập thơ</th><th>Năm in</th></tr><tr><td>Tơ tằm – Chồi biếc (in chung)</td><td>1963</td></tr><tr><td>Hoa dọc chiến hào</td><td>1968</td></tr><tr><td>Gió Lào, cát trắng</td><td>1974</td></tr><tr><td>Lời ru trên mặt đất</td><td>1978</td></tr><tr><td>Sân ga chiều em đi; Tự hát</td><td>1984</td></tr><tr><td>Hoa cỏ may</td><td>1989</td></tr></table>",
n:"Trong khoảng hai mươi lăm năm, Xuân Quỳnh để lại nhiều tập thơ, cùng các tác phẩm cho thiếu nhi. Đề tài quen thuộc là tình yêu, gia đình, con trẻ và đất nước trong chiến tranh."},
{c:"Sự nghiệp",t:"Sự ghi nhận",h:"<p>Năm 2001: Giải thưởng Nhà nước về Văn học Nghệ thuật.</p><p>Năm 2017: Giải thưởng Hồ Chí Minh về Văn học Nghệ thuật.</p><p>Nhiều bài thơ của chị được đưa vào sách giáo khoa hoặc phổ nhạc, như <i>Thuyền và biển</i>, <i>Sóng</i>, <i>Tiếng gà trưa</i>.</p>",
n:"Hai giải thưởng đều được trao sau khi chị mất. Nhưng sự ghi nhận bền nhất có lẽ là việc nhiều thế hệ học sinh vẫn đọc và hát thơ Xuân Quỳnh."},
{c:"Thuyền và biển",look:"violet near",t:"Một câu chuyện kể bằng thơ",h:"<p>Bài thơ in trong tập <i>Hoa dọc chiến hào</i> (1968), viết theo thể năm chữ.</p><p>Nhà thơ mở lời như đang kể một câu chuyện. Qua chuyện con thuyền và biển cả, người đọc nhận ra chuyện tình yêu.</p>",
n:"Chúng ta đến với phần trọng tâm. Thể thơ năm chữ tạo nhịp ngắn, đều, giống nhịp sóng và cũng giống lời thủ thỉ. Cách mở đầu như kể chuyện khiến một cảm xúc riêng trở nên gần gũi."},
{c:"Thuyền và biển",look:"violet near",t:"Hai hình tượng",h:"<p><b>Thuyền</b> là người ra đi, khao khát khám phá, gợi hình ảnh người con trai.</p><p><b>Biển</b> rộng lớn, nhiều trạng thái, gợi tâm hồn người con gái.</p><p>Ẩn dụ và nhân hoá làm cho thuyền và biển biết hiểu, biết nhớ như con người.</p>",
n:"Thuyền và biển là cặp hình ảnh không thể tách rời. Thuyền có ý nghĩa khi ra khơi, biển có ý nghĩa khi có thuyền. Đó là cách nói kín đáo về hai người yêu nhau."},
{c:"Thuyền và biển",look:"violet storm",t:"Hiểu nhau, giận hờn, bão tố",h:"<p>Tình yêu trong bài đi từ sự thấu hiểu đến những lúc biển thao thức, giận dữ.</p><p>Biển không phải lúc nào cũng êm. Người đang yêu cũng vậy: càng gắn bó càng dễ bất an.</p>",
n:"Xuân Quỳnh không vẽ một tình yêu chỉ có ngọt ngào. Có lúc dịu dàng, có lúc ào ạt. Những biến động ấy không phủ nhận tình yêu mà cho thấy nó đang sống thật."},
{c:"Thuyền và biển",look:"violet far",t:"Nỗi sợ xa cách",h:"<p>Cuối bài, thiếu nhau được hình dung là nỗi đau của cả hai phía.</p><p>Lối giả định ở khổ kết đưa câu chuyện từ thuyền và biển về thẳng cái <b>tôi</b> đang yêu: mất người mình yêu cũng như biển mất thuyền.</p>",
n:"Đến cuối, lớp vỏ câu chuyện gần như được gỡ ra. Người kể không còn nói chuyện của ai khác mà nói về chính mình. Đây là chỗ cảm xúc trực tiếp và mạnh nhất."},
{c:"So sánh",t:"Biển của Xuân Diệu và Xuân Quỳnh",h:"<table><tr><th></th><th>Xuân Diệu, <i>Biển</i></th><th>Xuân Quỳnh, <i>Thuyền và biển</i></th></tr><tr><td>Người yêu</td><td>Anh xin làm sóng, em là bờ cát</td><td>Con trai là thuyền, con gái là biển</td></tr><tr><td>Giọng điệu</td><td>Nồng nàn, dồn dập, chủ động bày tỏ</td><td>Thủ thỉ, tự sự, nhiều trăn trở</td></tr><tr><td>Mối bận tâm</td><td>Được yêu trọn vẹn, không thôi</td><td>Thấu hiểu và nỗi lo xa cách</td></tr></table>",
n:"Xuân Diệu cũng mượn biển để nói tình yêu. Cái tôi của ông sôi nổi, muốn gắn bó đến tận cùng. Xuân Quỳnh lại đi từ lời kể nhỏ nhẹ đến nỗi lo mất nhau. Đây là hai cá tính thơ khác nhau, không phải ai yêu nhiều hơn ai."},
{c:"Kết",look:"dark end near",t:"Biển vẫn còn đó",h:"<p>Một cuộc đời có thể khép lại.<br>Nhưng những rung động thì còn ở lại.</p><p>Xuân Quỳnh, 1942–1988</p><p>Xin cảm ơn thầy cô và các bạn.</p>",
n:"Xuân Quỳnh sống chưa đầy 46 năm, nhiều vất vả, nhưng để lại những câu thơ rất thật về yêu và được yêu. Mong rằng sau hôm nay, khi nhìn ra biển, các bạn sẽ nhớ đến con thuyền của chị. Xin cảm ơn."}
];

const $=id=>document.getElementById(id);
let i=0,win=null;

function show(k){
  i=Math.max(0,Math.min(S.length-1,k));
  const s=S[i],el=$("slide");
  $("stage").className=s.look||"";
  el.innerHTML=`<div class="text">${s.t?`<h1>${s.t}</h1>`:""}${s.h}</div>`+
    (s.img?`<figure><img src="${s.img}" alt="${s.cap}"><figcaption>${s.cap}</figcaption></figure>`:"");
  const im=el.querySelector("img");
  if(im) im.onerror=()=>im.parentNode.remove(); // thiếu ảnh thì dùng bố cục chữ
  el.className="";void el.offsetWidth;el.className="in";
  $("chap").textContent=s.c;
  $("num").textContent=`${i+1} / ${S.length}`;
  notes();
}

function notes(){
  if(!win||win.closed)return;
  const s=S[i],nx=S[i+1];
  win.document.body.innerHTML=`<p>${i+1}/${S.length}, ${s.c}</p><h2>${s.t||"Mở đầu"}</h2><p style="font-size:24px">${s.n}</p><p><b>Kế tiếp:</b> ${nx?nx.t:"Hết bài"}</p>`;
}

function openNotes(){
  win=window.open("","notes","width=600,height=650");
  if(!win){alert("Trình duyệt đang chặn cửa sổ bật lên. Hãy cho phép rồi bấm lại.");return;}
  win.document.title="Lời dẫn";
  win.document.head.innerHTML='<meta charset="utf-8"><style>body{font:18px/1.6 Arial;padding:24px}p,h2{margin:0 0 16px}</style>';
  win.document.onkeydown=key;
  notes();
}

const full=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();

function key(e){
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key.toLowerCase();
  const act={" ":()=>show(i+1),arrowright:()=>show(i+1),pagedown:()=>show(i+1),arrowleft:()=>show(i-1),pageup:()=>show(i-1),home:()=>show(0),end:()=>show(S.length-1),n:openNotes,f:full}[k];
  if(act){e.preventDefault();if(!e.repeat)act();}
}

function fit(){
  $("stage").style.transform=`translate(-50%,-50%) scale(${Math.min(innerWidth/1600,innerHeight/900)})`;
}

document.addEventListener("keydown",key);
addEventListener("resize",fit);
for(const [id,fn] of [["prev",()=>show(i-1)],["next",()=>show(i+1)],["notes",openNotes],["full",full]])
  $(id).onclick=e=>{fn();e.currentTarget.blur();};
fit();show(0);

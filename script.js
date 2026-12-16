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


// Sửa theo nguồn đã tra
S[3].h="<table><tr><td>1955</td><td>Vào Đoàn Văn công nhân dân Trung ương, học múa.</td></tr><tr><td>1959</td><td>Dự Đại hội Thanh niên Sinh viên Thế giới ở Vienna.</td></tr><tr><td>1968</td><td>Tập thơ <i>Hoa dọc chiến hào</i> ra đời.</td></tr></table>";
S[3].n="Con đường của chị không bắt đầu từ văn chương. Năm 1955 chị vào đoàn văn công và học múa. Năm 1959 chị đi dự đại hội ở Vienna. Đến năm 1968, chị đã có tập thơ Hoa dọc chiến hào.";
S[4].h='<div class="map"><b>Lưu Tuấn<small>nghệ sĩ violin, chồng trước</small></b><i>đã chia tay</i><b>Xuân Quỳnh</b><i>kết hôn 1973</i><b>Lưu Quang Vũ</b><i>trước đó</i><b>Tố Uyên<small>vợ trước của Vũ</small></b></div><p>Xuân Quỳnh và Lưu Tuấn có con trai Lưu Tuấn Anh. Lưu Quang Vũ và Tố Uyên có con trai Lưu Minh Vũ.</p>';
S[4].n="Cả hai đều từng đổ vỡ trước khi đến với nhau. Xin đừng nhầm: chồng trước của Xuân Quỳnh là nghệ sĩ violin Lưu Tuấn, còn Tố Uyên là vợ trước của Lưu Quang Vũ. Năm 1973, Xuân Quỳnh và Lưu Quang Vũ thành vợ chồng.";
S[5].h="<p>Tố Uyên là người vợ đầu của Lưu Quang Vũ và là mẹ của Lưu Minh Vũ.</p><p>Sau này, Minh Vũ sống cùng cha, Xuân Quỳnh và em Quỳnh Thơ.</p>";
S[5].n="Chúng ta nhắc đến bà Tố Uyên để câu chuyện gia đình được đầy đủ và công bằng, không phải để phán xét ai. Con trai của bà, Lưu Minh Vũ, lớn lên trong mái nhà có cả Xuân Quỳnh.";
S[15].h=S[15].h.replace("Anh xin làm sóng, em là bờ cát","Anh ví mình với sóng, em với bờ cát");
S[7].h='<div class="room"></div><p class="tag">Hình dựng minh hoạ, không phải ảnh tư liệu. Gia đình từng ở căn phòng chỉ khoảng 6 m² trên phố Huế, Hà Nội.</p>';S[7].t="Căn phòng 6 m²";S[7].cam=0;
// Thêm trang (chèn từ cuối lên)
S.splice(15,0,{c:"Thuyền và biển",look:"violet",t:"Nghệ thuật kể và hát",h:"<ul><li>Thể năm chữ, nhịp ngắn và đều như sóng.</li><li>Ẩn dụ và nhân hoá: thuyền, biển mang tâm tư con người.</li><li>Câu hỏi tu từ và cấu trúc lặp làm nỗi lo âu rõ hơn.</li><li>Tự sự đi cùng trữ tình: kể chuyện để nói lòng mình.</li></ul>",n:"Tóm lại về nghệ thuật có bốn điểm. Điều đáng quý là chúng không phô trương: người đọc trước hết nghe một câu chuyện, rồi mới nhận ra đó là tiếng lòng."});
S.splice(11,0,{c:"Bảo tàng",t:"Phòng trưng bày thơ",h:"",hall:-1,n:"Mời các bạn bước vào một phòng trưng bày nhỏ. Mỗi khung là một chặng thơ của Xuân Quỳnh. Đây là bìa dựng minh hoạ, không phải bìa gốc."},
{c:"Bảo tàng",t:"Đến gần một tác phẩm",h:"",hall:1,n:"Ta dừng trước Hoa dọc chiến hào, in năm 1968. Đây chính là tập thơ có bài Thuyền và biển, điểm đến của chúng ta."});
S.splice(8,0,{c:"Gia đình",t:"Một góc để viết",h:'<div class="room"></div><p class="tag">Hình dựng minh hoạ. Ăn, ngủ, chăm con và viết trong cùng một chỗ.</p>',cam:1,n:"Hãy nhìn gần hơn vào chiếc bàn nhỏ. Sự ấm áp trong thơ Xuân Quỳnh được giữ gìn giữa rất nhiều thiếu thốn."});
S.splice(3,0,{c:"Cuộc đời",t:"Người tự học",h:"<p>Theo hồi ức của con trai Lưu Tuấn Anh, Xuân Quỳnh chỉ học hết lớp 4.</p><p>Chị tự học tiếng Việt qua đọc và viết, học tiếng Pháp bằng sách và từ điển.</p>",n:"Một chi tiết ít người biết, theo lời con trai chị: Xuân Quỳnh chỉ học đến lớp 4, nhưng bền bỉ tự học, kể cả tiếng Pháp. Vì thế chị rất coi trọng việc học của các con."});

const SRC={tu:["Nhân Dân: Những ô cửa ký ức","https://nhandan.vn/nhung-o-cua-ky-uc-post1008044.html"],
con:["Znews: con trai kể về Xuân Quỳnh","https://znews.vn/con-trai-xuan-quynh-ke-ve-me-va-chuyen-voi-duong-vu-post1680286.html"],
vn:["VietnamPlus: ký ức những người con","https://www.vietnamplus.vn/gap-lai-xuan-quynh-luu-quang-vu-trong-ky-uc-xuc-dong-cua-nhung-nguoi-con-post1133334.vnp"],
tinh:["Znews: mối tình XQ và LQV (phòng 6 m²)","https://znews.vn/moi-tinh-xuan-quynh-luu-quang-vu-post1362331.html"],
sgk:["Loigiaihay: tiểu sử, Thuyền và biển","https://loigiaihay.com/thuyen-va-bien-a138773.html"],
my:["Mytour: tiểu sử (nguồn yếu, cần đối chiếu)","https://mytour.vn/vi/blog/bai-viet/nha-van-xuan-quynh.html"],
wk:["Wikiwand: Xuân Quỳnh","https://wikiwand.com/vi/articles/Xu%C3%A2n_Qu%E1%BB%B3nh"],
nd:["Nhân Dân: sống tức là phải viết","https://nhandan.vn/xuan-quynh-song-tuc-la-phai-viet-post256742.html"]};
// [chương, hành động trên màn hình, nguồn]
const M=[[1,"Câu hỏi và câu trả lời được gõ dần (kịch bản dựng sẵn)",""],[1,"Nhiễu hình, hạt vàng rơi xuống thành biển, tiêu đề hiện","" ],[2,"Chân dung và tiểu sử","sgk"],[2,"Chuyện tự học","tu"],[2,"Ba mốc đầu đời","my"],[3,"Sơ đồ quan hệ","con vn"],[3,"Riêng về Tố Uyên","con"],[3,"Ảnh chung","tinh vn"],[4,"Dựng sàn, tường, đồ đạc","tinh"],[4,"Máy quay tiến đến bàn viết","tinh"],[5,"Biển tối, thuyền xa. Dừng im lặng","sgk"],[6,"Bảng các tập thơ","wk nd"],[6,"Hai giải thưởng","wk"],[7,"Các khung tranh tiến ra","wk"],[7,"Một khung bước ra phía trước","wk"],[8,"Thuyền xuất hiện gần","sgk"],[8,"Hai hình tượng","sgk"],[8,"Sóng động mạnh","sgk"],[8,"Thuyền nhỏ, xa","sgk"],[8,"Bốn thủ pháp","sgk"],[8,"Bảng đối chiếu",""],[9,"Trở lại biển đêm, lời cảm ơn",""]];
const CH=["Thức tỉnh","Người phụ nữ sau trang viết","Cuộc đời chị đã sống","Căn phòng nhỏ","Chương cuối","Di sản","Bảo tàng thơ","Thuyền và biển","Biển vĩnh hằng"];
const WORKS=[["Chồi biếc","1963","choi-biec.jpg"],["Hoa dọc chiến hào","1968","hoa-doc-chien-hao.jpg"],["Gió Lào, cát trắng","1974","gio-lao-cat-trang.jpg"],["Hoa cỏ may","1989","hoa-co-may.jpg"]];

const $=id=>document.getElementById(id), aud=location.search.includes("audience"), G=window.gsap;
let i=0,win=null,timers=[],calm=matchMedia("(prefers-reduced-motion: reduce)").matches,snd=false,ac,vol,R;

function room(cam){
  const box=document.querySelector(".room");
  try{
    const T=THREE;
    if(!R){
      const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setSize(1000,430);
      const sc=new T.Scene(),c=new T.PerspectiveCamera(42,1000/430,.1,50);
      const add=(w,h,d,col,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:col}));m.position.set(x,y,z);sc.add(m);return m;};
      const parts=[add(3,.05,2,0x8a6a4a,0,0,0),add(3,2,.05,0xd8cdb8,0,1,-1),add(.05,2,2,0xc9bda6,-1.5,1,0),
        add(.9,.06,.5,0x5a3b25,.7,.7,-.7),add(.06,.7,.4,0x5a3b25,.3,.35,-.7),add(.06,.7,.4,0x5a3b25,1.1,.35,-.7),
        add(1,.3,1.6,0x716080,-.9,.18,0),add(.25,.12,.2,0xc6a15b,.5,.8,-.7),add(.3,.02,.22,0xffffff,.8,.75,-.65),
        add(.7,.6,.02,0x9fb6d4,.7,1.45,-.96),add(.1,.2,.1,0xffd27a,1.05,.85,-.8)];
      sc.add(new T.AmbientLight(0xffffff,.6));const l=new T.PointLight(0xffc977,.8);l.position.set(1,1.3,-.4);sc.add(l);
      R={r,sc,c,parts,p:{x:3.4,y:3,z:3.6}};
    }
    box.appendChild(R.r.domElement);
    const to=cam?{x:.9,y:1.5,z:1.1}:{x:3.4,y:3,z:3.6};
    const draw=()=>{R.c.position.set(R.p.x,R.p.y,R.p.z);R.c.lookAt(cam?.6:0,.7,-.4);R.r.render(R.sc,R.c);};
    if(G&&!calm){
      G.to(R.p,{...to,duration:2.2,ease:"power2.inOut",overwrite:true,onUpdate:draw});
      if(!cam)R.parts.forEach((m,k)=>G.fromTo(m.scale,{y:.001},{y:1,delay:k*.18,duration:.5,onUpdate:draw}));
    }else Object.assign(R.p,to);
    draw();
  }catch(e){box.textContent="Máy không hỗ trợ 3D. Căn phòng khoảng 6 m²: bàn viết, chỗ nằm, sách, cửa sổ.";}
}
function hall(f){
  return `<div class="hall">${WORKS.map(([w,y,img],k)=>`<div class="art${f===k?" on":f>=0?" off":""}"><div><b>${w}</b><small>${y}</small><img src="${img}" alt="Bìa ${w}" onerror="this.remove()"></div><p>Bìa minh hoạ</p></div>`).join("")}</div>`+
    (f>=0?"<p>In năm 1968. Trong tập có bài <i>Thuyền và biển</i>.</p>":"");
}
function sound(){
  if(!ac){
    ac=new AudioContext();const b=ac.createBuffer(1,ac.sampleRate*6,ac.sampleRate),d=b.getChannelData(0);
    for(let k=0;k<d.length;k++)d[k]=(Math.random()*2-1)*(.35+.3*Math.sin(k/ac.sampleRate*Math.PI/3));
    const s=ac.createBufferSource(),f=ac.createBiquadFilter();vol=ac.createGain();
    s.buffer=b;s.loop=true;f.type="lowpass";f.frequency.value=450;vol.gain.value=0;s.connect(f);f.connect(vol);vol.connect(ac.destination);s.start();
  }
  ac.resume();vol.gain.setTargetAtTime(snd?$("vol").value/400:0,ac.currentTime,.3);
}
function type(){
  const p=[...$("slide").querySelectorAll(".chat p")].map(e=>[e,e.textContent]);
  p.forEach(([e])=>e.textContent="");let t=0;
  p.forEach(([e,x])=>{for(let k=1;k<=x.length;k++)timers.push(setTimeout(()=>e.textContent=x.slice(0,k),t+=28));t+=600;});
}
function render(){
  const s=S[i],el=$("slide"),[ch,act]=M[i];
  timers.forEach(clearTimeout);timers=[];
  $("stage").className=(s.look||"")+(calm?" calm":"");
  el.innerHTML=`<div class="text">${s.t?`<h1>${s.t}</h1>`:""}${s.hall===undefined?s.h:hall(s.hall)}</div>`+
    (s.img?`<figure><img src="${s.img}" alt="${s.cap}" onerror="this.parentNode.remove()"><figcaption>${s.cap}</figcaption></figure>`:"");
  $("chap").textContent=`CHƯƠNG ${String(ch).padStart(2,"0")} / 09 · ${CH[ch-1]}`;
  $("num").textContent=`${i+1} / ${S.length}`;$("bar").style.width=(i+1)/S.length*100+"%";
  if(s.cam!==undefined)room(s.cam);
  if(!calm){
    if(i===0)type();
    else if(G)G.from(el.querySelectorAll(".text>*,figure"),{opacity:0,y:14,duration:.7,stagger:.18});
    if(i===1&&G){
      $("stage").classList.add("glitch");
      for(let k=0;k<50;k++){const d=document.createElement("i");d.className="dust";$("stage").appendChild(d);
        G.fromTo(d,{x:800,y:420},{x:Math.random()*1600,y:700+Math.random()*150,opacity:0,duration:2+Math.random(),ease:"power2.out",onComplete:()=>d.remove()});}
    }
  }
}
function panel(){
  const [ch,act,src]=M[i],s=S[i],nx=S[i+1];
  $("p-head").textContent=`CHƯƠNG ${ch} / 9 · MOMENT ${i+1} / ${S.length}`;
  $("p-title").textContent=`${CH[ch-1]}: ${s.t||"Mở đầu"}`;
  $("p-act").textContent=act;$("p-notes").textContent=s.n;
  $("p-next").textContent=nx?`${nx.t||"Mở đầu"} (${M[i+1][1]})`:"Hết bài";
  $("p-src").innerHTML=src?src.split(" ").map(k=>`<li><a href="${SRC[k][1]}" target="_blank">${SRC[k][0]}</a></li>`).join(""):"<li>Không có dữ kiện cần nguồn</li>";
  $("p-img").hidden=!s.img;if(s.img)$("p-img").src=s.img;
  $("p-jump").value=i;
}
function show(k){
  k=Math.max(0,Math.min(S.length-1,k));
  if(k===i&&$("slide").firstChild)return;
  i=k;
  if(!document.body.classList.contains("presenter"))render();
  panel();
  if(win&&!win.closed)win.postMessage({i,calm},"*");
  if(snd)sound();
}
function openAud(){
  win=window.open(location.href.split("?")[0]+"?view=audience","aud","width=1280,height=720");
  if(!win){$("p-msg").textContent="Trình duyệt chặn cửa sổ mới. Hãy cho phép popup, hoặc trình chiếu một cửa sổ.";return;}
  document.body.classList.add("presenter","show");
  $("p-msg").textContent="Kéo cửa sổ khán giả sang máy chiếu, bấm F ở đó.";
}
const full=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
function cmd(k){
  if(k==="f")return full();
  if(aud&&window.opener)return window.opener.postMessage({k},"*");
  if(k===" "||k==="arrowright"||k==="pagedown")show(i+1);
  else if(k==="arrowleft"||k==="pageup")show(i-1);
  else if(k==="home")show(0);
  else if(k==="end")show(S.length-1);
  else if(k==="p"&&!document.body.classList.contains("presenter"))document.body.classList.toggle("show");
  else if(k==="escape"&&!document.body.classList.contains("presenter"))document.body.classList.remove("show");
  else if(k==="m"){snd=!snd;sound();$("p-snd").textContent="Âm thanh (M): "+(snd?"bật":"tắt");}
}
addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
  const k=e.key.toLowerCase();
  if([" ","arrowright","arrowleft","pagedown","pageup","home","end","p","f","m","escape"].includes(k)){e.preventDefault();if(!e.repeat)cmd(k);}
});
addEventListener("message",e=>{
  const d=e.data||{};
  if(aud){if(d.i!==undefined){calm=d.calm;i=d.i;render();}}
  else if(e.source===win){if(d.k)cmd(d.k);if(d.hello)win.postMessage({i,calm},"*");}
});
const fit=()=>$("stage").style.transform=`translate(-50%,-50%) scale(${Math.min(innerWidth/1600,innerHeight/900)})`;
addEventListener("resize",fit);
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  const id=b.id;b.blur();
  if(id==="prev"||id==="p-prev")cmd("arrowleft");else if(id==="next"||id==="p-nextb")cmd("arrowright");
  else if(id==="notes")cmd("p");else if(id==="full"||id==="p-fs")full();else if(id==="p-aud")openAud();else if(id==="p-snd")cmd("m");
  else if(id==="p-calm"){calm=!calm;b.textContent="Hiệu ứng: "+(calm?"giảm":"đủ");render();if(win)win.postMessage({i,calm},"*");}
});
$("vol").oninput=()=>snd&&sound();
$("p-jump").innerHTML=S.map((s,k)=>`<option value="${k}">${k+1}. ${s.t||"Mở đầu"}</option>`).join("");
$("p-jump").onchange=e=>{show(+e.target.value);e.target.blur();};
if(aud)document.body.classList.add("aud");
fit();render();panel();
if(aud&&window.opener)window.opener.postMessage({hello:1},"*");

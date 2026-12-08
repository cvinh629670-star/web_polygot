// Dữ liệu tách khỏi giao diện. ID ổn định để lịch sử học tồn tại qua các lần cập nhật.
const grammarLabContent = (() => {
 const languages = {
  en: { name:'Tiếng Anh', levels:['A1','A2','B1','B2','C1','C2'] },
  ko: { name:'Tiếng Hàn', levels:['TOPIK 1','TOPIK 2','TOPIK 3','TOPIK 4','TOPIK 5','TOPIK 6'] },
  zh: { name:'Tiếng Trung', levels:['HSK 1','HSK 2','HSK 3','HSK 4','HSK 5','HSK 6'] },
  ja: { name:'Tiếng Nhật', levels:['N5','N4','N3','N2','N1'] }
 };
 const types = {
  choice:'Trắc nghiệm', blank:'Điền từ', order:'Sắp xếp câu', detect:'Tìm lỗi sai',
  correct:'Sửa lỗi sai', transform:'Viết lại câu', translate:'Dịch sang ngoại ngữ',
  reverse:'Dịch sang tiếng Việt', context:'Chọn theo ngữ cảnh', writing:'Tự viết câu'
 };
 const exemplars = [
  {
   id:'en-present', lang:'en', level:'A1', topic:'Động từ', priority:'Core', title:'Hiện tại đơn',
   formula:'S + V(s/es) · S + do/does not + V · Do/Does + S + V?',
   essence:'Hiện tại đơn đặt câu nói vào một thói quen hoặc sự thật ổn định.',
   purpose:'Người nghe hiểu đây là việc lặp lại hoặc điều đúng nói chung.',
   usage:'Ở câu khẳng định, thêm -s/-es với he, she, it. Sau does, dùng động từ nguyên mẫu.',
   context:'Lịch học, giờ làm việc và các thói quen hằng ngày.',
   example:'She walks to work every morning.', translation:'Cô ấy đi bộ đến chỗ làm mỗi sáng.',
   error:'She go → She goes. Does she goes? → Does she go?',
   contrast:'She works on Mondays là lịch thường lệ. She is working now là việc đang diễn ra.',
   vocabulary:['school','work','book','coffee'],
   items:[
    ['choice','She ___ to school every day.',['goes'],['go','going'],'Thêm -es với she ở câu khẳng định.',1,'verb'],
    ['blank','My brother ___ (play) football after school.',['plays'],null,'Brother là ngôi thứ ba số ít.',2,'verb'],
    ['order','Sắp xếp để hỏi “Bạn có uống cà phê không?”',['Do you drink coffee?'],['coffee','you','Do','drink'],'Câu hỏi bắt đầu bằng Do.',2,'order'],
    ['detect','Từ nào sai trong “He go to work by bus”?',['go'],['He','work'],'He cần goes.',2,'verb'],
    ['correct','Sửa “Does she likes tea?”',['Does she like tea?'],null,'Sau does dùng like.',3,'verb'],
    ['transform','Đổi sang phủ định: “He reads at night.”',["He does not read at night.","He doesn't read at night."],null,'Dùng does not + read.',4,'structure'],
    ['translate','Dịch: Tôi uống nước mỗi sáng.',['I drink water every morning.','Every morning I drink water.'],null,'Dùng hiện tại đơn để nói thói quen.',4,'context'],
    ['reverse','Dịch: “The shop opens at nine.”',['Cửa hàng mở cửa lúc chín giờ.','Cửa hàng mở lúc 9 giờ.','Cửa hàng mở cửa lúc 9 giờ.'],null,'“Opens” mô tả lịch thường lệ.',4,'context'],
    ['context','Bạn nói về lịch làm việc hằng tuần. Câu nào phù hợp?',['I work on Mondays.'],['I am working right now.','I worked last Monday.'],'Chọn câu diễn tả lịch lặp lại.',3,'context'],
    ['writing','Viết một câu kể thói quen hằng ngày của một người bạn.',['My friend reads every evening.'],null,'Tự kiểm tra chủ ngữ số ít, đuôi -s và cụm thời gian.',5,'structure'],
    ['transform','Dùng các gợi ý “Mia / read / every evening” để viết một câu hoàn chỉnh.',['Mia reads every evening.','Every evening Mia reads.'],null,'Chia động từ read theo Mia và dùng cụm thời gian phù hợp.',5,'verb']
   ]
  },{
   id:'ko-particles', lang:'ko', level:'TOPIK 1', topic:'Trợ từ', priority:'Core', title:'Tân ngữ 을/를',
   formula:'Danh từ có 받침 + 을 · danh từ không có 받침 + 를',
   essence:'Trợ từ đứng sau danh từ để cho biết hành động tác động lên đối tượng nào.',
   purpose:'Đánh dấu vai trò tân ngữ trong câu, nhất là khi trật tự từ linh hoạt.',
   usage:'Chọn 을 sau phụ âm cuối và 를 sau nguyên âm.',
   context:'Nói mình đọc sách, uống nước hoặc mua đồ.',
   example:'저는 책을 읽어요.', translation:'Tôi đọc sách.',
   error:'책를 → 책을. 커피을 → 커피를.',
   contrast:'을/를 đánh dấu tân ngữ. 은/는 đánh dấu chủ đề.',
   vocabulary:['책','물','커피'],
   items:[
    ['choice','책___ 읽어요.',['을'],['를','에'],'책 có phụ âm cuối ㄱ.',1,'particle'],
    ['blank','커피___ 마셔요.',['를'],null,'커피 kết thúc bằng nguyên âm.',2,'particle'],
    ['order','Sắp xếp: Tôi uống nước.',['저는 물을 마셔요.'],['마셔요','저는','물을'],'Mẫu cơ bản là chủ đề + tân ngữ + động từ.',2,'order'],
    ['detect','Phần nào sai trong “사과을 먹어요”?',['사과을'],['먹어요'],'사과 kết thúc bằng nguyên âm.',2,'particle'],
    ['correct','Sửa “우유을 마셔요.”',['우유를 마셔요.'],null,'Dùng 를 sau 우유.',3,'particle'],
    ['transform','Thay 책 bằng 신문: “책을 읽어요.”',['신문을 읽어요.'],null,'신문 có phụ âm cuối ㄴ.',4,'particle'],
    ['translate','Dịch lịch sự: Tôi uống cà phê.',['저는 커피를 마셔요.','커피를 마셔요.','제가 커피를 마셔요.'],null,'Dùng 커피를 làm tân ngữ.',4,'structure'],
    ['reverse','Dịch: “저는 빵을 먹어요.”',['Tôi ăn bánh mì.','Mình ăn bánh mì.'],null,'빵을 là tân ngữ của 먹어요.',4,'context'],
    ['context','Bạn nói mình mua táo. Chọn câu đúng.',['사과를 사요.'],['사과에 사요.','사과하고 사요.'],'사과 là đối tượng được mua.',3,'context'],
    ['writing','Viết một câu lịch sự về thứ bạn thường uống.',['저는 물을 마셔요.'],null,'Tự kiểm tra danh từ và lựa chọn 을 hoặc 를.',5,'particle'],
    ['transform','Dùng “동생 / 책 / 읽다” để nói lịch sự: Em tôi đọc sách.',['동생은 책을 읽어요.','동생이 책을 읽어요.','제 동생은 책을 읽어요.','제 동생이 책을 읽어요.'],null,'책 cần 을. Đuôi lịch sự của 읽다 là 읽어요.',5,'structure']
   ]
  },{
   id:'zh-location', lang:'zh', level:'HSK 1', topic:'Vị trí', priority:'Core', title:'Vị trí với 在',
   formula:'Chủ ngữ + 在 + địa điểm',
   essence:'在 có thể làm động từ để nói một người hay vật có mặt ở đâu.',
   purpose:'Trả lời câu hỏi về hiện diện tại một địa điểm.',
   usage:'Đặt 在 trước nơi chốn. Phủ định dùng 不在. Hỏi nơi chốn bằng 在哪儿 hoặc 在哪里.',
   context:'Hỏi bạn đang ở đâu hoặc chỉ vị trí đồ vật.',
   example:'我在家。', translation:'Tôi ở nhà.',
   error:'我家在 dùng sai trật tự khi muốn nói “Tôi ở nhà”. Viết 我在家。',
   contrast:'我在学校 nói tôi ở trường. 我在学习 dùng 在 để chỉ hành động đang diễn ra.',
   vocabulary:['家','图书馆','学校','书'],
   items:[
    ['choice','我 ___ 家。',['在'],['是','很'],'在 nối người với địa điểm.',1,'structure'],
    ['blank','她 ___ 哪儿？',['在'],null,'在哪儿 hỏi đang ở đâu.',2,'structure'],
    ['order','Sắp xếp: Anh ấy ở trường.',['他在学校。'],['学校','他','在'],'Vị trí đứng sau 在.',2,'order'],
    ['detect','Muốn nói “Tôi ở nhà”, từ nào sai trong “我 是 家”?',['是'],['我','家'],'Dùng 在 để chỉ vị trí.',2,'context'],
    ['correct','Sửa “书桌子上在” theo nghĩa “Sách ở trên bàn”.',['书在桌子上。'],null,'在 đứng trước cụm 桌子上.',3,'order'],
    ['transform','Đổi sang phủ định: “她在学校。”',['她不在学校。'],null,'Phủ định vị trí dùng 不在.',4,'structure'],
    ['translate','Dịch: Tôi ở thư viện.',['我在图书馆。'],null,'图书馆 là thư viện.',4,'structure'],
    ['reverse','Dịch: “他在家。”',['Anh ấy ở nhà.','Anh ta ở nhà.','Cậu ấy ở nhà.'],null,'他 là anh ấy, 在家 là ở nhà.',4,'context'],
    ['context','Trả lời “你在哪儿？” khi bạn ở trường.',['我在学校。'],['我是学生。','我在学习。'],'Câu hỏi yêu cầu một địa điểm.',3,'context'],
    ['writing','Viết một câu cho biết một người đang ở đâu.',['妈妈在家。'],null,'Tự kiểm tra người + 在 + địa điểm.',5,'structure'],
    ['transform','Dùng “老师 / 学校” để viết câu nói giáo viên đang ở trường.',['老师在学校。'],null,'Đặt người trước 在 và địa điểm ở cuối.',5,'structure']
   ]
  },{
   id:'ja-object', lang:'ja', level:'N5', topic:'Trợ từ', priority:'Core', title:'Tân ngữ với を',
   formula:'Danh từ + を + động từ ngoại động',
   essence:'を đánh dấu đối tượng chính của những hành động như đọc, uống và mua.',
   purpose:'Người nghe nhận biết vật chịu tác động của động từ.',
   usage:'Viết を sau danh từ và đọc là “o”.',
   context:'Miêu tả hành động thường ngày và gọi món.',
   example:'本を読みます。', translation:'Tôi đọc sách.',
   error:'本に読みます → 本を読みます。',
   contrast:'を chỉ đối tượng hành động. で thường chỉ nơi hoặc phương tiện thực hiện.',
   vocabulary:['本','水','お茶'],
   items:[
    ['choice','水___飲みます。',['を'],['に','で'],'水 là thứ được uống.',1,'particle'],
    ['blank','本___読みます。',['を'],null,'Đánh dấu 本 bằng を.',2,'particle'],
    ['order','Sắp xếp: Tôi uống trà.',['お茶を飲みます。'],['飲みます','お茶','を'],'お茶 đứng trước を.',2,'order'],
    ['detect','Trợ từ nào sai trong “本に読みます”?',['に'],['本','読みます'],'本 là tân ngữ của 読みます.',2,'particle'],
    ['correct','Sửa “パンで食べます。” theo nghĩa “Tôi ăn bánh mì”.',['パンを食べます。'],null,'パン là thứ được ăn.',3,'particle'],
    ['transform','Thay 水 bằng 牛乳: “水を飲みます。”',['牛乳を飲みます。'],null,'Giữ を trước 飲みます.',4,'structure'],
    ['translate','Dịch lịch sự: Tôi mua sách.',['本を買います。','わたしは本を買います。','私は本を買います。'],null,'Có thể lược chủ ngữ nếu rõ ngữ cảnh.',4,'context'],
    ['reverse','Dịch: “りんごを食べます。”',['Tôi ăn táo.','Mình ăn táo.'],null,'りんご là táo, 食べます là ăn.',4,'context'],
    ['context','Bạn gọi một cốc nước. Chọn câu phù hợp.',['水をください。'],['水でください。','水にください。'],'を đánh dấu vật được yêu cầu.',3,'context'],
    ['writing','Viết một câu lịch sự nói về thứ bạn đọc hoặc ăn.',['新聞を読みます。'],null,'Tự kiểm tra danh từ, を, và động từ phù hợp.',5,'particle'],
    ['transform','Dùng “妹 / 新聞 / 読む” để viết câu lịch sự: Em gái tôi đọc báo.',['妹は新聞を読みます。','妹が新聞を読みます。','私の妹は新聞を読みます。','私の妹が新聞を読みます。'],null,'新聞 là tân ngữ của 読む. Dạng lịch sự là 読みます.',5,'structure']
   ]
  }
 ];
 const additional = [
  ['en-time','en','A1','Giới từ','Essential','Giờ với at','at + giờ cụ thể','At định vị vào một thời điểm cụ thể.','The class starts at eight.','Lớp học bắt đầu lúc tám giờ.','Không dùng on trước một giờ.','On đứng trước ngày.','en-present','The train leaves ___ seven.','at',['on','in'],'Giới từ','at nine'],
  ['en-perfect','en','B1','Thể động từ','Advanced','Hiện tại hoàn thành','S + have/has + V3','Diễn tả việc đã xảy ra có liên hệ với hiện tại.','I have lost my key.','Tôi làm mất chìa khóa và hiện vẫn chưa tìm thấy.','Không kết hợp với yesterday khi chỉ một sự việc đã kết thúc.','Quá khứ đơn có thể nêu thời điểm đã qua.','en-present','She ___ finished her homework.','has',['have','is'],'Động từ','have lost'],
  ['ko-place','ko','TOPIK 1','Trợ từ','Essential','Địa điểm 에서','Địa điểm + 에서 + hành động','에서 chỉ nơi một hành động diễn ra.','학교에서 공부해요.','Tôi học ở trường.','Tránh dùng 에서 thay cho đích đến của 가다.','에 với 가다 chỉ nơi sẽ tới.','ko-particles','도서관___ 공부해요.','에서',['에게','하고'],'Trợ từ','학교에서'],
  ['ko-past','ko','TOPIK 2','Thời gian','Essential','Đuôi quá khứ','Gốc động từ + 았/었어요','Đuôi này đặt hành động trước lúc nói.','어제 친구를 만났어요.','Hôm qua tôi gặp bạn.','Đừng giữ dạng hiện tại khi muốn diễn tả một việc đã xong hôm qua.','만나요 là hiện tại, 만났어요 là quá khứ.','ko-particles','어제 친구를 ___.','만났어요',['만나요','만나고 있어요'],'Động từ','만났어요'],
  ['zh-ma','zh','HSK 1','Câu hỏi','Essential','Câu hỏi với 吗','Câu trần thuật + 吗？','吗 biến một câu khẳng định thành câu hỏi có/không.','你是学生吗？','Bạn là học sinh phải không?','Không cần chèn 吗 vào giữa câu.','谁 hỏi danh tính, 吗 hỏi xác nhận.','zh-location','你是学生___？','吗',['在','很'],'Cấu trúc','你在家吗'],
  ['zh-guo','zh','HSK 3','Thể động từ','Advanced','Trải nghiệm với 过','S + V + 过 + O','过 cho biết từng có trải nghiệm làm việc gì trước đây.','我去过北京。','Tôi từng đến Bắc Kinh.','Không đặt 过 trước động từ trong mẫu này.','了 có thể nói việc hoàn tất, 过 nhấn trải nghiệm.','zh-location','我去___北京。','过',['就','在'],'Thể động từ','去过'],
  ['ja-place','ja','N5','Trợ từ','Essential','Địa điểm với で','Địa điểm + で + hành động','で chỉ chỗ hoạt động xảy ra.','図書館で勉強します。','Tôi học tại thư viện.','Không dùng を để chỉ địa điểm học trong mẫu này.','に dùng cho nhiều mốc hoặc đích đến.','ja-object','図書館___勉強します。','で',['を','へ'],'Trợ từ','図書館で'],
  ['ja-past','ja','N5','Thời gian','Essential','Quá khứ lịch sự','V bỏ ます + ました','ました dùng cho hành động quá khứ trong lời nói lịch sự.','昨日、映画を見ました。','Hôm qua tôi đã xem phim.','昨日 với việc đã xảy ra cần dạng quá khứ.','見ます diễn tả thói quen hoặc tương lai.','ja-object','昨日、映画を ___.','見ました',['見ます','見ません'],'Động từ','見ました']
 ];
 const knowledgeSeeds = [
  ['en-articles','en','A1','Mạo từ','Core','A / An / The','Dùng a/an trước danh từ đếm được không xác định, the trước điều đã xác định.','Người mới nghe cần biết một người hay một người cụ thể.','She is reading a book.','Cô ấy đang đọc một quyển sách.','Dùng a trước apple khi chữ bắt đầu bằng nguyên âm phát âm sai.','A/an phụ thuộc âm đầu. The có thể là danh từ đã được xác định.','en-present','She saw ___ doctor yesterday.','the','a','the / a','the - a/an'],
  ['en-past','en','A1','Thì quá khứ','Core','Quá khứ đơn','S + V-ed / bất quy tắc','Quá khứ đơn nêu việc đã kết thúc tại một thời điểm.','I visited Hanoi last summer.','Tôi đã thăm Hà Nội mùa hè trước.','Không dùng hiện tại với yesterday.','Quá khứ đơn nói thời điểm kết thúc; hiện tại hoàn thành nói liên kết với hiện tại.','en-present','We ___ there last year.','went','go','Yesterday / last year','went - go'],
  ['en-future','en','A2','Tương lai','Essential','Will và Be going to','Will + V / be going to + V','Will nói quyết định hoặc dự đoán; going to nói kế hoạch hoặc bằng chứng hiện tại.','I am going to study tonight.','Tôi dự định học tối nay.','Không lược be trong I going to.','Going to là kế hoạch dự đoán có căn cứ; will linh hoạt hơn.','en-present','I ___ call you later.','will','to','Will + động từ nguyên mẫu','will - going to'],
  ['en-comparative','en','A2','So sánh','Essential','So sánh hơn','Adj-er / more adj + than','So sánh hai đối tượng với than.','This book is shorter than that one.','Cuốn sách này ngắn hơn cuốn kia.','Không dùng most trong so sánh hai đối tượng.','Hơn dùng than; nhất dùng in/of.','en-present','This room is ___ than the other.','bigger','biggest','Tính từ ngắn','bigger - biggest'],
  ['en-passive','en','B1','Câu bị động','Advanced','Bị động cơ bản','S + be + V3','Dùng bị động khi đối tượng chịu hành động quan trọng hơn người làm.','The letter was written yesterday.','Bức thư được viết hôm qua.','Thiếu be hoặc chia sai V3 làm câu sai.','Chủ động nêu người làm; bị động nêu kết quả hoặc đối tượng.','en-perfect','The road ___ repaired now.','is being','was','Be + V3','is being - repair'],
  ['en-modal','en','A2','Động từ khuyết thiếu','Essential','Can / Could / Should','Modal + động từ nguyên mẫu','Modal diễn tả khả năng, lời khuyên hoặc mức chắc chắn.','You should rest after work.','Bạn nên nghỉ ngơi sau giờ làm.','Không thêm to sau can/should.','Can nói khả năng; should nói lời khuyên.','en-present','You ___ see a doctor.','should','shoulds','Modal + V','should - could'],
  ['en-relative','en','B1','Mệnh đề quan hệ','Advanced','Who / Which / That','Danh từ + who/which/that + mệnh đề','Mệnh đề quan hệ bổ sung thông tin cho danh từ đứng trước.','The student who won is from our class.','Học sinh thắng cuộc thuộc lớp chúng tôi.','Không dùng who cho vật và which cho người trong bài cơ bản.','Who cho người; which cho vật; that có thể thay hai loại hạn định.','en-present','The phone ___ is ringing is mine.','which','who','Danh từ vật','which - that'],
  ['ko-polite','ko','TOPIK 1','Lịch sự','Core','Lối nói -요','Gốc hoặc hiện trạng + 요','-요 tạo lối nói lịch sự phù hợp giao tiếp hằng ngày.','사과를 먹어요.','Tôi ăn táo.','Không trộn hạ ngôn và -요 trong câu cùng tình huống.','으세요 dùng chủ động, 조/요 dùng khi cần hỏi.','ko-particles','안녕하세요. 저는 학생____','이에요','이다','Chủ ngữ','입니다/이에요'],
  ['ko-location','ko','TOPIK 1','Trợ từ','Core','Chỗ ở 에','Danh từ địa điểm + 에','에 chỉ địa điểm đứng yên hoặc đích đến với động từ di chuyển.','도서관에 있어요.','Tôi ở thư viện.','Không dùng 에서 để nói đích đến của 가요.','에 nhấn vị trí/đích; 에서 nhấn nơi hành động diễn ra.','ko-particles','집___ 가요.','에','에서','Đích đến','에 - 에서'],
  ['ko-verb-past','ko','TOPIK 2','Dạng động từ','Essential','Đuôi -았/었어요','Gốc bất quy tắc + 았/었어요','Dùng để kể lại việc đã xảy ra.','어제 학교에 갔어요.','Hôm qua tôi đã đến trường.','Không giữ 요 hiện tại sau câu quá khứ.','Quá khứ của 가다 là 갔어요.','ko-past','어제 집에 ___.','갔어요','가요','Quá khứ','갔어요 - 가요'],
  ['ko-desu','ko','TOPIK 1','Danh từ','Core','Nomen + 이에요/예요','Nomen + 예요 nếu phụ âm đặc biệt','Công thức nêu nghề, danh tính hoặc trạng thái danh từ.','저는 학생이에요.','Tôi là học sinh.','학생예요 sai theo quy tắc phụ âm cuối.','이예요 sau nguyên âm, 예요 sau phụ âm cuối.','ko-particles','이것은 책____','이에요','예요','Cuối danh từ','이에요 - 예요'],
  ['zh-verb-le','zh','HSK 2','Bổ ngữ','Essential','了 cho sự hoàn tất','S + V + 了 + O','了 diễn tả sự kiện đã hoàn tất hoặc thay đổi trạng thái.','我吃了饭。','Tôi đã ăn cơm.','Không dùng 了 nếu câu nói chỉ thói quen không thay đổi.','了 có thể ở sau động từ hoặc cuối câu theo ngữ nghĩa.','zh-location','我已经看___这本书。','了','过','Hoàn tất','了 - 过'],
  ['zh-negation','zh','HSK 1','Phủ định','Core','不 và 没','不 phủ định hiện tại hoặc thói quen; 没 phủ định việc đã có hay chưa.','我没去过。','Tôi chưa từng đến.','Không dùng 不替没 trong diễn tả trải nghiệm.','不 + thường lệ; 没 + sự hoàn tất/trải nghiệm.','zh-location','我___看这个电影。','没','不','Chưa từng xem','没 - 不'],
  ['zh-ba','zh','HSK 3','Câu đặc biệt','Advanced','把 câu','把 + đối tượng + động từ + kết quả','Nhấn việc đối tượng bị xử lý hoặc thay đổi vị trí/trạng thái.','请把门关上。','Hãy đóng cửa lại.','Không đặt bổ ngữ bị động sau câu 把 nếu thiếu kết quả.','把 câu chú trọng xử lý; S + V + O chú trọng hành động.','zh-location','请___门关上。','把','在','Xử lý đối tượng','把门关上'],
  ['zh-comparison','zh','HSK 2','So sánh','Essential','So sánh với 比','A + 比 + B + tính từ','比 đặt hai đối tượng cạnh nhau để so sánh.','今天比昨天热。','Hôm nay nóng hơn hôm qua.','Không dùng 更 sau 比 theo mẫu cơ bản.','比 là cấu trúc so sánh; 不比 nghĩa là không so sánh.','zh-location','今天___昨天冷。','比','更','So sánh','比昨天'],
  ['zh-passive','zh','HSK 3','Bị động','Advanced','被 câu','S + 被 + tác nhân + động từ','被 nhấn đối tượng chịu tác động hoặc kết quả không mong muốn.','窗户被风吹开了。','Cửa sổ bị gió thổi mở.','Không dùng 被 cho hành động chủ động bình thường.','被 câu nêu sự kiện chịu tác động; 把 câu nêu cách xử lý.','zh-location','花___小明弄坏了。','被','把','Bị động','被小明'],
  ['ja-ni','ja','N5','Trợ từ','Core','Đích đến với に','Danh từ + に + động từ tồn tại/đến','に chỉ đích đến của movement hoặc địa điểm tồn tại.','学校に行きます。','Tôi đi đến trường.','Không dùng で thay に khi cần đến đích.','に chỉ đích/địa điểm tồn tại; で chỉ nơi hành động.','ja-object','学校___行きます。','に','で','Đích đến','に行きます'],
  ['ja-past-adj','ja','N5','Tính từ','Essential','Quá khứ tính từ','い → かった / な → だった','Dùng dạng quá khứ để mô tả trạng thái đã kết thúc.','昨日は忙しかったです。','Hôm qua tôi đã bận.','Đừng giữ です sau tính từ い ở dạng quá khứ.','い-adj đổi đuôi; な-adj thêm だった.','ja-past','昨日の映画は面白____。','かった','い','Quá khứ tính từ い','面白かった'],
  ['ja-teiru','ja','N4','Thể động từ','Advanced','ている','V-te + いる','Diễn tả hành động đang tiếp diễn, trạng thái hoặc thói quen.','今、雨が降っています。','Bây giờ trời đang mưa.','Không dùng ている với mọi động từ như 状態?','Hành động đang tiếp diễn và trạng thái còn duy trì cần ngữ cảnh phân biệt.','ja-past','今、雨が ___。','降っています','降ります','Đang xảy ra','降っています'],
  ['ja-conditional','ja','N3','Điều kiện','Advanced','ば / たら','V-ば / たら; adj + ければ','Ba cách điều kiện nhấn quan hệ giả định hoặc điều kiện thực tế.','勉強したら、合格できます。','Nếu học thì có thể đỗ.','Không dùng たら sau thực tế vẫn cần điều kiện.','ば chính thức; たら linh hoạt; と gắn kết quả tự nhiên.','ja-past','準備ができ___、出発しましょう。','たら','ば','Điều kiện','できたら'],
   ['ko-honorific','ko','TOPIK 2','Kính ngữ','Essential','으시/시','Chủ ngữ kính trọng + 시 + đuôi câu','시 biểu thị tôn kính người làm hành động.','선생님께서 오셨어요.','Thầy cô đã đến.','Không dùng hình thức kính ngữ với hành vi của chính người nói.','시 thường gắn vào gốc; với ㄹ chuyển đổi cần đúng đuôi.','ko-particles','할아버지께서 책을 ___세요.','읽으','읽어','Kính ngữ','읽으세요'],
   ['ko-negation','ko','TOPIK 2','Phủ định','Essential','안 / 못','안 phủ định lựa chọn; 못 phủ định vì không thể.','안 ăn / 못 ăn khác ý nghĩa.','나는 고기를 안 먹어요.','Tôi không ăn thịt.','Không dùng 못 để nói đơn thuần không thích làm việc.','안 là không làm theo ý muốn; 못 là không có năng lực/điều kiện.','ko-particles','문을 열 수 없어서 못 ___어요.','열','열지','Khả năng','열어요'],
   ['ko-quoting','ko','TOPIK 3','Câu gián tiếp','Advanced','다고 / 라고','Trích dẫn dạng kể / hỏi / mệnh lệnh','Câu gián tiếp thay đổi đuôi theo lời trích dẫn.','민수가 온다고 했어요.','Min-su nói rằng anh ấy sẽ đến.','Không giữ đuôi hiện tại khi chuyển sang lời kể.','Dùng 다고 kể, 라고 yêu cầu, 냐고 hỏi gián tiếp.','ko-past','친구가 내일 온다고 ___.','했어요','한다','Trích dẫn','했다고 했어요'],
   ['zh-shi','zh','HSK 2','Câu nhấn','Essential','是…的','是 + thời gian/địa điểm/đối tượng + 的','Nhấn một phần ngữ cảnh đã biết.','我是昨天来的。','Tôi đến hôm qua.','Không dùng 是…的 cho thói quen hiện tại.','Cấu trúc thường nhấn thời gian, nơi chốn hoặc cách thức.','zh-location','我是坐火车___来的。','的','了','Nhấn cách thức','是坐火车来的'],
   ['zh-le-change','zh','HSK 3','Thay đổi','Advanced','了 biểu thị thay đổi','Mới phát sinh một trạng thái hoặc khác với trước đó','了 ở cuối nhấn thay đổi trạng thái.','天冷了。','Trời đã trở lạnh.','Không dùng 了 cho hiện tại chỉ thời gian không thay đổi.','了 + trạng thái có thể ở cuối câu; V+了 chỉ hoàn tất.','zh-location','以前不认识他，现在认识___。','了','过','Thay đổi','认识了'],
   ['ja-potential','ja','N4','Thể năng lực','Advanced','Dạng khả năng','Năng lực động từ + ます / có thể làm được','Dạng khả năng cho biết chủ thể có thể thực hiện hành động.','日本語が読めます。','Tôi có thể đọc tiếng Nhật.','Không giữ を với dạng năng lực trong nhiều động từ tự nhiên.','Năng lực dùng が; thể kiến thức lịch sự dùng masu.','ja-object','漢字が ___ます。','読め','読む','Năng lực','読めます'],
   ['ja-adjective-n','ja','N5','Tính từ','Essential','な-tính từ','な-adj + な + danh từ','Tính từ な đứng trước danh từ có な.','静かな町です。','Đó là một thị trấn yên tĩnh.','Không dùng い thay な trước danh từ.','な-adj có đuôi だ khi làm vị ngữ.','ja-past','静___町です。','かな','きい','な-tính từ','静かな町'],
   ['ja-desu','ja','N5','Lịch sự','Core','です / ます','Thêm です cho danh tính; ます cho động từ lịch sự','Hai đuôi làm câu trang trọng trong giao tiếp hằng ngày.','私は学生です。','Tôi là học sinh.','Không trộn động từ nguyên mẫu và です trong cùng câu.','Động từ lịch sự dùng ます; danh từ dùng です.','ja-object','私は毎日勉強し__。','ます','た','Lịch sự','勉強します'],
 ];
 const lessons = exemplars.map(lesson => ({ ...lesson, prerequisites: [] }));
 for (const [id,lang,level,topic,priority,title,formula,essence,example,translation,error,contrast,prior,prompt,answer,wrong,context,recall] of additional) {
  lessons.push({ id,lang,level,topic,priority,title,formula,essence,purpose:essence,usage:formula,context,example,translation,error,contrast,
   prerequisites:[prior], vocabulary:[], items:[
    ['choice',prompt,[answer],wrong,formula,1,'structure'],
    ['reverse','Dịch: ' + example,[translation],null,essence,4,'context'],
    ['writing','Tự viết một câu áp dụng ' + title + '.',[example],null,'Đối chiếu công thức: ' + formula,5,'structure'],
    ['blank','Viết phần còn thiếu trong ví dụ trên theo mẫu: ' + prompt,[answer],null,recall + ' · ' + essence,2,'structure']
   ] });
 }
 for (const [id,lang,level,topic,priority,title,formula,essence,example,translation,error,contrast,prior,prompt,answer,wrong,context,recall] of knowledgeSeeds) {
   lessons.push({ id,lang,level,topic,priority,title,formula,essence,purpose:essence,usage:formula,context,example,translation,error,contrast,
    prerequisites:[prior], vocabulary:[], items:[
     ['choice',prompt,[answer],wrong ? [wrong] : null,formula,1,'structure'],
     ['blank','Điền phần còn thiếu: ' + prompt,[answer],null,recall,2,'structure'],
     ['detect','Tìm lỗi sai trong ví dụ: ' + error,[answer],null,error,2,'structure'],
     ['order','Sắp xếp ý: ' + example,[example],null,'Ghép thành câu đúng theo công thức.',3,'order'],
     ['correct','Sửa ví dụ sai: ' + error,[example],null,contrast,3,'structure'],
     ['transform','Viết lại theo công thức: ' + formula,[example],null,essence,4,'structure'],
     ['translate','Dịch sang ngoại ngữ: ' + translation,[example],null,'Cấu trúc: ' + formula,4,'context'],
     ['reverse','Dịch sang tiếng Việt: ' + example,[translation],null,essence,4,'context'],
     ['context','Chọn câu phù hợp ngữ cảnh: ' + context,[example],null,formula || essence,5,'context'],
     ['writing','Viết một câu tự nhiên áp dụng cấu trúc ' + title + '.',[example],null,'Tự kiểm tra: ' + formula,5,'structure']
    ] });
 }
 for (const lesson of lessons) {
   const firstAnswer = lesson.items[0]?.[2]?.[0] || lesson.example || lesson.title;
   const fillers = [
    ['choice','Chọn câu đúng cho ví dụ: ' + lesson.title,[lesson.example],[lesson.error || 'Câu chưa có cấu trúc này.'],'Xác nhận theo công thức.',2,'structure'],
    ['blank','Điền cấu trúc còn thiếu: ' + lesson.formula,[firstAnswer],null,'Áp dụng công thức cơ bản.',2,'structure'],
    ['detect','Tìm điểm sai thường gặp: ' + lesson.error,[firstAnswer],null,lesson.contrast || lesson.essence,3,'structure'],
    ['correct','Viết lại đúng: ' + lesson.error,[lesson.example],null,lesson.essence,3,'structure'],
    ['translate','Dịch: ' + lesson.translation,[lesson.example],null,lesson.formula,4,'context'],
    ['reverse','Dịch sang tiếng Việt: ' + lesson.example,[lesson.translation],null,lesson.essence,4,'context'],
    ['context','Chọn cấu trúc phù hợp tình huống: ' + lesson.context,[lesson.example],null,lesson.usage || lesson.formula,5,'context'],
    ['writing','Viết một câu mới dùng ' + lesson.title + '.',[lesson.example],null,lesson.formula,5,'structure']
   ];
   lesson.items = lesson.items.slice(0,10);
   while (lesson.items.length < 10) {
    const fillIndex = lesson.items.length;
    lesson.items.push(fillIndex < fillers.length ? fillers[fillIndex] : fillers.at(-1));
   }
   lesson.items = lesson.items.map((item,index) => {
    const skill = Math.min(5,index + 1);
    return [item[0],item[1],item[2],item[3],item[4],skill,item[6] || 'structure'];
   });
 }
 const questions = lessons.flatMap(lesson => lesson.items.map(([type,prompt,answers,choices,explanation,skill,errorType], index) => ({
  id: lesson.id + '-' + (index + 1), lessonId:lesson.id, lang:lesson.lang, type,prompt,answers,choices,explanation,skill,errorType,
  difficulty: Math.min(3, Math.ceil(skill / 2)), vocabulary:lesson.vocabulary
 })));
 return { languages, types, lessons:lessons.map(({items,...lesson}) => lesson), questions };
})();

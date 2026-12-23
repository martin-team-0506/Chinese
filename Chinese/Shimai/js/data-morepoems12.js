/* 詩脈 · 第十五批詩人的名句入口與人物卡
   POEM_SOURCES：把新增作品的名句、篇名接入知識圖譜，正文裡點到即可彈出完整解讀
   PERSONS：為四位新詩人、四位已有人物卡補全生平，併為相關歷史人物建檔 */

Object.assign(POEM_SOURCES, {
  '入若耶溪': { work: 'wangji_ruoyexi' },
  '艅艎何泛泛，空水共悠悠': { work: 'wangji_ruoyexi' },
  '陰霞生遠岫，陽景逐迴流': { work: 'wangji_ruoyexi' },
  '蟬噪林逾靜，鳥鳴山更幽': { work: 'wangji_ruoyexi' },
  '此地動歸念，長年悲倦遊': { work: 'wangji_ruoyexi' },
  '王籍棹歌行': { work: 'wangji_zhaogexing' },
  '揚舲橫大江，乘流任蕩蕩': { work: 'wangji_zhaogexing' },
  '輕橈暮不息，復逐夜潮上': { work: 'wangji_zhaogexing' },
  '時見湘水仙，恆聞解佩響': { work: 'wangji_zhaogexing' },
  '春江花月夜二首·其一': { work: 'suiyangdi_chunjiang' },
  '暮江平不動，春花滿正開': { work: 'suiyangdi_chunjiang' },
  '流波將月去，潮水帶星來': { work: 'suiyangdi_chunjiang' },
  '隋煬帝飲馬長城窟行': { work: 'suiyangdi_yinma' },
  '肅肅秋風起，悠悠行萬里': { work: 'suiyangdi_yinma' },
  '樹茲萬世策，安此億兆生': { work: 'suiyangdi_yinma' },
  '千乘萬騎動，飲馬長城窟': { work: 'suiyangdi_yinma' },
  '秋昏塞外雲，霧暗關山月': { work: 'suiyangdi_yinma' },
  '野望': { work: 'suiyangdi_yewang' },
  '寒鴉飛數點，流水繞孤村': { work: 'suiyangdi_yewang' },
  '斜陽欲落處，一望黯消魂': { work: 'suiyangdi_yewang' },
  '夏日臨江詩': { work: 'suiyangdi_xiari' },
  '日落滄江靜，雲散遠山空': { work: 'suiyangdi_xiari' },
  '鷺飛林外白，蓮開水上紅': { work: 'suiyangdi_xiari' },
  '逍遙有餘興，悵望情不終': { work: 'suiyangdi_xiari' },
  '張正見洛陽道': { work: 'zhangzhengjian_luoyangdao' },
  '曾城啟旦扉，上路落春暉': { work: 'zhangzhengjian_luoyangdao' },
  '柳影緣溝合，槐花夾岸飛': { work: 'zhangzhengjian_luoyangdao' },
  '紅塵暮不息，相看連騎稀': { work: 'zhangzhengjian_luoyangdao' },
  '戰城南': { work: 'zhangzhengjian_zhanchengnan' },
  '薊北馳胡騎，城南接短兵': { work: 'zhangzhengjian_zhanchengnan' },
  '雲屯兩陣合，劍聚七星明': { work: 'zhangzhengjian_zhanchengnan' },
  '旗交無復影，角憤有餘聲': { work: 'zhangzhengjian_zhanchengnan' },
  '戰罷披軍策，還嗟李少卿': { work: 'zhangzhengjian_zhanchengnan' },
  '張正見紫騮馬': { work: 'zhangzhengjian_ziliuma' },
  '影絕乾河上，聲流水窟中': { work: 'zhangzhengjian_ziliuma' },
  '似鹿猶依草，如龍欲向空': { work: 'zhangzhengjian_ziliuma' },
  '須還十萬裡，試為一追風': { work: 'zhangzhengjian_ziliuma' },
  '張正見折楊柳': { work: 'zhangzhengjian_zheyangliu' },
  '楊柳半垂空，嫋嫋上春中': { work: 'zhangzhengjian_zheyangliu' },
  '色映長河水，花飛高樹風': { work: 'zhangzhengjian_zheyangliu' },
  '莫言限宮掖，不閉長楊宮': { work: 'zhangzhengjian_zheyangliu' },
  '獨酌謠': { work: 'shenjiong_duzhuo' },
  '獨酌謠，獨酌獨長謠': { work: 'shenjiong_duzhuo' },
  '所以成獨酌，一酌傾一瓢': { work: 'shenjiong_duzhuo' },
  '頻煩四五酌，不覺凌丹霄': { work: 'shenjiong_duzhuo' },
  '寄語號呶侶，無乃太塵囂': { work: 'shenjiong_duzhuo' },
  '十二屬詩': { work: 'shenjiong_shiershu' },
  '鼠跡生塵案，牛羊暮下來': { work: 'shenjiong_shiershu' },
  '虎嘯坐空谷，兔月向窗開': { work: 'shenjiong_shiershu' },
  '猴慄羞芳果，雞蹠引清杯': { work: 'shenjiong_shiershu' },
  '狗其懷物外，豬蠡窅悠哉': { work: 'shenjiong_shiershu' },
  '望郢州城詩': { work: 'shenjiong_wangyingzhou' },
  '魂兮何處返，非死復非仙': { work: 'shenjiong_wangyingzhou' },
  '歷陽頓成浦，東海果為田': { work: 'shenjiong_wangyingzhou' },
  '世變才良改，時移民物遷': { work: 'shenjiong_wangyingzhou' },
  '悲哉孫驃騎，悠悠哭彼天': { work: 'shenjiong_wangyingzhou' },
  '長安還至方山愴然自傷詩': { work: 'shenjiong_changanfanshan' },
  '秦軍坑趙卒，遂有一人生': { work: 'shenjiong_changanfanshan' },
  '雖還舊鄉里，危心曾未平': { work: 'shenjiong_changanfanshan' },
  '空村餘拱木，廢邑有頹城': { work: 'shenjiong_changanfanshan' },
  '百年三萬日，處處此傷情': { work: 'shenjiong_changanfanshan' },
  '陳暄洛陽道': { work: 'chenxuan_luoyangdao' },
  '洛陽九逵上，羅綺四時春': { work: 'chenxuan_luoyangdao' },
  '路傍避驄馬，車中看玉人': { work: 'chenxuan_luoyangdao' },
  '欲知雙璧價，潘夏正連茵': { work: 'chenxuan_luoyangdao' },
  '長安道': { work: 'chenxuan_changandao' },
  '長安開繡陌，三條向綺門': { work: 'chenxuan_changandao' },
  '張敞車單馬，韓嫣乘副軒': { work: 'chenxuan_changandao' },
  '將軍夜夜返，絃歌著曙喧': { work: 'chenxuan_changandao' },
  '陳暄紫騮馬': { work: 'chenxuan_ziliuma' },
  '天馬汗如紅，鳴鞭度九嵏': { work: 'chenxuan_ziliuma' },
  '笳寒芳樹歇，笛怨柳枝空': { work: 'chenxuan_ziliuma' },
  '橫行意未已，羞住轂車中': { work: 'chenxuan_ziliuma' },
  '思公子': { work: 'xingshao_sigongzi' },
  '綺羅日減帶，桃李無顏色': { work: 'xingshao_sigongzi' },
  '思君君未歸，歸來豈相識': { work: 'xingshao_sigongzi' },
  '冬日傷志篇': { work: 'xingshao_dongrijingzhi' },
  '昔時惰遊士，任性少矜裁': { work: 'xingshao_dongrijingzhi' },
  '繁華夙昔改，衰病一時來': { work: 'xingshao_dongrijingzhi' },
  '天高日色淺，林勁鳥聲哀': { work: 'xingshao_dongrijingzhi' },
  '時事方去矣，撫己獨傷懷': { work: 'xingshao_dongrijingzhi' },
  '三日華林園公宴詩': { work: 'xingshao_huayuan' },
  '芳春時欲遽，覽物惜將移': { work: 'xingshao_huayuan' },
  '新萍已冒沼，餘花尚滿枝': { work: 'xingshao_huayuan' },
  '草滋徑蕪沒，林長山蔽虧': { work: 'xingshao_huayuan' },
  '歌聲斷以續，舞袖合還離': { work: 'xingshao_huayuan' },
  '齊韋道遜晚春宴詩': { work: 'xingshao_wanshiyan' },
  '日斜賓館晚，風輕麥候初': { work: 'xingshao_wanshiyan' },
  '簷喧巢幕燕，池躍戲蓮魚': { work: 'xingshao_wanshiyan' },
  '石聲隨流響，桐影傍巖疏': { work: 'xingshao_wanshiyan' },
  '誰能千里外，獨寄八行書': { work: 'xingshao_wanshiyan' },
  '挾琴歌': { work: 'weishou_xieqin' },
  '春風宛轉入曲房，兼送小苑百花香': { work: 'weishou_xieqin' },
  '白馬金鞍去未返，紅妝玉箸下成行': { work: 'weishou_xieqin' },
  '美女篇二首·其一': { work: 'weishou_meinv1' },
  '楚襄遊夢去，陳思朝洛歸': { work: 'weishou_meinv1' },
  '照梁何足豔，升霞反奮飛': { work: 'weishou_meinv1' },
  '可言不可見，言是復言非': { work: 'weishou_meinv1' },
  '魏收棹歌行': { work: 'weishou_zhaoge' },
  '雪溜添春浦，花水足新流': { work: 'weishou_zhaoge' },
  '桃發武陵岸，柳拂武昌樓': { work: 'weishou_zhaoge' },
  '喜雨詩': { work: 'weishou_xiyu' },
  '霞暉染刻棟，礎潤上雕楹': { work: 'weishou_xiyu' },
  '滴下如珠落，波回類璧成': { work: 'weishou_xiyu' },
  '氣調登萬里，年和欣百靈': { work: 'weishou_xiyu' },
  '定知丹甑出，何須銅雀鳴': { work: 'weishou_xiyu' },
  '雪賦': { work: 'xiehuilian_xuefu' },
  '歲將暮，時既昏，寒風積，愁雲繁': { work: 'xiehuilian_xuefu' },
  '庭列瑤階，林挺瓊樹': { work: 'xiehuilian_xuefu' },
  '皓鶴奪鮮，白鷳失素': { work: 'xiehuilian_xuefu' },
  '未若茲雪，因時興滅': { work: 'xiehuilian_xuefu' },
  '玄陰凝不昧其潔，太陽曜不固其節': { work: 'xiehuilian_xuefu' },
  '搗衣詩': { work: 'xiehuilian_daoyi' },
  '白露滋園菊，秋風落庭槐': { work: 'xiehuilian_daoyi' },
  '簷高砧響發，楹長杵聲哀': { work: 'xiehuilian_daoyi' },
  '紈素既已成，君子行未歸': { work: 'xiehuilian_daoyi' },
  '腰帶準疇昔，不知今是非': { work: 'xiehuilian_daoyi' },
  '西陵遇風獻康樂': { work: 'xiehuilian_xiling' },
  '我行指孟春，春仲尚未發': { work: 'xiehuilian_xiling' },
  '悽悽留子言，眷眷浮客心': { work: 'xiehuilian_xiling' },
  '屯雲蔽曾嶺，驚風湧飛流': { work: 'xiehuilian_xiling' },
  '積憤成疢痗，無萱將如何': { work: 'xiehuilian_xiling' },
  '泛湖歸出樓中望月詩': { work: 'xiehuilian_fanhu' },
  '日落泛澄瀛，星羅遊輕橈': { work: 'xiehuilian_fanhu' },
  '亭亭映江月，瀏瀏出谷飆': { work: 'xiehuilian_fanhu' },
  '斐斐氣冪岫，泫泫露盈條': { work: 'xiehuilian_fanhu' },
  '晤言不知罷，從夕至清朝': { work: 'xiehuilian_fanhu' },
  '孔雀東南飛': { work: 'yuefu_kongque' },
  '孔雀東南飛，五里一徘徊': { work: 'yuefu_kongque' },
  '君當作磐石，妾當作蒲葦': { work: 'yuefu_kongque' },
  '蒲葦紉如絲，磐石無轉移': { work: 'yuefu_kongque' },
  '舉身赴清池': { work: 'yuefu_kongque' },
  '自掛東南枝': { work: 'yuefu_kongque' },
  '多謝後世人，戒之慎勿忘': { work: 'yuefu_kongque' },
});
PERSONS.push(
  {
    id: 'xiehuilian', name: '謝惠連', aliases: ['阿連'],
    dynasty: '南朝宋', role: '南朝宋文學家 · 《雪賦》作者 · 謝靈運族弟',
    bio: '陳郡陽夏人，謝方明之子，謝靈運族弟。十歲能屬文，謝靈運見其詩文，深相歎賞，自言「每有篇章，對惠連輒得佳語」。元嘉七年（430）為司徒彭城王劉義康法曹行參軍，元嘉十年（433）卒，年僅三十七。工詩善賦，《雪賦》設梁王、司馬相如、鄒陽、枚乘問答，鋪寫歲暮積雪、白日既匿的種種景象，是六朝詠物小賦名篇；《搗衣詩》《西陵遇風獻康樂》《泛湖歸出樓中望月詩》亦清麗可誦。',
    poetId: 'xiehuilian', related: ['xielingyun', 'xiefangming', 'xietiao', 'xiezhuang', 'xiehongwei']
  },
  {
    id: 'wangji', name: '王籍', aliases: ['王文海'],
    dynasty: '南朝梁', role: '南朝梁詩人 · 《入若耶溪》作者',
    bio: '字文海，琅邪臨沂人，王僧祐之子。博涉有文才，南齊時起家冠軍行參軍，梁天監中為湘東王蕭繹諮議參軍，隨府會稽，遊若耶溪作《入若耶溪》。「蟬噪林逾靜，鳥鳴山更幽」一聯為時人所激賞，江南傳誦，以為文外獨絕。後為安西府諮議參軍、作塘令，約卒於梁武帝末年。有文集十卷，今佚，僅存詩數首。',
    poetId: 'wangji', related: ['wangsengyou', 'liangyuandi', 'xietiao', 'shenyue', 'wangrong', 'yujianwu']
  },
  {
    id: 'shenjiong', name: '沈炯', aliases: ['沈初明'],
    dynasty: '南朝陳', role: '南朝陳文學家 · 由梁入陳 · 被羈西魏而南歸',
    bio: '字初明，吳興武康人，出身吳興沈氏。起家王國常侍，歷尚書左民侍郎，出為吳令。侯景之亂陷建康，被執幾死；亂平後歸王僧辯幕府掌羽檄，梁元帝徵為給事黃門侍郎。承聖三年（554）江陵陷落，被俘入西魏，作《望郢州城詩》《獨酌謠》以寄鄉國之思。入陳官御史中丞，加明威將軍，文帝遣還吳中，作《十二屬詩》。天嘉元年（560）卒，諡恭子。原有集，今輯存詩十餘首。',
    poetId: 'shenjiong', related: ['chenwendi', 'liangyuandi', 'xuling', 'jiangzong', 'chenbaxian', 'wangji']
  },
  {
    id: 'zhangzhengjian', name: '張正見', aliases: ['張見賾'],
    dynasty: '南朝陳', role: '南朝陳詩人 · 陳代存詩最多者之一',
    bio: '字見賾，清河東武城人。梁末射策高第，除邵陵王國左常侍；侯景之亂避地江州，梁元帝時為彭澤令。入陳累遷通直散騎侍郎，與徐陵、江總等唱和，詩名日盛。其詩多擬樂府舊題，《洛陽道》《戰城南》《紫騮馬》《折楊柳》皆工於對仗、聲律諧婉；約卒於陳宣帝太建末，年四十九。有《張正見集》，今輯存詩數十首，為陳代詩人中存詩較多者。',
    poetId: 'zhangzhengjian', related: ['xuling', 'jiangzong', 'chenshubao', 'chenxuanwen', 'yujianwu', 'xuchi']
  },
  {
    id: 'xiefangming', name: '謝方明', aliases: [],
    dynasty: '東晉末 · 南朝宋', role: '南朝宋名臣 · 謝惠連之父',
    bio: '陳郡陽夏人，出陳郡謝氏，謝惠連之父。東晉末入仕，入宋後歷官至會稽太守、丹陽尹，所至以幹練稱。元嘉三年（426）卒，年四十七。其子謝惠連少年有文才，謝靈運見而異之，深相歎賞。',
    related: ['xiehuilian', 'xielingyun', 'xiehongwei']
  },
  {
    id: 'wangsengyou', name: '王僧祐', aliases: [],
    dynasty: '南朝齊', role: '南朝齊士人 · 王籍之父',
    bio: '琅邪臨沂人，出琅邪王氏，王籍之父。少有風概，仕南齊，歷官清要，以門第與文學見重於時。其子王籍博涉有文才，工詩，為南朝梁山水詩名家。',
    related: ['wangji', 'wangrong', 'wangsengda', 'shenyue', 'xietiao']
  },
  {
    id: 'chenqingzhi', name: '陳慶之', aliases: ['陳子云'],
    dynasty: '南朝梁', role: '南朝梁名將 · 「白袍將軍」 · 陳暄之父',
    bio: '字子云，義興國山人，陳暄之父。出身寒門，少為梁武帝蕭衍隨從。大通二年（528）率七千白袍軍護送元顥北還，歷四十七戰、克三十二城，直入洛陽，時謠「名師大將莫自牢，千兵萬馬避白袍」。官至光祿大夫，大同五年（539）卒，諡武。其幼子陳暄為陳後主時文士。',
    related: ['chenxuanwen', 'liangwudi', 'chenbaxian']
  },
  {
    id: 'gaohuan', name: '高歡', aliases: ['賀六渾'],
    dynasty: '東魏', role: '東魏權臣 · 北齊神武帝（追尊）',
    bio: '一名賀六渾，渤海蓨人。北魏末起兵，先依爾朱榮，後據信都自立；爾朱氏滅後控制東魏朝政，永熙三年（534）立孝靜帝遷都於鄴，與西魏宇文泰東西對峙，為北齊政權奠基者。武定五年（547）卒於晉陽，其子高洋建北齊後追尊為神武帝。',
    related: ['gaoyang', 'yuwentai', 'xingshao', 'weishou', 'wenzisheng', 'weidaoxun']
  },
  {
    id: 'gaoyang', name: '高洋', aliases: ['高子進'],
    dynasty: '北朝齊', role: '北齊文宣帝（550—559 在位）',
    bio: '字子進，高歡次子，北齊開國皇帝。東魏時封齊王，武定八年（550）代東魏受禪，建國號齊，都鄴，改元天保。在位初任用楊愔等整頓政務，與西魏、北周屢戰；後期酗酒暴虐，天保十年（559）卒，年三十四。好文學，嘗命魏收撰《魏書》。',
    related: ['gaohuan', 'weishou', 'xingshao', 'yangyin']
  },
  {
    id: 'wenzisheng', name: '溫子昇', aliases: ['溫鵬舉'],
    dynasty: '北魏 · 東魏', role: '北魏東魏文學家 · 「北地三才」之一',
    bio: '字鵬舉，濟陰冤句人。北魏末、東魏文學家，與邢劭、魏收並稱「北地三才」，又稱「溫邢魏」。少好學，文章清婉，為高歡所重，官至大將軍府諮議參軍。武定五年（547）為高澄所疑，下獄餓死。',
    related: ['xingshao', 'weishou', 'gaohuan', 'gaoyang']
  },
  {
    id: 'weizijian', name: '魏子建', aliases: [],
    dynasty: '北魏', role: '北魏官員 · 魏收之父',
    bio: '鉅鹿下曲陽人，出鉅鹿魏氏，魏收之父。仕北魏，歷官清要，雅有文才。其子魏收少機警，博涉群書，屬文敏捷，正承家學。',
    related: ['weishou', 'xingshao', 'gaoyang']
  },
  {
    id: 'weidaoxun', name: '韋道遜', aliases: [],
    dynasty: '北朝齊', role: '北齊文人',
    bio: '北齊文人，曾與鄴下文士往還。生平事蹟散見《北齊書·文苑傳》及《藝文類聚》所收詩作；邢劭有《齊韋道遜晚春宴詩》，記其晚春設宴、文士賦詩之事，可見其與邢劭、魏收等北齊文壇人物交往。',
    related: ['xingshao', 'weishou', 'wenzisheng']
  },
  {
    id: 'yangyong', name: '楊勇', aliases: [],
    dynasty: '隋', role: '隋文帝長子 · 房陵王',
    bio: '隋文帝楊堅長子。開皇元年（581）立為皇太子，性寬厚，率意任情，晚年漸失文帝與獨孤皇后歡心。開皇二十年（600）被廢為庶人，仁壽四年（604）為楊廣矯詔賜死，追封房陵王。',
    related: ['suiwendi', 'suiyangdi', 'gaojiong', 'yangsu']
  }
);

/* 為已有人物卡補上詩人生平關聯、新關係與生平條目 */
(function () {
  const fix = {
    xingshao: {
      id: 'xingshao', name: '邢劭', aliases: ['邢子才'],
      dynasty: '北朝齊', role: '北齊文學家 · 與魏收並稱「邢魏」 · 「北地三才」之一',
      bio: '字子才，河間鄚人。少而好學，雅有文才，年未二十名動衣冠。仕北魏、東魏、北齊，歷中書侍郎、國子祭酒、中書監，官至太常卿，為北朝後期文壇領袖。與魏收並稱「邢魏」，又與溫子昇、魏收並稱「北地三才」。其詩多樂府擬作與宴遊酬唱，《思公子》《冬日傷志篇》《三日華林園公宴詩》等見於《樂府詩集》《藝文類聚》；盧思道少時曾師事之。約卒於北齊後主武平初，年七十餘。',
      poetId: 'xingshao', related: ['weishou', 'lusidao', 'wenzisheng', 'gaohuan', 'gaoyang', 'xuedaoheng', 'weidaoxun']
    },
    weishou: {
      id: 'weishou', name: '魏收', aliases: ['魏伯起', '佛助'],
      dynasty: '北朝齊', role: '北齊史學家 · 文學家 · 《魏書》撰者',
      bio: '字伯起，小字佛助，鉅鹿下曲陽人。少機警，博涉群書，與邢劭並稱「邢魏」，同為北齊文壇領袖。歷北魏、東魏、北齊三朝，官至中書令、尚書右僕射、太子少傅。天保二年（551）奉詔撰《魏書》一百三十卷，書成後因褒貶不公，時稱「穢史」。工詩善文，樂府小詩《棹歌行》《挾琴歌》《喜雨詩》皆清麗可誦。武平三年（572）卒，年六十六，諡文貞。',
      poetId: 'weishou', related: ['xingshao', 'lusidao', 'wenzisheng', 'gaohuan', 'gaoyang', 'weizijian', 'weidaoxun', 'xuedaoheng']
    },
    chenxuanwen: {
      id: 'chenxuanwen', name: '陳暄', aliases: [],
      dynasty: '南朝陳', role: '陳後主時文士 · 「狎客」之一 · 陳慶之幼子',
      bio: '一作陳暄，義興國山人，梁名將陳慶之幼子。學無師受，屬文敏捷，辭采俊逸，性通脫任誕。仕梁入陳，官至司農卿。陳後主居東宮時引為學士，即位後遷通直散騎常侍，與江總、孔範等號為「狎客」，日夕陪侍後庭遊宴，作豔詩唱和。有《洛陽道》《長安道》《紫騮馬》等樂府擬作存世，約卒於陳末。',
      poetId: 'chenxuanwen', related: ['chenqingzhi', 'chenshubao', 'jiangzong', 'kongfan', 'zhanglihua', 'zhangzhengjian', 'xuling']
    },
    suiyangdi: {
      id: 'suiyangdi', name: '隋煬帝', aliases: ['楊廣', '阿摐'],
      dynasty: '隋', role: '隋朝第二代皇帝（604—618 在位） · 詩人',
      bio: '名楊廣，隋文帝次子。開皇元年（581）封晉王，開皇八年（588）任行軍元帥統軍伐陳，次年平陳入建康。開皇十年（590）為揚州總管，鎮江都十年；開皇二十年（600）奪太子位，仁壽四年（604）即位，改元大業。在位時營東都、開運河、北巡突厥、經營西域、三徵高麗，徭役繁重，天下騷動；大業十四年（618）江都兵變中被縊殺，年五十，隋亡。好文學，善屬文，存《春江花月夜》《飲馬長城窟行》《野望》《夏日臨江詩》等詩，詩風清麗而時有雄闊之氣。',
      poetId: 'suiyangdi', related: ['suiwendi', 'yangsu', 'gaojiong', 'xuedaoheng', 'chenshubao', 'yangyong', 'jiangzong']
    }
  };
  Object.keys(fix).forEach(id => {
    const i = PERSONS.findIndex(p => p.id === id);
    if (i >= 0) PERSONS[i] = fix[id]; else PERSONS.push(fix[id]);
  });
  /* 給既有人物卡追加新關係 */
  const addRel = {
    xielingyun: ['xiehuilian'],
    liangyuandi: ['shenjiong', 'wangji'],
    xietiao: ['wangji', 'xiehuilian'],
    shenyue: ['wangji', 'xiehuilian'],
    wangrong: ['wangji', 'xiehuilian'],
    yujianwu: ['zhangzhengjian'],
    xuling: ['zhangzhengjian', 'shenjiong'],
    jiangzong: ['zhangzhengjian', 'shenjiong'],
    kongfan: ['zhangzhengjian'],
    chenshubao: ['zhangzhengjian'],
    yangyin: ['gaoyang', 'weidaoxun'],
    xuchi: ['zhangzhengjian'],
    chenwendi: ['shenjiong'],
    xiehongwei: ['xiehuilian', 'xiefangming'],
    lusidao: ['wenzisheng', 'weidaoxun'],
    xuedaoheng: ['weishou', 'xingshao'],
    yuwentai: ['gaohuan'],
    wangsengda: ['wangsengyou']
  };
  Object.keys(addRel).forEach(id => {
    const p = PERSONS.find(x => x.id === id);
    if (!p) return;
    p.related = p.related || [];
    addRel[id].forEach(r => { if (!p.related.includes(r)) p.related.push(r); });
  });
})();

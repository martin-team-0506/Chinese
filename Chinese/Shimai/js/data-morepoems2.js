/* 詩脈 · 新收錄詩人的名句入口與人物卡
   POEM_SOURCES：把新增作品的名句、篇名接入知識圖譜，正文裡點到即可彈出完整解讀
   PERSONS：為六位新詩人及與其生平密切相關的歷史人物建檔 */

Object.assign(POEM_SOURCES, {
  /* --- 張九齡 --- */
  '望月懷遠': { work: 'wangyuehuaiyuan' },
  '海上生明月，天涯共此時': { work: 'wangyuehuaiyuan' },
  '滅燭憐光滿，披衣覺露滋': { work: 'wangyuehuaiyuan' },
  '不堪盈手贈，還寢夢佳期': { work: 'wangyuehuaiyuan' },
  '感遇十二首': { work: 'ganyu1' },
  '蘭葉春葳蕤，桂華秋皎潔': { work: 'ganyu1' },
  '草木有本心，何求美人折': { work: 'ganyu1' },
  '江南有丹橘，經冬猶綠林': { work: 'ganyu7' },
  '豈伊地氣暖，自有歲寒心': { work: 'ganyu7' },
  '徒言樹桃李，此木豈無陰': { work: 'ganyu7' },
  '湖口望廬山瀑布水': { work: 'hukoupubu' },
  '萬丈紅泉落，迢迢半紫氛': { work: 'hukoupubu' },
  '日照虹霓似，天清風雨聞': { work: 'hukoupubu' },
  '靈山多秀色，空水共氤氳': { work: 'hukoupubu' },
  /* --- 溫庭筠 --- */
  '菩薩蠻': { work: 'pusaman_wen' },
  '小山重疊金明滅，鬢雲欲度香腮雪': { work: 'pusaman_wen' },
  '照花前後鏡，花面交相映': { work: 'pusaman_wen' },
  '新帖繡羅襦，雙雙金鷓鴣': { work: 'pusaman_wen' },
  '商山早行': { work: 'shangshanxing' },
  '晨起動徵鐸，客行悲故鄉': { work: 'shangshanxing' },
  '雞聲茅店月，人跡板橋霜': { work: 'shangshanxing' },
  '因思杜陵夢，鳧雁滿回塘': { work: 'shangshanxing' },
  '望江南·梳洗罷': { work: 'wangjiangnan_wen' },
  '梳洗罷，獨倚望江樓': { work: 'wangjiangnan_wen' },
  '過盡千帆皆不是，斜暉脈脈水悠悠': { work: 'wangjiangnan_wen' },
  '腸斷白蘋洲': { work: 'wangjiangnan_wen' },
  '更漏子': { work: 'genglouzi' },
  '玉爐香，紅蠟淚，偏照畫堂秋思': { work: 'genglouzi' },
  '梧桐樹，三更雨，不道離情正苦': { work: 'genglouzi' },
  '一葉葉，一聲聲，空階滴到明': { work: 'genglouzi' },
  /* --- 韋莊 --- */
  '菩薩蠻·人人盡說江南好': { work: 'pusaman_wei' },
  '人人盡說江南好，遊人只合江南老': { work: 'pusaman_wei' },
  '春水碧於天，畫船聽雨眠': { work: 'pusaman_wei' },
  '未老莫還鄉，還鄉須斷腸': { work: 'pusaman_wei' },
  '臺城': { work: 'taicheng' },
  '江雨霏霏江草齊，六朝如夢鳥空啼': { work: 'taicheng' },
  '無情最是臺城柳，依舊煙籠十里堤': { work: 'taicheng' },
  '思帝鄉': { work: 'sidixiang' },
  '春日遊，杏花吹滿頭': { work: 'sidixiang' },
  '妾擬將身嫁與，一生休': { work: 'sidixiang' },
  '縱被無情棄，不能羞': { work: 'sidixiang' },
  '女冠子': { work: 'nvguanzi' },
  '四月十七，正是去年今日，別君時': { work: 'nvguanzi' },
  '忍淚佯低面，含羞半斂眉': { work: 'nvguanzi' },
  '除卻天邊月，沒人知': { work: 'nvguanzi' },
  /* --- 黃庭堅 --- */
  '登快閣': { work: 'dengkuaige' },
  '痴兒了卻公家事，快閣東西倚晚晴': { work: 'dengkuaige' },
  '落木千山天遠大，澄江一道月分明': { work: 'dengkuaige' },
  '萬里歸船弄長笛，此心吾與白鷗盟': { work: 'dengkuaige' },
  '寄黃幾復': { work: 'jihuangjifu' },
  '我居北海君南海，寄雁傳書謝不能': { work: 'jihuangjifu' },
  '桃李春風一杯酒，江湖夜雨十年燈': { work: 'jihuangjifu' },
  '想見讀書頭已白，隔溪猿哭瘴溪藤': { work: 'jihuangjifu' },
  '清平樂·春歸何處': { work: 'qingpingyue_huang' },
  '春歸何處？寂寞無行路': { work: 'qingpingyue_huang' },
  '若有人知春去處，喚取歸來同住': { work: 'qingpingyue_huang' },
  '百囀無人能解，因風飛過薔薇': { work: 'qingpingyue_huang' },
  '鄂州南樓書事': { work: 'ezhounanlou' },
  '四顧山光接水光，憑欄十里芰荷香': { work: 'ezhounanlou' },
  '清風明月無人管，並作南樓一味涼': { work: 'ezhounanlou' },
  /* --- 賀鑄 --- */
  '青玉案': { work: 'qingyuan_hezhu' },
  '青玉案·凌波不過橫塘路': { work: 'qingyuan_hezhu' },
  '凌波不過橫塘路，但目送、芳塵去': { work: 'qingyuan_hezhu' },
  '試問閒愁都幾許？一川菸草，滿城風絮，梅子黃時雨': { work: 'qingyuan_hezhu' },
  '鷓鴣天': { work: 'zhegutian_hezhu' },
  '鷓鴣天·重過閶門萬事非': { work: 'zhegutian_hezhu' },
  '重過閶門萬事非，同來何事不同歸': { work: 'zhegutian_hezhu' },
  '梧桐半死清霜後，頭白鴛鴦失伴飛': { work: 'zhegutian_hezhu' },
  '空床臥聽南窗雨，誰復挑燈夜補衣': { work: 'zhegutian_hezhu' },
  '六州歌頭': { work: 'liuzhouge' },
  '少年俠氣，交結五都雄': { work: 'liuzhouge' },
  '立談中，死生同。一諾千金重': { work: 'liuzhouge' },
  '不請長纓，系取天驕種，劍吼西風': { work: 'liuzhouge' },
  /* --- 楊萬里 --- */
  '小池': { work: 'xiaochi' },
  '泉眼無聲惜細流，樹陰照水愛晴柔': { work: 'xiaochi' },
  '小荷才露尖尖角，早有蜻蜓立上頭': { work: 'xiaochi' },
  '曉出淨慈寺送林子方': { work: 'xiaochujingcisi' },
  '畢竟西湖六月中，風光不與四時同': { work: 'xiaochujingcisi' },
  '接天蓮葉無窮碧，映日荷花別樣紅': { work: 'xiaochujingcisi' },
  '宿新市徐公店': { work: 'suxinshixugongdian' },
  '籬落疏疏一徑深，樹頭新綠未成陰': { work: 'suxinshixugongdian' },
  '兒童急走追黃蝶，飛入菜花無處尋': { work: 'suxinshixugongdian' },
  '閒居初夏午睡起': { work: 'xianjuchuxiawushuiqi' },
  '梅子留痠軟齒牙，芭蕉分綠與窗紗': { work: 'xianjuchuxiawushuiqi' },
  '日長睡起無情思，閒看兒童捉柳花': { work: 'xianjuchuxiawushuiqi' },
  '過鬆源晨炊漆公店': { work: 'guosongyuan' },
  '莫言下嶺便無難，賺得行人錯喜歡': { work: 'guosongyuan' },
  '正入萬山圈子裡，一山放出一山攔': { work: 'guosongyuan' }
});

PERSONS.push(
  {
    id: 'zhangjiuling', name: '張九齡', aliases: ['張子壽', '曲江公', '張文獻'],
    dynasty: '唐', role: '開元名相 · 詩人', poetId: 'zhangjiuling',
    bio: '字子壽，韶州曲江人。開元二十一年拜相，是開元盛世最後一位賢相。因不附李林甫而罷相，貶荊州長史。詩風清淡和雅，脫盡六朝鉛華，《望月懷遠》《感遇》開盛唐先聲。',
    related: ['zhangyue', 'lilinfu', 'xuanzong', 'wangwei', 'menghaoran']
  },
  {
    id: 'wentingyun', name: '溫庭筠', aliases: ['溫岐', '溫飛卿', '溫八叉'],
    dynasty: '唐', role: '詩人 · 詞人 · 花間鼻祖', poetId: 'wentingyun',
    bio: '本名岐，字飛卿，太原祁縣人。才思敏捷，八叉手成八韻，屢試不第，官止隋縣尉、方城尉。詩與李商隱並稱「溫李」，詞為《花間集》之首，被尊為花間詞派鼻祖。',
    related: ['weizhuang', 'lishangyin', 'linghutao', 'dumu']
  },
  {
    id: 'weizhuang', name: '韋莊', aliases: ['韋端己', '秦婦吟秀才'],
    dynasty: '唐', role: '詩人 · 詞人 · 前蜀宰相', poetId: 'weizhuang',
    bio: '字端己，京兆杜陵人，韋應物四世孫。年近六十才中進士，後入蜀為王建掌書記，前蜀開國任宰相。詞與溫庭筠並稱「溫韋」，王國維評其詞「骨秀」；早年長詩《秦婦吟》名動天下。',
    related: ['wentingyun', 'weiyingwu']
  },
  {
    id: 'huangtingjian', name: '黃庭堅', aliases: ['黃魯直', '山谷道人', '涪翁'],
    dynasty: '北宋', role: '詩人 · 書法家 · 江西詩派宗祖', poetId: 'huangtingjian',
    bio: '字魯直，號山谷道人，洪州分寧人。治平四年進士，蘇門四學士之一，與蘇軾並稱「蘇黃」，江西詩派開創者。詩風瘦硬奇崛而法度森嚴，書法為宋四家之一。晚年兩遭貶謫，卒於宜州。',
    related: ['sushi', 'qinguan', 'hezhu', 'zhoubangyan']
  },
  {
    id: 'hezhu', name: '賀鑄', aliases: ['賀方回', '賀梅子', '慶湖遺老'],
    dynasty: '北宋', role: '詞人 · 藏書家', poetId: 'hezhu',
    bio: '字方回，自號慶湖遺老，衛州共城人。宋太祖賀皇后族孫。以恩蔭入仕，做了二十多年低級武官，後經蘇軾等舉薦改入文資。詞兼豪放與婉約，因「梅子黃時雨」得名「賀梅子」。',
    related: ['sushi', 'huangtingjian']
  },
  {
    id: 'yangwanli', name: '楊萬里', aliases: ['楊廷秀', '誠齋先生'],
    dynasty: '南宋', role: '詩人 · 政治家', poetId: 'yangwanli',
    bio: '字廷秀，號誠齋，吉州吉水人。紹興二十四年進士，官至秘書少監、寶謨閣直學士。與陸游、范成大、尤袤並稱「中興四大詩人」，自成活潑自然的「誠齋體」。晚年忤韓侂冑，憂憤而卒，諡文節。',
    related: ['luyou', 'hanzhuozhou', 'zhuxi', 'linzifang', 'zhangjun']
  },
  {
    id: 'zhangyue', name: '張說', aliases: ['張燕公'],
    dynasty: '唐', role: '宰相 · 文學家', related: ['zhangjiuling', 'xuanzong'],
    bio: '字道濟，洛陽人。歷仕武后、中宗、睿宗、玄宗四朝，三度為相，封燕國公。主持文治，與許國公蘇頲並稱「燕許大手筆」。開元十年任相時引張九齡為中書舍人，後張說罷相，張九齡亦受牽連外放。'
  },
  {
    id: 'lilinfu', name: '李林甫', aliases: ['李哥奴'],
    dynasty: '唐', role: '宰相', related: ['zhangjiuling', 'anlushan', 'xuanzong'],
    bio: '唐玄宗朝宰相，出身宗室。口蜜腹劍，專權十九年，排斥賢能，張九齡即因其排擠而罷相。他死後安祿山失去制約，未久即有安史之亂。'
  },
  {
    id: 'linghutao', name: '令狐綯', aliases: ['令狐子直'],
    dynasty: '唐', role: '宰相', related: ['wentingyun', 'linghuchu'],
    bio: '字子直，令狐楚之子。宣宗朝宰相。溫庭筠少年時出入其門下，傳說令狐綯曾請溫庭筠代作《菩薩蠻》進獻宣宗，囑其勿洩，溫庭筠卻告於人，二人由此疏遠。'
  },
  {
    id: 'zhangjun', name: '張浚', aliases: ['張德遠', '紫巖先生'],
    dynasty: '南宋', role: '名將 · 宰相', related: ['yangwanli', 'luyou'],
    bio: '字德遠，漢州綿竹人。南宋主戰派名臣，屢次主持北伐，官至宰相，封魏國公。因符離之敗被貶永州，時任零陵縣丞的楊萬里前往拜見，張浚勉以「正心誠意」之學，楊萬里遂以「誠齋」名書室。'
  },
  {
    id: 'huangjifu', name: '黃幾復', aliases: ['黃介'],
    dynasty: '北宋', role: '官員 · 黃庭堅摯友', related: ['huangtingjian'],
    bio: '名介，字幾復，黃庭堅的少年同窗。為人清廉有才，長期任地方官，元豐年間知廣州四會縣，後官至朝奉郎。黃庭堅有《寄黃幾復》「桃李春風一杯酒，江湖夜雨十年燈」贈之。'
  },
  {
    id: 'linzifang', name: '林子方', aliases: ['林枅'],
    dynasty: '南宋', role: '官員 · 楊萬里友人', related: ['yangwanli'],
    bio: '名枅，字子方，福建莆田人。曾官秘書省，與楊萬里同朝為官。淳熙十四年出知福州，楊萬里清晨送至西湖淨慈寺，寫下《曉出淨慈寺送林子方》。'
  }
);

/* 詩脈 · 第六批詩人的名句入口與人物卡
   POEM_SOURCES：把新增作品的名句、篇名接入知識圖譜，正文裡點到即可彈出完整解讀
   PERSONS：為八位新詩人及與其生平密切相關的歷史人物建檔 */

Object.assign(POEM_SOURCES, {
  /* --- 王翰 --- */
  '涼州詞': { work: 'liangzhouci1' },
  '涼州詞二首': { work: 'liangzhouci1' },
  '葡萄美酒夜光杯，欲飲琵琶馬上催': { work: 'liangzhouci1' },
  '醉臥沙場君莫笑，古來征戰幾人回': { work: 'liangzhouci1' },
  '秦中花鳥已應闌，塞外風沙猶自寒': { work: 'liangzhouci2' },
  '夜聽胡笳折楊柳，教人意氣憶長安': { work: 'liangzhouci2' },
  '飲馬長城窟行': { work: 'yinmachangcheng' },
  '壯士揮戈回白日，單于濺血染朱輪': { work: 'yinmachangcheng' },
  '無罪見誅功不賞，孤魂流落此城邊': { work: 'yinmachangcheng' },
  '秦王築城何太愚，天實亡秦非北胡': { work: 'yinmachangcheng' },

  /* --- 李頎 --- */
  '古從軍行': { work: 'gucongjunxing' },
  '白日登山望烽火，黃昏飲馬傍交河': { work: 'gucongjunxing' },
  '野雲萬里無城郭，雨雪紛紛連大漠': { work: 'gucongjunxing' },
  '胡雁哀鳴夜夜飛，胡兒眼淚雙雙落': { work: 'gucongjunxing' },
  '年年戰骨埋荒外，空見蒲桃入漢家': { work: 'gucongjunxing' },
  '送陳章甫': { work: 'songchenzhangfu' },
  '陳侯立身何坦蕩，虯鬚虎眉仍大顙': { work: 'songchenzhangfu' },
  '腹中貯書一萬卷，不肯低頭在草莽': { work: 'songchenzhangfu' },
  '醉臥不知白日暮，有時空望孤雲高': { work: 'songchenzhangfu' },
  '送魏萬之京': { work: 'songweiwanzhijing' },
  '朝聞遊子唱離歌，昨夜微霜初渡河': { work: 'songweiwanzhijing' },
  '鴻雁不堪愁裡聽，雲山況是客中過': { work: 'songweiwanzhijing' },
  '關城樹色催寒近，御苑砧聲向晚多': { work: 'songweiwanzhijing' },
  '莫見長安行樂處，空令歲月易蹉跎': { work: 'songweiwanzhijing' },
  '聽安萬善吹觱篥歌': { work: 'tinganwanshan' },
  '南山截竹為觱篥，此樂本自龜茲出': { work: 'tinganwanshan' },
  '枯桑老柏寒颼飀，九雛鳴鳳亂啾啾': { work: 'tinganwanshan' },
  '龍吟虎嘯一時發，萬籟百泉相與秋': { work: 'tinganwanshan' },
  '歲夜高堂列明燭，美酒一杯聲一曲': { work: 'tinganwanshan' },
  '琴歌': { work: 'qinge' },
  '月照城頭烏半飛，霜悽萬樹風入衣': { work: 'qinge' },
  '一聲已動物皆靜，四座無言星欲稀': { work: 'qinge' },

  /* --- 常建 --- */
  '塞下曲': { work: 'saixiaqu' },
  '天涯靜處無征戰，兵氣銷為日月光': { work: 'saixiaqu' },
  '題破山寺後禪院': { work: 'tuposhansi' },
  '清晨入古寺，初日照高林': { work: 'tuposhansi' },
  '曲徑通幽處，禪房花木深': { work: 'tuposhansi' },
  '山光悅鳥性，潭影空人心': { work: 'tuposhansi' },
  '萬籟此都寂，但餘鐘磬音': { work: 'tuposhansi' },
  '宿王昌齡隱居': { work: 'suwangchangling' },
  '清溪深不測，隱處唯孤雲': { work: 'suwangchangling' },
  '松際露微月，清光猶為君': { work: 'suwangchangling' },
  '茅亭宿花影，藥院滋苔紋': { work: 'suwangchangling' },
  '三日尋李九莊': { work: 'sanrixunlijiu' },
  '雨歇楊林東渡頭，永和三日蕩輕舟': { work: 'sanrixunlijiu' },
  '故人家在桃花岸，直到門前溪水流': { work: 'sanrixunlijiu' },

  /* --- 崔護 --- */
  '題都城南莊': { work: 'tiduchengnanzhuang' },
  '去年今日此門中，人面桃花相映紅': { work: 'tiduchengnanzhuang' },
  '人面不知何處去，桃花依舊笑春風': { work: 'tiduchengnanzhuang' },
  '人面桃花': { work: 'tiduchengnanzhuang' },

  /* --- 李紳 --- */
  '憫農': { work: 'minnong2' },
  '憫農二首': { work: 'minnong1' },
  '春種一粒粟，秋收萬顆子': { work: 'minnong1' },
  '四海無閒田，農夫猶餓死': { work: 'minnong1' },
  '鋤禾日當午，汗滴禾下土': { work: 'minnong2' },
  '誰知盤中餐，粒粒皆辛苦': { work: 'minnong2' },

  /* --- 羅隱 --- */
  '蜂': { work: 'feng' },
  '不論平地與山尖，無限風光盡被佔': { work: 'feng' },
  '採得百花成蜜後，為誰辛苦為誰甜': { work: 'feng' },
  '自遣': { work: 'zixian' },
  '今朝有酒今朝醉，明日愁來明日愁': { work: 'zixian' },
  '西施': { work: 'xishi' },
  '家國興亡自有時，吳人何苦怨西施': { work: 'xishi' },
  '西施若解傾吳國，越國亡來又是誰': { work: 'xishi' },
  '雪': { work: 'xue' },
  '盡道豐年瑞，豐年事若何': { work: 'xue' },
  '長安有貧者，為瑞不宜多': { work: 'xue' },

  /* --- 杜荀鶴 --- */
  '小松': { work: 'xiaosong' },
  '自小刺頭深草裡，而今漸覺出蓬蒿': { work: 'xiaosong' },
  '時人不識凌雲木，直待凌雲始道高': { work: 'xiaosong' },
  '春宮怨': { work: 'chungongyuan' },
  '早被嬋娟誤，欲妝臨鏡慵': { work: 'chungongyuan' },
  '承恩不在貌，教妾若為容': { work: 'chungongyuan' },
  '風暖鳥聲碎，日高花影重': { work: 'chungongyuan' },
  '山中寡婦': { work: 'shanzhongguafu' },
  '夫因兵死守蓬茅，麻苧衣衫鬢髮焦': { work: 'shanzhongguafu' },
  '桑柘廢來猶納稅，田園荒後尚徵苗': { work: 'shanzhongguafu' },
  '時挑野菜和根煮，旋斫生柴帶葉燒': { work: 'shanzhongguafu' },
  '任是深山更深處，也應無計避徵徭': { work: 'shanzhongguafu' },
  '再經胡城縣': { work: 'zaijinghuchengxian' },
  '去歲曾經此縣城，縣民無口不冤聲': { work: 'zaijinghuchengxian' },
  '今來縣宰加朱紱，便是生靈血染成': { work: 'zaijinghuchengxian' },

  /* --- 馮延巳 --- */
  '鵲踏枝': { work: 'quedazhi1' },
  '誰道閒情拋擲久': { work: 'quedazhi1' },
  '日日花前常病酒，不辭鏡裡朱顏瘦': { work: 'quedazhi1' },
  '獨立小橋風滿袖，平林新月人歸後': { work: 'quedazhi1' },
  '幾日行雲何處去': { work: 'quedazhi2' },
  '百草千花寒食路，香車系在誰家樹': { work: 'quedazhi2' },
  '淚眼倚樓頻獨語': { work: 'quedazhi2' },
  '撩亂春愁如柳絮，依依夢裡無尋處': { work: 'quedazhi2' },
  '謁金門': { work: 'yemenjinfeng' },
  '風乍起，吹皺一池春水': { work: 'yemenjinfeng' },
  '閒引鴛鴦香徑裡，手挼紅杏蕊': { work: 'yemenjinfeng' },
  '終日望君君不至，舉頭聞鵲喜': { work: 'yemenjinfeng' },
  '長命女': { work: 'changmingnv' },
  '春日宴，綠酒一杯歌一遍': { work: 'changmingnv' },
  '一願郎君千歲，二願妾身常健': { work: 'changmingnv' },
  '三願如同樑上燕，歲歲長相見': { work: 'changmingnv' },
  '南鄉子': { work: 'nanxiangzi_feng' },
  '細雨溼流光，芳草年年與恨長': { work: 'nanxiangzi_feng' },
  '煙鎖鳳樓無限事，茫茫': { work: 'nanxiangzi_feng' },
  '魂夢任悠揚，睡起楊花滿繡床': { work: 'nanxiangzi_feng' },
  '負你殘春淚幾行': { work: 'nanxiangzi_feng' }
});

PERSONS.push(
  {
    id: 'wanghan', name: '王翰', aliases: ['王子羽'],
    dynasty: '唐', role: '盛唐邊塞詩人', poetId: 'wanghan',
    bio: '字子羽，幷州晉陽人。景雲元年進士，官至駕部員外郎；受宰相張說賞識，張說罷相後屢遭外貶，終於道州司馬。性豪放不羈，喜縱酒遊獵，詩風壯麗，以《涼州詞二首》名傳千古，杜甫有「王翰願卜鄰」之句。',
    related: ['zhangyue', 'dufu', 'wangzhihuan', 'wangchangling']
  },
  {
    id: 'liqi', name: '李頎', aliases: ['李新鄉'],
    dynasty: '唐', role: '盛唐詩人 · 七言歌行名家', poetId: 'liqi',
    bio: '趙郡人（一說東川）。開元二十三年進士，官新鄉尉，久不升遷，晚年辭官隱居潁陽。與王維、高適、王昌齡、岑參等交遊。詩擅七言歌行，邊塞詩、音樂詩、贈別詩皆有名篇，代表作《古從軍行》《送陳章甫》《聽安萬善吹觱篥歌》。',
    related: ['wangwei', 'gaoshi', 'wangchangling', 'cencan', 'weiwan', 'chenzhangfu']
  },
  {
    id: 'changjian', name: '常建', aliases: ['常盱眙'],
    dynasty: '唐', role: '盛唐山水詩人', poetId: 'changjian',
    bio: '長安人。開元十五年與王昌齡同榜進士，曾任盱眙尉，仕途失意，後隱居鄂州武昌西山。詩以山水、邊塞為長，風格清遠幽深。殷璠《河嶽英靈集》列其為全集第一，稱其「旨遠興僻」；《題破山寺後禪院》「曲徑通幽處，禪房花木深」傳誦千古。',
    related: ['wangchangling', 'wangwei', 'menghaoran', 'yinfan']
  },
  {
    id: 'cuihu', name: '崔護', aliases: ['崔殷功'],
    dynasty: '唐', role: '中唐詩人', poetId: 'cuihu',
    bio: '字殷功，博陵人。貞元十二年進士及第，官至嶺南節度使。《全唐詩》存其詩六首，以《題都城南莊》最著名。「人面桃花相映紅」的名句與《本事詩》所載愛情傳奇，使他與這首詩一同流傳千年。',
    related: ['mengqi', 'hanyu']
  },
  {
    id: 'lishen', name: '李紳', aliases: ['李公垂', '趙國公'],
    dynasty: '唐', role: '中唐詩人 · 宰相 · 新樂府倡導者', poetId: 'lishen',
    bio: '字公垂，生於湖州烏程，祖籍亳州譙縣。元和元年進士，穆宗朝入翰林，與李德裕、元稹並稱「三俊」；武宗朝拜相，封趙國公，後出為淮南節度使。與元白共倡新樂府，作《樂府新題》二十首（已佚），《憫農二首》傳誦千古。',
    related: ['yuanzhen', 'baijuyi', 'lideyu']
  },
  {
    id: 'luoyin', name: '羅隱', aliases: ['羅橫', '羅昭諫', '羅給事'],
    dynasty: '唐', role: '晚唐詩人 · 諷刺文學家', poetId: 'luoyin',
    bio: '本名橫，字昭諫，杭州新城人。十舉進士不第，遂改名隱。後入錢鏐幕府，歷任錢塘令、給事中，世稱「羅給事」。詩風犀利淺近，多諷刺憤激之作；《讒書》被魯迅稱為「幾乎全部是抗爭和憤激之談」。《蜂》《自遣》《西施》傳誦至今。',
    related: ['qianliu', 'weizhuang', 'zhuwen']
  },
  {
    id: 'duxunhe', name: '杜荀鶴', aliases: ['杜彥之', '九華山人'],
    dynasty: '唐', role: '晚唐現實主義詩人', poetId: 'duxunhe',
    bio: '字彥之，號九華山人，池州石埭人。出身寒微，苦吟成癖，累舉不第二十餘年，大順二年（891）四十六歲方登進士第。後依宣州田頵，又投朱溫，授翰林學士、主客員外郎，未久即卒。詩多寫民生疾苦，語言淺近，有《唐風集》。',
    related: ['tianjun', 'zhuwen']
  },
  {
    id: 'fengyansi', name: '馮延巳', aliases: ['馮延嗣', '馮正中'],
    dynasty: '五代', role: '南唐詞人 · 宰相', poetId: 'fengyansi',
    bio: '一名延嗣，字正中，廣陵人。南唐中主李璟為太子時引為掌書記，李璟即位後官至同平章事，三度拜相又三度罷相。有《陽春集》，存詞百餘首，詞風閒雅深婉，王國維稱其「堂廡特大，開北宋一代風氣」。',
    related: ['lijing', 'liyu', 'yanshu', 'ouyangxiu']
  },
  {
    id: 'mengqi', name: '孟棨', aliases: ['孟啟'],
    dynasty: '唐', role: '文學家 · 《本事詩》作者', related: ['cuihu'],
    bio: '字國中，唐代人。編撰《本事詩》一卷，專記詩人軼事與詩歌創作背景，保存了崔護「人面桃花」等許多唐代詩歌的本事，是研究唐詩的重要筆記文獻。'
  },
  {
    id: 'yinfan', name: '殷璠', aliases: ['殷丹陽'],
    dynasty: '唐', role: '詩選家 · 《河嶽英靈集》編者', related: ['changjian'],
    bio: '潤州曲阿人，唐代詩選家。編選盛唐詩人二十四人詩作，成《河嶽英靈集》，以「興象」「風骨」論詩，把常建列於全書首位，並評其「其旨遠，其興僻」，是盛唐詩歌最重要的選本之一。'
  },
  {
    id: 'weiwan', name: '魏萬', aliases: ['魏顥', '王屋山人'], related: ['liqi', 'libai'],
    dynasty: '唐', role: '詩人 · 李頎友人',
    bio: '號王屋山人，唐代青年詩人。性喜遊歷，曾千里追訪李白，兩人結為忘年交，魏萬編成《李翰林集》。西行入京時，李頎作《送魏萬之京》相送，勸其莫在長安行樂處虛度光陰。'
  },
  {
    id: 'chenzhangfu', name: '陳章甫', aliases: ['陳太常'], related: ['liqi'],
    dynasty: '唐', role: '開元名士 · 太常博士',
    bio: '唐代名士，博學多才，性倜儻不羈，曾登進士第，官至太常博士，後罷官歸鄉。其貌虯鬚虎眉、大顙，李頎《送陳章甫》稱其「腹中貯書一萬卷，不肯低頭在草莽」。'
  },
  {
    id: 'qianliu', name: '錢鏐', aliases: ['錢婆留', '吳越武肅王'], related: ['luoyin'],
    dynasty: '五代', role: '吳越國建立者',
    bio: '字具美，杭州臨安人。唐末據有兩浙，封吳越王，保境安民、興修水利。羅隱晚年入其幕府，任錢塘令、給事中，錢鏐對其頗為禮重。'
  },
  {
    id: 'tianjun', name: '田頵', aliases: ['田德臣'], related: ['duxunhe', 'zhuwen'],
    dynasty: '唐', role: '唐末宣州節度使',
    bio: '唐末武將，據有宣州一帶，後為寧國軍節度使。杜荀鶴進士及第後曾入其幕府為從事。天覆三年（903）田頵舉兵爭戰失利敗死，杜荀鶴遂轉投朱溫。'
  },
  {
    id: 'lijing', name: '李璟', aliases: ['南唐中主', '李伯玉'], related: ['fengyansi', 'liyu'],
    dynasty: '五代', role: '南唐中主 · 詞人',
    bio: '字伯玉，南唐烈祖李昪長子，廟號元宗，世稱南唐中主。愛好文學，與馮延巳等詞人唱和，有「小樓吹徹玉笙寒」等名句。曾戲問馮延巳「吹皺一池春水，干卿底事」，傳為詞壇佳話。'
  },
  {
    id: 'lideyu', name: '李德裕', aliases: ['李崖州', '李文饒'], related: ['lishen', 'yuanzhen'],
    dynasty: '唐', role: '中唐政治家 · 宰相',
    bio: '字文饒，趙郡人。歷仕憲宗至宣宗數朝，武宗朝為相，主持會昌中興，後世與李紳、元稹並稱「三俊」。與李紳同屬牛李黨爭中的李黨，二人政治立場相近。'
  },
  {
    id: 'zhuwen', name: '朱溫', aliases: ['朱全忠', '梁太祖'], related: ['duxunhe', 'luoyin'],
    dynasty: '五代', role: '後梁開國皇帝',
    bio: '宋州碭山人，本名溫，唐僖宗賜名全忠。唐末最大的軍閥，天祐四年（907）篡唐建立後梁。杜荀鶴晚年投其幕府，被表薦為翰林學士；相傳羅隱曾勸錢鏐舉兵討伐朱溫，錢鏐不從。'
  }
);

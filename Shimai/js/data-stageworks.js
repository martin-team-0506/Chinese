/* 詩脈 · 節點作品掛載補丁
   時間線正文裡引用了詩句、或提到《篇名》，卻沒有把該作品掛到節點 works 的情況，
   在這裡統一補上，讓每個節點下面都能直接點「進入詩文閱讀」，而不是隻能點正文裡的詩句。
   鍵：poetId → 'year|title' → 作品 id 數組；只補正文確實引用到的作品。 */
const STAGE_WORK_LINKS = {
  sushi: {
    '1077|徐州抗洪': ['dingfengbo'],
    '1091|輾轉州郡，風雲再變': ['nanhaiwuweng'],
    '1094|貶惠州，嶺南歲月': ['huizhouyijue', 'liuruting'],
    '1097|再貶儋州，天涯海角': ['nanhaiwuweng', 'biehainan'],
    '1101|北歸病逝，一生如夢': ['dingfengbo']
  },

  libai: {
    '720|初出蜀，干謁無功': ['shangliyong'],
    '725|仗劍去國，辭親遠遊': ['dujingmensongbie'],
    '742|奉詔入京，供奉翰林': ['nanlingbieertong', 'qingpingtiao1'],
    '762|病逝當塗，落幕': ['jiangjinjiu']
  },

  dufu: {
    '744|洛陽遇李白': ['chunriyilibai', 'jilishierbai'],
    '755|安史之亂，盛世崩塌': ['yonghuaiwubaizi', 'chunwang'],
    '759|棄官入蜀，一路流民': ['xinanli', 'tongguanli', 'shihaoli', 'xinhunbie', 'chuilaobie', 'wujiabie'],
    '760|成都草堂，片刻安寧': ['chunyexiyu'],
    '762|聞官軍收河南河北': ['wenguanjun'],
    '765|離蜀漂泊，天地沙鷗': ['wangyue', 'qiuxing1']
  },

  xinqiji: {
    '1181|閒居帶湖，稼軒居士': ['xijiangyue_huangsha']
  },

  hanyu: {
    '795|三上宰相書，無人理會': ['mashuo']
  },

  liuzongyuan: {
    '803|監察御史，與韓愈同僚': ['bushezheshuo'],
    '805|永貞革新，一夜傾覆': ['xiaoshitanji'],
    '806|永州十年，山水之間': ['zhongshuguotuotuo']
  },

  ouyangxiu: {
    '1071|反對新法，致仕潁州': ['qiushengfu']
  },

  suxun: {
    '1066|禮成而卒，嘉祐集傳': ['liuguolun', 'guanzhonglun', 'mingerzishuo']
  },

  wanganshi: {
    '1042|進士第四，初入仕途': ['mingfeiqu1']
  },

  quyuan: {
    '前340|生於秭歸，帝高陽之苗裔': ['lisao'],
    '約前310|任左徒、三閭大夫': ['lisao'],
    '約前300|信而見疑，忠而被謗': ['lisao'],
    '約前294|放逐江南，行吟澤畔': ['yufu'],
    '約前278以後|風騷並稱，與日月爭光': ['lisao']
  },

  caocao: {
    '約220以後|建安風骨，三曹之首': ['haolixing', 'duangexing', 'guancanghai']
  },

  taoyuanming: {
    '約365|生於柴桑，名門之後': ['wuliusheng'],
    '約399|入桓玄幕，亂世浮沉': ['yinjiu'],
    '405|彭澤令，不為五斗米折腰': ['guiqulaixi'],
    '約406|歸園田居，復得返自然': ['guiyuantianju3'],
    '420|劉裕代晉，隱者不出': ['yongjingke', 'dushanhaijing1'],
    '約427以後|蘇軾和陶，田園詩宗': ['yinjiu']
  },

  wangwei: {
    '701|生於蒲州，名出維摩詰': ['jiuyuejiuri'],
    '約730|妻亡不續，孤居三十年': ['zhuliguan'],
    '約741|得輞川別業，半官半隱': ['zhuliguan'],
    '760|復官至尚書右丞': ['zhongnanbieye'],
    '約761以後|詩中有畫，王孟並稱': ['xiangsi', 'songyuaner', 'shizhisai', 'shanjuqiuming', 'luzhai', 'zhuliguan']
  },

  menghaoran: {
    '728|四十遊長安，進士不第': ['suimuguinanshan'],
    '約733|贈張九齡，欲濟無舟楫': ['wangdongtinghu'],
    '約739|歸襄陽，王昌齡來訪': ['suimuguinanshan'],
    '約740以後|王孟並稱，清淡一脈': ['chunxiao', 'suijiandejiang', 'guogurenzhuang']
  },

  wangchangling: {
    '約756以後|七絕聖手，詩家夫子': ['chusa', 'furonglou', 'congjunxing']
  },

  gaoshi: {
    '約731|北遊燕趙，欲入軍幕': ['yingzhouge'],
    '765|卒，諡忠': ['yangexing', 'biedongda'],
    '約765以後|高岑並稱，邊塞雙峰': ['yangexing', 'biedongda']
  },

  cencan: {
    '749|初入安西幕，逢入京使': ['fengrujingshi', 'qizhongzuo'],
    '754|再入北庭，白雪歌': ['zoumachuanxing'],
    '756|鳳翔行在，補闕薦引': ['xingjunjiuri'],
    '770|卒於成都，高岑並稱': ['baixuege', 'fengrujingshi', 'xingjunjiuri']
  },

  cuihao: {
    '約720|早期閨情，輕薄之評': ['changganqu1'],
    '約730|太僕寺丞，京曹閒職': ['changganqu1', 'huanghelou'],
    '約740|長干曲，民歌口吻': ['changganqu1', 'huanghelou'],
    '約748|李白擱筆的傳說': ['huanghelou'],
    '754|卒，存詩四十餘首': ['changganqu1', 'huanghelou'],
    '約754以後|唐七律第一之爭': ['huanghelou']
  },

  zhangruoxu: {
    '約660|生於揚州，生平幾無記載': ['chunjianghuayueye'],
    '約675|江南文風，少年習詩': ['chunjianghuayueye', 'daidaguiemenghuan'],
    '約695|出任兗州兵曹': ['chunjianghuayueye'],
    '約700|舊題新寫，長篇歌行成形': ['chunjianghuayueye'],
    '約710|詩傳兩京，選本未收': ['chunjianghuayueye'],
    '約715|代答閨夢還，僅存另一首': ['daidaguiemenghuan', 'chunjianghuayueye']
  },

  hezhizhang: {
    '約675|少以文詞知名，兼善草隸': ['yongliuhezhi'],
    '744|請度為道士，賜鑑湖一曲': ['huixiangoushu2', 'yongliuhezhi'],
    '744|回鄉偶書，詠柳': ['huixiangoushu2'],
    '約762以後|四明狂客，盛唐先聲': ['huixiangoushu2', 'yongliuhezhi']
  },

  baijuyi: {
    '約790|苦讀應舉，口舌成瘡': ['fudegubai'],
    '806|制舉登科，作長恨歌': ['changhenge'],
    '約811|丁憂居渭村，寫田間': ['guanyimai'],
    '約839|編白氏長慶集，分詩四類': ['changhenge', 'pipaxing'],
    '約846以後|元白、長慶體與東亞傳播': ['changhenge', 'pipaxing']
  },

  dumu: {
    '約837|宣州判官，江南詠史': ['epanggongfu'],
    '850|入為司勳員外郎，修國史': ['shanxing', 'epanggongfu'],
    '約852以後|小李杜，七絕與史論': ['epanggongfu', 'boqinhuai', 'chibi', 'shanxing']
  },

  lishangyin: {
    '838|入王茂元幕，娶其女': ['yeyujibei'],
    '約842|丁母憂，閒居永樂學道': ['jinse'],
    '858|罷歸鄭州，病卒': ['dengleyouyuan'],
    '約858以後|一篇錦瑟解人難': ['jinse', 'wuti', 'dengleyouyuan']
  },

  liqingzhao: {
    '約1099|少女詞名，點絳唇與如夢令': ['rumengling_changji', 'dianjiangchun'],
    '1129|明誠病逝建康': ['yijianmei'],
    '約1150|聲聲慢，尋尋覓覓': ['yijianmei'],
    '約1155以後|婉約詞宗，易安體': ['xiarijueju']
  },

  luyou: {
    '約1144|娶唐琬，沈園之恨': ['chaitoufeng', 'shenyuan1'],
    '1163|隆興初賜進士出身，力主北伐': ['shufen', 'guanshanyue'],
    '約1167|閒居山陰，遊山西村': ['busuanziyongmei'],
    '1172|南鄭幕府，鐵馬秋風大散關': ['shufen'],
    '約1210以後|九千首詩，劍南氣魄': ['youshanxicun', 'busuanziyongmei']
  },

  liuyong: {
    '約1005|應試落第，鶴沖天': ['hechongtian'],
    '約1035|曉峰鹽場，煮海歌': ['zhuhaige']
  },

  fanzhongyan: {
    '1052|徙潁州，卒于徐州': ['yueyanglouji']
  },

  liyu: {
    '964|大周后卒，誄文千言': ['xiangjianhuan'],
    '975|金陵城破，肉袒出降': ['pozhenzi_liyu'],
    '約980以後|詞中之帝，南唐一脈': ['xiangjianhuan']
  },

  liuyuxi: {
    '約789|吳興從皎然、靈澈學詩': ['wuyixiang'],
    '約806|朗州十年，竹枝與天論': ['zhuzhici1', 'qiuci1'],
    '815|玄都觀桃花，再貶連州': ['xuanduguan', 'loushiming'],
    '827|再遊玄都觀，主客郎中': ['zaiyouxuanduguan'],
    '約831|蘇州賑災，政績最後': ['chouletian'],
    '836|太子賓客分司東都': ['loushiming', 'wuyixiang', 'chouleitian']
  },

  wangbo: {
    '650|生於絳州龍門，王通之孫': ['tengwanggexu'],
    '約667|入沛王府，任修撰': ['tengwanggexu'],
    '675|洪州滕王閣，一序驚天下': ['tengwanggexu'],
    '676|渡海省父，驚悸而卒': ['tengwanggexu'],
    '約680以後|四傑之首，唐音先聲': ['songdufu', 'tengwanggexu']
  },

  chenziang: {
    '約686|北征突厥，感遇初成': ['ganyu2'],
    '692|丁繼母憂，解官歸蜀': ['ganyu2'],
    '695|擢右拾遺，建言益切': ['dengyouzhoutai'],
    '約710以後|唐音開山，風骨之祖': ['ganyu2', 'dengyouzhoutai']
  },

  wangzhihuan: {
    '約725|漫遊河朔，交高適王昌齡': ['dengguanque', 'liangzhouci', 'yanci'],
    '約730|旗亭畫壁，一場詩壇傳說': ['liangzhouci'],
    '742|卒於文安任所': ['liangzhouci'],
    '約742以後|六首存世，兩首不朽': ['dengguanque', 'liangzhouci']
  },

  lihe: {
    '約808|長安困居，詩風奇崛': ['lipingkonghouyin']
  },

  weiyingwu: {
    '約788|蘇州刺史，世稱韋蘇州': ['jilidan'],
    '約791|罷郡寓居，貧而自適': ['chuzhouxijian'],
    '約792以後|王孟韋柳，淡遠一脈': ['chuzhouxijian']
  },

  zhangji: {
    '約740|漫遊中原，以詩干謁': ['fengqiaoyebo'],
    '約758|往來吳越，登臨寄興': ['changmenjishi'],
    '約775|江南酬唱，詩名漸穩': ['fengqiaoyebo'],
    '約780以後|寒山寺因詩而興': ['fengqiaoyebo']
  },

  mengjiao: {
    '796|貞元十二年進士及第': ['dengkehou'],
    '約803|不事曹務，辭官而去': ['youziyin'],
    '約814以後|郊寒島瘦，遊子吟千古': ['youziyin']
  },

  wentianxiang: {
    '1276|皋亭被執，鎮江脫走': ['yangzijiang'],
    '1283|柴市就義，衣帶絕筆': ['yidaijuebi', 'guolingdingyang', 'zhengqige']
  },

  gongzizhen: {
    '1792|生於杭州，外祖段玉裁': ['jihaizashi220'],
    '約1832|沉淪下僚，禮部主事': ['jihaizashi220'],
    '1839|辭官南歸，己亥雜詩': ['jihaizashi220'],
    '1840|丹陽講席，憂時未已': ['jihaizashi220'],
    '約1841以後|不拘一格降人才': ['jihaizashi220', 'jihaizashi']
  },

  yuqian: {
    '約1440|兩袖清風，不饋權要': ['rujingshi'],
    '1457|奪門之變，被殺西市': ['shihuiyin'],
    '約1500以後|要留清白在人間': ['shihuiyin', 'rujingshi']
  },

  wangmian: {
    '約1359以後|清氣滿乾坤': ['momei']
  },

  zhengxie: {
    '1746|調知濰縣，畫竹寄意': ['weixianhuazhu'],
    '約1766以後|一枝一葉總關情': ['zhushi']
  },

  qinguan: {
    '1085|元豐八年登第，蔡州教授': ['queqiaoxian'],
    '1094|紹聖黨禍，貶處州': ['qianqiushui'],
    '約1096|郴州旅舍，霧失樓臺': ['tashaxing_chenzhou']
  },

  zhoubangyan: {
    '約1116|出守真定、順昌': ['lanlingwang_liu'],
    '1121|卒，清真一脈': ['sumuzhe']
  },

  yuanzhen: {
    '約809|娶韋叢，旋賦遣悲懷': ['qianbeihuai2', 'qianbeihuai3'],
    '815|通州司馬，通江唱和': ['wenletian'],
    '831|暴卒武昌，元白之終': ['lisisi']
  },

  liuchangqing: {
    '約757|長洲尉、海鹽令，初下獄': ['xinnianzuo'],
    '約770|監察御史、轉運判官': ['changshaguojiayi'],
    '約777|吳仲孺誣奏，再貶睦州': ['fengxue_suzhuren'],
    '約789|卒於江南，大曆之音': ['fengxue_suzhuren', 'songlingche', 'changshaguojiayi']
  },

  nalanxingde: {
    '1676|成進士，授三等侍衛': ['changxiangsi_nalan'],
    '1677|盧氏病逝，悼亡之痛': ['huanxisha_shuinian', 'jinlüqu_wangfu'],
    '約1685以後|北宋以來，一人而已': ['mulanhu', 'changxiangsi_nalan']
  },

  mazhiyuan: {
    '約1321以後|秋思之祖，天涯共讀': ['tianjingsha_qiusi']
  },

  zhangyanghao: {
    '約1330以後|興，百姓苦；亡，百姓苦': ['shanpoyang_tongguan']
  },

  zhuxi: {
    '1153|同安主簿，逃禪歸儒': ['guanshuyougan2']
  },

  zengji: {
    '1162|孝宗即位，以通奉大夫致仕': ['sanqudaozhong'],
    '1166|卒，諡文清': ['yujuwuxing', 'sanqudaozhong']
  },

  songlian: {
    '1310|生於浦江，字景濂': ['songdongyangmashengxu'],
    '1377|洪武十年致仕': ['songdongyangmashengxu'],
    '1381|卒於夔州，追諡文憲': ['songdongyangmashengxu']
  },

  zhangdai: {
    '約1610|紈絝少年，十二好': ['jinshanyexi'],
    '約1650|陶庵夢憶，以夢存國': ['huxintingkanxue', 'xihuqiyueban'],
    '約1689|卒，明文第一': ['huxintingkanxue', 'xihuqiyueban']
  },

  guiyouguang: {
    '1507|生於崑山，號震川': ['xiangjixuanzhi'],
    '1571|卒於京師，明文第一': ['xiangjixuanzhi']
  },

  tangxianzu: {
    '約1565|從羅汝芳、徐良傅學': ['mudantingjitici'],
    '1598|玉茗堂，牡丹亭成': ['mudantingjitici'],
    '1616|卒，與莎翁同年': ['mudantingyouyuan', 'mudantingjitici']
  },

  wangpan: {
    '約1505|正德初，河上官船': ['chaotianziyonglaba'],
    '約1520|野菜譜，以備荒年': ['chaotianziyonglaba']
  },

  guanhanqing: {
    '約1300|卒，雜劇班頭': ['gundixiuqiu', 'doueyuan', 'yizhihuabufolao']
  },

  wangshifu: {
    '約1280|棄官歸隱，混跡勾欄': ['bieqing']
  },

  jiangkui: {
    '約1187|石湖詠梅，暗香疏影': ['guochuihong'],
    '約1221|卒葬西馬塍，周姜並稱': ['yangzhouman']
  }
};

Object.keys(STAGE_WORK_LINKS).forEach(id => {
  const p = POETS.find(x => x.id === id);
  if (!p) return;
  const map = STAGE_WORK_LINKS[id];
  p.stages.forEach(s => {
    const add = (map[s.year + '|' + s.title] || []).filter(w => WORKS[w] && !(s.works || []).includes(w));
    if (add.length) s.works = (s.works || []).concat(add);
  });
});

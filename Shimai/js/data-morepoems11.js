/* 詩脈 · 第十四批詩人的名句入口與人物卡
   POEM_SOURCES：把新增作品的名句、篇名接入知識圖譜，正文裡點到即可彈出完整解讀
   PERSONS：為八位新詩人及與其生平密切相關的歷史人物建檔 */

Object.assign(POEM_SOURCES, {
  '月賦': { work: 'xiezhuang_yuefu' },
  '洞庭始波，木葉微脫': { work: 'xiezhuang_yuefu' },
  '升清質之悠悠，降澄輝之藹藹': { work: 'xiezhuang_yuefu' },
  '美人邁兮音塵闕，隔千里兮共明月': { work: 'xiezhuang_yuefu' },
  '臨風嘆兮將焉歇，川路長兮不可越': { work: 'xiezhuang_yuefu' },
  '月既沒兮露欲晞，歲方晏兮無與歸': { work: 'xiezhuang_yuefu' },
  '遊豫章西觀洪崖井詩': { work: 'xiezhuang_hongyajing' },
  '林遠炎天隔，山深白日虧': { work: 'xiezhuang_hongyajing' },
  '遊陰騰鵠嶺，飛清起鳳池': { work: 'xiezhuang_hongyajing' },
  '隱曖松霞被，容與澗煙移': { work: 'xiezhuang_hongyajing' },
  '將遂丘中性，結駕終在斯': { work: 'xiezhuang_hongyajing' },
  '北宅秘園詩': { work: 'xiezhuang_beizhai' },
  '微風清幽幌，餘日照青林': { work: 'xiezhuang_beizhai' },
  '收光漸窗歇，窮園自荒深': { work: 'xiezhuang_beizhai' },
  '綠池翻素景，秋槐響寒音': { work: 'xiezhuang_beizhai' },
  '伊人儻同愛，弦酒共棲尋': { work: 'xiezhuang_beizhai' },
  '巫山高': { work: 'wangrong_wushangao' },
  '想象巫山高，薄暮陽臺曲': { work: 'wangrong_wushangao' },
  '煙霞乍舒捲，蘅芳時斷續': { work: 'wangrong_wushangao' },
  '彼美如可期，寤言紛在矚': { work: 'wangrong_wushangao' },
  '憮然坐相思，秋風下庭綠': { work: 'wangrong_wushangao' },
  '臨高臺': { work: 'wangrong_lingaotai' },
  '遊人欲騁望，積步上高臺': { work: 'wangrong_lingaotai' },
  '井蓮當夏吐，窗桂逐秋開': { work: 'wangrong_lingaotai' },
  '花飛低不入，鳥散遠時來': { work: 'wangrong_lingaotai' },
  '還看雲棟影，含月共徘徊': { work: 'wangrong_lingaotai' },
  '江皋曲': { work: 'wangrong_jianggao' },
  '林斷山更續，洲盡江復開': { work: 'wangrong_jianggao' },
  '雲峰帝鄉起，水源桐柏來': { work: 'wangrong_jianggao' },
  '王融古意詩二首·其一': { work: 'wangrong_guyi' },
  '遊禽暮知反，行人獨未歸': { work: 'wangrong_guyi' },
  '坐銷芳草氣，空度明月輝': { work: 'wangrong_guyi' },
  '巫山彩雲沒，淇上綠條稀': { work: 'wangrong_guyi' },
  '待君竟不至，秋雁雙雙飛': { work: 'wangrong_guyi' },
  '亂後行經吳郵亭詩': { work: 'yujianwu_wuyouting' },
  '郵亭一回望，風塵千里昏': { work: 'yujianwu_wuyouting' },
  '青袍異春草，白馬即吳門': { work: 'yujianwu_wuyouting' },
  '輦道同關塞，王城似太原': { work: 'yujianwu_wuyouting' },
  '泣血悲東走，橫戈念北奔': { work: 'yujianwu_wuyouting' },
  '人事今如此，天道共誰論': { work: 'yujianwu_wuyouting' },
  '奉使江州舟中七夕': { work: 'yujianwu_qixi' },
  '九江逢七夕，初弦值早秋': { work: 'yujianwu_qixi' },
  '天河來映水，織女欲攀舟': { work: 'yujianwu_qixi' },
  '漢使俱為客，星槎共逐流': { work: 'yujianwu_qixi' },
  '莫言相送浦，不及穿針樓': { work: 'yujianwu_qixi' },
  '詠舞': { work: 'yujianwu_wuwu' },
  '低身鏘玉佩，舉袖拂羅衣': { work: 'yujianwu_wuwu' },
  '對簷疑燕起，映雪似花飛': { work: 'yujianwu_wuwu' },
  '被執作詩一首': { work: 'yujianwu_beizhi' },
  '發與年俱暮，愁將罪共深': { work: 'yujianwu_beizhi' },
  '聊持轉風燭，暫映廣陵琴': { work: 'yujianwu_beizhi' },
  '關山月二首·其一': { work: 'xuling_guanshanyue' },
  '關山三五月，客子憶秦川': { work: 'xuling_guanshanyue' },
  '思婦高樓上，當窗應未眠': { work: 'xuling_guanshanyue' },
  '星旗映疏勒，雲陣上祁連': { work: 'xuling_guanshanyue' },
  '戰氣今如此，從軍復幾年': { work: 'xuling_guanshanyue' },
  '折楊柳': { work: 'xuling_zheyangliu' },
  '嫋嫋河堤樹，依依魏主營': { work: 'xuling_zheyangliu' },
  '江陵有舊曲，洛下作新聲': { work: 'xuling_zheyangliu' },
  '妾對長楊苑，君登高柳城': { work: 'xuling_zheyangliu' },
  '春還應共見，蕩子太無情': { work: 'xuling_zheyangliu' },
  '烏棲曲二首·其二': { work: 'xuling_wuqiqu' },
  '繡帳羅帷隱燈燭，一夜千年猶不足': { work: 'xuling_wuqiqu' },
  '唯憎無賴汝南雞，天河未落猶爭啼': { work: 'xuling_wuqiqu' },
  '別毛永嘉': { work: 'xuling_biemaoyongjia' },
  '願子厲風規，歸來振羽儀': { work: 'xuling_biemaoyongjia' },
  '嗟予今老病，此別空長離': { work: 'xuling_biemaoyongjia' },
  '白馬君來哭，黃泉我詎知': { work: 'xuling_biemaoyongjia' },
  '徒勞脫寶劍，空掛隴頭枝': { work: 'xuling_biemaoyongjia' },
  '閨怨篇': { work: 'jiangzong_guiyuan' },
  '寂寂青樓大道邊，紛紛白雪綺窗前': { work: 'jiangzong_guiyuan' },
  '池上鴛鴦不獨自，帳中蘇合還空然': { work: 'jiangzong_guiyuan' },
  '屏風有意障明月，燈火無情照獨眠': { work: 'jiangzong_guiyuan' },
  '願君關山及早度，念妾桃李片時妍': { work: 'jiangzong_guiyuan' },
  '於長安歸還揚州九月九日行薇山亭賦韻': { work: 'jiangzong_weishanting' },
  '心逐南雲逝，形隨北雁來': { work: 'jiangzong_weishanting' },
  '故鄉籬下菊，今日幾花開': { work: 'jiangzong_weishanting' },
  '遇長安使寄裴尚書': { work: 'jiangzong_yuchangan' },
  '傳聞合浦葉，遠向洛陽飛': { work: 'jiangzong_yuchangan' },
  '北風尚嘶馬，南冠獨不歸': { work: 'jiangzong_yuchangan' },
  '秋蓬失處所，春草屢芳菲': { work: 'jiangzong_yuchangan' },
  '太息關山月，風塵客子衣': { work: 'jiangzong_yuchangan' },
  '南還尋草市宅': { work: 'jiangzong_nanxun' },
  '紅顏辭鞏洛，白首入轘轅': { work: 'jiangzong_nanxun' },
  '徑毀悲求仲，林殘憶巨源': { work: 'jiangzong_nanxun' },
  '見桐猶識井，看柳尚知門': { work: 'jiangzong_nanxun' },
  '無人訪語默，何處敘寒溫': { work: 'jiangzong_nanxun' },
  '百年獨如此，傷心豈復論': { work: 'jiangzong_nanxun' },
  '從軍行': { work: 'lusidao_congjunxing' },
  '朔方烽火照甘泉，長安飛將出祁連': { work: 'lusidao_congjunxing' },
  '天涯一去無窮已，薊門迢遞三千里': { work: 'lusidao_congjunxing' },
  '庭中奇樹已堪攀，塞外徵人殊未還': { work: 'lusidao_congjunxing' },
  '長風蕭蕭渡水來，歸雁連連映天沒': { work: 'lusidao_congjunxing' },
  '單于渭橋今已拜，將軍何處覓功名': { work: 'lusidao_congjunxing' },
  '聽鳴蟬篇': { work: 'lusidao_tingmingchan' },
  '聽鳴蟬，此聽悲無極': { work: 'lusidao_tingmingchan' },
  '暫聽別人心即斷，才聞客子淚先垂': { work: 'lusidao_tingmingchan' },
  '富貴功名本多豫，繁華輕薄盡無憂': { work: 'lusidao_tingmingchan' },
  '歸去來，青山下': { work: 'lusidao_tingmingchan' },
  '終成獨校子云書，何如還驅少遊馬': { work: 'lusidao_tingmingchan' },
  '上巳禊飲詩': { work: 'lusidao_shangsi' },
  '山泉好風日，城市厭囂塵': { work: 'lusidao_shangsi' },
  '聊持一樽酒，共尋千里春': { work: 'lusidao_shangsi' },
  '餘光下幽桂，夕吹舞青蘋': { work: 'lusidao_shangsi' },
  '何言出關後，重有入林人': { work: 'lusidao_shangsi' },
  '人日思歸': { work: 'xuedaoheng_renri' },
  '入春才七日，離家已二年': { work: 'xuedaoheng_renri' },
  '人歸落雁後，思發在花前': { work: 'xuedaoheng_renri' },
  '昔昔鹽': { work: 'xuedaoheng_xixiyan' },
  '關山別蕩子，風月守空閨': { work: 'xuedaoheng_xixiyan' },
  '暗牖懸蛛網，空梁落燕泥': { work: 'xuedaoheng_xixiyan' },
  '前年過代北，今歲往遼西': { work: 'xuedaoheng_xixiyan' },
  '一去無消息，那能惜馬蹄': { work: 'xuedaoheng_xixiyan' },
  '薛道衡出塞二首·其一': { work: 'xuedaoheng_chusai' },
  '高秋白露團，上將出長安': { work: 'xuedaoheng_chusai' },
  '轉蓬隨馬足，飛霜落劍端': { work: 'xuedaoheng_chusai' },
  '受降今更築，燕然已重刊': { work: 'xuedaoheng_chusai' },
  '還嗤傅介子，辛苦刺樓蘭': { work: 'xuedaoheng_chusai' },
  '渡北河': { work: 'xuedaoheng_dubeihe' },
  '連旌映漵浦，疊鼓拂沙洲': { work: 'xuedaoheng_dubeihe' },
  '桃花長新浪，竹箭下奔流': { work: 'xuedaoheng_dubeihe' },
  '劍拔蛟將出，驂驚黿欲浮': { work: 'xuedaoheng_dubeihe' },
  '勿恨關河遠，且寬邊地愁': { work: 'xuedaoheng_dubeihe' },
  '楊素出塞二首·其一': { work: 'yangsu_chusai1' },
  '漠南胡未空，漢將復臨戎': { work: 'yangsu_chusai1' },
  '雲橫虎落陣，氣抱龍城虹': { work: 'yangsu_chusai1' },
  '橫行萬里外，胡運百年窮': { work: 'yangsu_chusai1' },
  '北風嘶朔馬，胡霜切塞鴻': { work: 'yangsu_chusai1' },
  '楊素出塞二首·其二': { work: 'yangsu_chusai2' },
  '漢虜未和親，憂國不憂身': { work: 'yangsu_chusai2' },
  '荒塞空千里，孤城絕四鄰': { work: 'yangsu_chusai2' },
  '交河明月夜，陰山苦霧辰': { work: 'yangsu_chusai2' },
  '薄暮邊聲起，空飛胡騎塵': { work: 'yangsu_chusai2' },
  '山齋獨坐贈薛內史二首·其一': { work: 'yangsu_shanzhai1' },
  '居山四望阻，風雲竟朝夕': { work: 'yangsu_shanzhai1' },
  '日出遠岫明，鳥散空林寂': { work: 'yangsu_shanzhai1' },
  '落花入戶飛，細草當階積': { work: 'yangsu_shanzhai1' },
  '桂酒徒盈樽，故人不在席': { work: 'yangsu_shanzhai1' },
  '山齋獨坐贈薛內史二首·其二': { work: 'yangsu_shanzhai2' },
  '巖壑澄清景，景清巖壑深': { work: 'yangsu_shanzhai2' },
  '白雲飛暮色，綠水激清音': { work: 'yangsu_shanzhai2' },
  '澗戶散餘彩，山窗凝宿陰': { work: 'yangsu_shanzhai2' },
  '寂寂幽山裡，誰知無悶心': { work: 'yangsu_shanzhai2' },
});

PERSONS.push(
  {
    id: 'xiezhuang', name: '謝莊', aliases: ['謝希逸'],
    dynasty: '南朝宋', role: '南朝宋文學家 · 辭賦家 · 《月賦》作者',
    bio: '字希逸，陳郡陽夏人，謝弘微之子。出身陳郡謝氏，七歲能屬文，歷仕宋文帝、孝武帝、前廢帝、明帝四朝，官至吏部尚書、光祿大夫。為文清麗典贍，所作《月賦》借曹植、王粲夜宴寫月下懷人，是六朝抒情小賦名篇；《宋孝武宣貴妃誄》亦為當時傳誦。詩善寫景，山水之作上承謝靈運，明人輯有《謝光祿集》。',
    poetId: 'xiezhuang', related: ['xiehongwei', 'xielingyun', 'baozhao', 'yanyanzhi', 'songxiaowudi', 'xietiao']
  },
  {
    id: 'jiangzong', name: '江總', aliases: ['江總持', '江令'],
    dynasty: '南朝陳 · 隋', role: '南朝陳文學家 · 陳後主時尚書令 · 「狎客」之首',
    bio: '字總持，濟陽考城人。七歲而孤，依外家撫養，晝夜苦讀家藏賜書數千卷。梁時起家武陵王府法曹參軍，官至太子中舍人；侯景之亂後避地會稽、流寓嶺南。陳文帝時徵還，累官至尚書令，世稱「江令」。後主時當權而不理政務，與陳暄、孔範等號為「狎客」，日夕遊宴後庭，作豔詩相唱和。其《閨怨篇》音節流轉，開唐人七言排律先聲。陳亡入隋，後放歸江南，卒於江都。',
    poetId: 'jiangzong', related: ['chenshubao', 'zhanglihua', 'chenxuanwen', 'kongfan', 'chenwendi', 'chenxuan', 'xuling']
  },
  {
    id: 'lusidao', name: '盧思道', aliases: ['盧子行'],
    dynasty: '北朝齊 · 隋', role: '北齊至隋文學家 · 隋詩先驅',
    bio: '字子行，范陽涿人。先仕北齊為給事黃門侍郎、待詔文林館，齊亡入北周，官至儀同三司；隋初官至散騎侍郎。少時發憤讀書，師事邢劭，才學兼著，與陽休之等修《集覽》。工詩善文，尤長七言歌行，《從軍行》《聽鳴蟬篇》氣骨高亢、鋪排開闊，下啟初唐七古；與薛道衡並稱隋詩大家，有《盧武陽集》輯本。',
    poetId: 'lusidao', related: ['xingshao', 'weishou', 'yangyin', 'xuedaoheng', 'suiwendi', 'yangsu']
  },
  {
    id: 'xuedaoheng', name: '薛道衡', aliases: ['薛玄卿'],
    dynasty: '隋', role: '隋代詩人 · 內史侍郎 · 司隸大夫',
    bio: '字玄卿，河東汾陰（今山西萬榮）人。少孤好學，初仕北齊為主客郎，接待陳使傅縡，唱和稱美南北；北齊亡入北周。隋文帝時官內史舍人、內史侍郎，曾出使陳，作《人日思歸》為江南傳誦。煬帝時官至司隸大夫，因論時政觸怒煬帝，被縊殺，年七十。詩風清婉而間有雄健，《昔昔鹽》「暗牖懸蛛網，空梁落燕泥」一聯傳為絕唱，與盧思道併為隋詩大家。',
    poetId: 'xuedaoheng', related: ['suiwendi', 'suiyangdi', 'fuzi', 'yangsu', 'lusidao', 'gaojiong']
  },
  {
    id: 'yangsu', name: '楊素', aliases: ['楊處道'],
    dynasty: '隋', role: '隋朝名將 · 權臣 · 詩人',
    bio: '字處道，弘農華陰（今陝西華陰）人。少有壯志，北周時以父功起家，從齊王宇文憲征戰。入隋後助楊堅建國有功，開皇九年為行軍元帥平陳，封越國公，後拜尚書右僕射，與高熲同掌朝政。曾成全樂昌公主與徐德言「破鏡重圓」之事，又助楊廣奪太子位。大業二年卒，諡景武，追封楚國公。其詩氣骨雄健，《出塞二首》《山齋獨坐贈薛內史詩》在隋詩中最見氣象。',
    poetId: 'yangsu', related: ['suiwendi', 'suiyangdi', 'gaojiong', 'xuedaoheng', 'lusidao', 'lechanggongzhu', 'xudeyan']
  },
  {
    id: 'xuchi', name: '徐摛', aliases: ['徐士秀'],
    dynasty: '南朝梁', role: '南朝梁文學家 · 宮體詩先聲 · 徐陵之父',
    bio: '字士秀，東海郯人。少好學，善屬文，初為梁武帝文學侍從，應答敏捷，深被賞識。後入晉安王蕭綱幕府，與庾肩吾同掌書記，陪蕭綱唱和，為宮體詩先聲。蕭綱立為太子後，徐摛為太子家令，官至左衛率、太子詹事。侯景之亂中卒，年七十八。其子徐陵為陳代文宗，父子並稱。',
    related: ['xuling', 'yujianwu', 'liangjiandi', 'liangwudi', 'xietiao']
  },
  {
    id: 'xiehongwei', name: '謝弘微', aliases: ['謝密'],
    dynasty: '南朝宋', role: '南朝宋名臣 · 謝莊之父',
    bio: '本名密，字弘微，陳郡陽夏人。幼孤，過繼從叔謝峻，義熙初襲封建昌縣侯。宋文帝時深受親任，與王華、王曇首、殷景仁、劉湛並稱「元嘉五臣」，官至侍中、右衛將軍。為人嚴正謹慎，掌機要而不洩言，家無餘財。子謝莊為南朝宋文學家，以《月賦》名世。',
    related: ['xiezhuang', 'xielingyun', 'songxiaowudi']
  },
  {
    id: 'wangsengda', name: '王僧達', aliases: [],
    dynasty: '南朝宋', role: '南朝宋文學家 · 王融之祖',
    bio: '琅邪臨沂人，王弘少子。少好學，善屬文，以才傲物。宋文帝時起家始興王文學，累遷中書令；孝武帝即位後官至護軍將軍，封寧陵縣侯。自負才地，屢與孝武帝爭言，大明二年（458）下獄賜死，年三十六。其孫王融為南齊永明體代表詩人。',
    related: ['wangrong', 'wangjian', 'songxiaowudi']
  },
  {
    id: 'wangjian', name: '王儉', aliases: ['王仲寶'],
    dynasty: '南齊', role: '南齊名相 · 目錄學家 · 文學家',
    bio: '字仲寶，琅邪臨沂人，王僧綽之子。少孤，襲爵豫寧侯。入齊官至侍中、尚書令，封南昌縣公，卒諡文憲。博通典籍，校勘秘閣藏書，撰《七志》，為南齊文壇領袖；曾識拔任昉、王融等後進。其子王暕，孫王褒皆以文名。',
    related: ['wangrong', 'wangbao', 'wangsengda', 'xiaoziliang']
  },
  {
    id: 'lechanggongzhu', name: '樂昌公主', aliases: [],
    dynasty: '南朝陳', role: '陳宣帝之女 · 「破鏡重圓」主人公',
    bio: '陳宣帝之女，陳後主之妹，封樂昌公主。才色冠絕，嫁太子舍人徐德言。陳亡之前，夫婦料不能相保，取銅鏡破為兩半，各執其一，約他日正月十五以半鏡相尋。陳亡後沒入越國公楊素家，徐德言持半鏡至長安，楊素感其舊情，召還公主並厚贈錢物，夫婦終得團聚。「破鏡重圓」典出於此。',
    related: ['xudeyan', 'yangsu', 'chenxuan', 'chenshubao']
  },
  {
    id: 'xudeyan', name: '徐德言', aliases: [],
    dynasty: '南朝陳', role: '陳朝太子舍人 · 樂昌公主之夫',
    bio: '南朝陳太子舍人，娶陳宣帝之女樂昌公主。陳亡前夕，見天下將亂，取銅鏡破為兩半，與公主各執其一，約以他日正月十五賣鏡於長安市。陳亡後公主沒入楊素府，德言依約入長安訪得賣鏡的老僕，題詩「鏡與人俱去，鏡歸人不歸。無復嫦娥影，空留明月輝」。楊素聞之感動，召還其妻並厚遺之。',
    related: ['lechanggongzhu', 'yangsu', 'chenshubao']
  },
  {
    id: 'suiwendi', name: '隋文帝', aliases: ['楊堅'],
    dynasty: '隋', role: '隋朝開國皇帝（581—604 在位）',
    bio: '姓楊名堅，弘農華陰人，隋朝開國皇帝。北周時襲隋國公，女為北周宣帝皇后；靜帝幼衝，總攬朝政。大定元年（581）受禪建隋，年號開皇、仁壽。開皇九年（589）滅陳，統一南北，結束近三百年分裂。在位時推行均田、整頓吏治、初創科舉，史稱「開皇之治」。晚年猜忌，廢太子楊勇，改立楊廣。',
    related: ['suiyangdi', 'gaojiong', 'yangsu', 'xuedaoheng', 'lusidao', 'chenshubao']
  },
  {
    id: 'suiyangdi', name: '隋煬帝', aliases: ['楊廣'],
    dynasty: '隋', role: '隋朝第二代皇帝（604—618 在位）· 詩人',
    bio: '名楊廣，隋文帝次子，封晉王，曾統軍平陳。開皇二十年（600）奪太子位，仁壽四年（604）即位，改元大業。在位時開鑿大運河、創設進士科、經營西域、三徵高麗，徭役繁重，天下騷動；大業十四年（618）江都兵變中被殺。好文學，善屬文，存《春江花月夜》《飲馬長城窟行》等詩，詩風清麗。',
    related: ['suiwendi', 'yangsu', 'gaojiong', 'xuedaoheng', 'chenshubao']
  },
  {
    id: 'gaojiong', name: '高熲', aliases: ['高昭玄'],
    dynasty: '隋', role: '隋朝名相 · 齊國公',
    bio: '字昭玄，一名敏，渤海蓨人。北周時入楊堅幕府，助其代周建隋；隋初任尚書左僕射，與楊素同掌朝政，主持修訂隋律，滅陳之役為元帥長史，以功封齊國公。因反對廢太子楊勇、改立楊廣為太子，漸失文帝信任；大業三年（607）被煬帝以「謗訕朝政」誅殺。',
    related: ['suiwendi', 'suiyangdi', 'yangsu', 'xuedaoheng']
  },
  {
    id: 'fuzi', name: '傅縡', aliases: ['傅宜事'],
    dynasty: '南朝陳', role: '南朝陳文士 · 秘書監',
    bio: '字宜事，北地靈州人。博涉文史，善屬文，仕陳官至秘書監、右衛將軍。曾出使北齊，與薛道衡唱和贈詩五十韻，南北稱美。陳後主時上書直諫，觸怒後主，下獄賜死，年五十四。其文辭采富麗，為陳末文壇名家。',
    related: ['xuedaoheng', 'chenshubao', 'jiangzong']
  },
  {
    id: 'kongfan', name: '孔範', aliases: [],
    dynasty: '南朝陳', role: '陳後主朝都官尚書 · 「狎客」之一',
    bio: '會稽山陰人。博涉書史，尤善五言詩。陳後主時為都官尚書，與江總、陳暄等並稱「狎客」，日夕陪侍後庭宴遊，作豔詩唱和，以諂媚得寵，排斥忠良。陳亡後被隋文帝流放邊郡。',
    related: ['chenshubao', 'jiangzong', 'chenxuanwen', 'zhanglihua']
  },
  {
    id: 'maoxi', name: '毛喜', aliases: ['毛伯武'],
    dynasty: '南朝陳', role: '陳宣帝朝重臣 · 尚書僕射',
    bio: '字伯武，滎陽陽武人。少孤好學，梁末入陳宣帝（時為始興王）幕府，參與謀議。入陳後累官至吏部尚書、尚書右僕射。陳宣帝崩，受遺輔政，為陳後主所忌，出為永嘉內史。徐陵晚年作《別毛永嘉》詩送其遠行。',
    related: ['xuling', 'chenxuan', 'chenshubao']
  },
  {
    id: 'chenbaxian', name: '陳霸先', aliases: ['陳武帝'],
    dynasty: '南朝陳', role: '陳朝開國皇帝 · 陳武帝',
    bio: '字興國，小字法生，吳興長城（今浙江長興）人。出身寒微，以軍功起家。梁末侯景之亂中起兵討賊，後襲殺王僧辯，控制梁朝。太平二年（557）受禪稱帝，國號陳，為陳朝開國皇帝，在位三年崩，諡武皇帝。',
    related: ['chenwendi', 'chenxuan', 'chenshubao', 'xuling']
  },
  {
    id: 'chenxuanwen', name: '陳暄', aliases: [],
    dynasty: '南朝陳', role: '陳後主時文士 · 「狎客」之一',
    bio: '陳後主時文士，以文辭進用，與江總、孔範等號為「狎客」，日夕陪侍後庭遊宴，作豔詩相唱和。其行事多附見於《陳書》江總、孔範諸傳，為陳末宮體豔詩風氣中的人物。',
    related: ['chenshubao', 'jiangzong', 'kongfan', 'zhanglihua']
  },
  {
    id: 'xiaozhaoye', name: '蕭昭業', aliases: ['鬱林王'],
    dynasty: '南朝齊', role: '南齊皇帝（493—494 在位）· 鬱林王',
    bio: '字法度，齊武帝蕭賾之孫，文惠太子蕭長懋之子。永明十一年（493）齊武帝崩，皇太孫蕭昭業即位，改元隆昌。荒嬉無度，在位一年即為蕭鸞所廢殺。王融謀立竟陵王蕭子良事敗，正在其即位之後，旋被下獄賜死。',
    related: ['wangrong', 'xiaoziliang', 'xiaoluan']
  },
  {
    id: 'xiaoluan', name: '蕭鸞', aliases: ['齊明帝'],
    dynasty: '南朝齊', role: '南齊皇帝（494—498 在位）· 齊明帝',
    bio: '字景棲，齊高帝蕭道成之侄，齊武帝族弟。初封西昌侯，曾為郢州刺史，鬱林王時掌兵權。隆昌元年（494）廢殺鬱林王，改立海陵王，旋即自立為帝，是為齊明帝，改元建武。在位時大殺高帝、武帝子孫。',
    related: ['xiaozhaoye', 'xiaoziliang', 'wangrong']
  },
  {
    id: 'xingshao', name: '邢劭', aliases: ['邢子才'],
    dynasty: '北朝齊', role: '北齊文學家 · 與魏收並稱「邢魏」',
    bio: '字子才，河間鄚人。少能屬文，為魏收所賞。仕北魏、東魏、北齊，官至太常卿、中書監，為北朝後期文壇領袖。文辭華贍，與魏收並稱「邢魏」；盧思道少時曾師事之。',
    related: ['weishou', 'lusidao']
  },
  {
    id: 'weishou', name: '魏收', aliases: ['魏伯起'],
    dynasty: '北朝齊', role: '北齊史學家 · 文學家 · 《魏書》撰者',
    bio: '字伯起，小字佛助，鉅鹿下曲陽人。北齊史學家、文學家。少機警，博涉群書，與邢劭並稱「邢魏」。奉命撰《魏書》一百三十卷，因敘事多有曲筆，時稱「穢史」。官至尚書右僕射，卒諡文貞。',
    related: ['xingshao', 'lusidao']
  },
  {
    id: 'yangyin', name: '楊愔', aliases: ['楊遵彥'],
    dynasty: '北朝齊', role: '東魏北齊大臣 · 尚書令',
    bio: '字遵彥，弘農華陰人，北魏名臣楊津之子。仕東魏、北齊，為高歡、高洋所親任，官至尚書令，封開封王。天保十年（560）文宣帝崩，受遺輔政，旋為常山王高演所殺。徐陵羈留北齊時，曾作《與楊遵彥書》寄之。',
    related: ['xuling', 'lusidao']
  },
  {
    id: 'yaocha', name: '姚察', aliases: ['姚伯審'],
    dynasty: '南朝陳 · 隋', role: '陳隋史學家 · 《梁書》《陳書》撰者',
    bio: '字伯審，吳興武康人。梁末避亂，入陳官至吏部尚書，與江總等交遊；陳亡入隋，為秘書丞，奉詔撰《梁書》《陳書》，未竟而卒，子姚思廉續成之。',
    related: ['jiangzong', 'chenshubao', 'xuling']
  }
);

/* 為已有人物卡補上詩人生平關聯與新關係 */
(function () {
  const fix = {
    wangrong: {
      id: 'wangrong', name: '王融', aliases: ['王元長'],
      dynasty: '南朝齊', role: '南朝齊文學家 · 竟陵八友之一 · 永明體代表',
      bio: '字元長，琅邪臨沂人，王僧達之孫。博涉有文才，舉秀才，為竟陵王蕭子良所親待，遷秘書丞，官至寧朔將軍。永明九年於芳林園禊宴作《三月三日曲水詩序》，名動一時；詩為永明體代表，與沈約、謝朓齊名，講究聲律對偶。永明十一年（493）謀立蕭子良事敗，下獄賜死，年二十七，有《王寧朔集》輯本。',
      poetId: 'wangrong', related: ['wangsengda', 'wangjian', 'xiaoziliang', 'shenyue', 'xietiao', 'fanyun', 'liangwudi', 'xiaozhaoye']
    },
    yujianwu: {
      id: 'yujianwu', name: '庾肩吾', aliases: ['庾子慎'],
      dynasty: '南朝梁', role: '南朝梁文學家 · 宮體詩代表 · 庾信之父',
      bio: '字子慎，南陽新野人，庾信之父。早年入晉安王蕭綱幕府，與徐摛同掌書記；蕭綱立為太子後為東宮學士，官至度支尚書。詩風綺麗精工，為宮體詩代表作家之一，與徐陵並稱「徐庾」。侯景之亂中曾被執，後歸江陵。另著《書品》，品評漢魏以來書家，是中國書法批評史上的名篇。',
      poetId: 'yujianwu', related: ['xuchi', 'xuling', 'liangjiandi', 'yuxin', 'liangwudi', 'liangyuandi']
    },
    xuling: {
      id: 'xuling', name: '徐陵', aliases: ['徐孝穆'],
      dynasty: '南朝梁 · 南朝陳', role: '南朝梁陳文學家 · 《玉臺新詠》編者',
      bio: '字孝穆，東海郯人，徐摛之子。早年隨父入晉安王蕭綱幕府，為東宮學士，與庾肩吾、庾信父子唱和，為宮體詩代表作家。梁末出使東魏被留北方多年；入陳後歷仕五朝，官至尚書令、太子少傅，朝廷大手筆多出其手。編《玉臺新詠》十卷，保存漢魏至梁詩歌，其中有《孔雀東南飛》最早文本。與庾信並稱「徐庾」，詩文綺豔而不失典重。',
      poetId: 'xuling', related: ['xuchi', 'yujianwu', 'yuxin', 'liangjiandi', 'yangyin', 'chenwendi', 'maoxi']
    }
  };
  Object.keys(fix).forEach(id => {
    const i = PERSONS.findIndex(p => p.id === id);
    if (i >= 0) PERSONS[i] = fix[id]; else PERSONS.push(fix[id]);
  });
})();

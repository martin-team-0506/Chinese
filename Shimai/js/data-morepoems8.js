/* 詩脈 · 第十一批詩人的名句入口與人物卡
   POEM_SOURCES：把新增作品的名句、篇名接入知識圖譜，正文裡點到即可彈出完整解讀
   PERSONS：為八位新詩人及與其生平密切相關的歷史人物建檔 */

Object.assign(POEM_SOURCES, {
  /* --- 關雎 --- */
  '關雎': { work: 'shijing_guanju' },
  '關關雎鳩，在河之洲': { work: 'shijing_guanju' },
  '窈窕淑女，君子好逑': { work: 'shijing_guanju' },
  '求之不得，寤寐思服': { work: 'shijing_guanju' },
  '悠哉悠哉，輾轉反側': { work: 'shijing_guanju' },
  /* --- 蒹葭 --- */
  '蒹葭': { work: 'shijing_jianjia' },
  '蒹葭蒼蒼，白露為霜': { work: 'shijing_jianjia' },
  '所謂伊人，在水一方': { work: 'shijing_jianjia' },
  '溯洄從之，道阻且長': { work: 'shijing_jianjia' },
  '溯游從之，宛在水中央': { work: 'shijing_jianjia' },
  /* --- 氓 --- */
  '氓': { work: 'shijing_mang' },
  '氓之蚩蚩，抱布貿絲': { work: 'shijing_mang' },
  '桑之未落，其葉沃若': { work: 'shijing_mang' },
  '士之耽兮，猶可說也': { work: 'shijing_mang' },
  '女之耽兮，不可說也': { work: 'shijing_mang' },
  '淇則有岸，隰則有泮': { work: 'shijing_mang' },
  '信誓旦旦，不思其反': { work: 'shijing_mang' },
  '反是不思，亦已焉哉': { work: 'shijing_mang' },
  /* --- 采薇 --- */
  '采薇': { work: 'shijing_caiwei' },
  '昔我往矣，楊柳依依': { work: 'shijing_caiwei' },
  '今我來思，雨雪霏霏': { work: 'shijing_caiwei' },
  '行道遲遲，載渴載飢': { work: 'shijing_caiwei' },
  '我心傷悲，莫知我哀': { work: 'shijing_caiwei' },
  /* --- 行行重行行 --- */
  '行行重行行': { work: 'gushi19_xingxing' },
  '行行重行行，與君生別離': { work: 'gushi19_xingxing' },
  '相去萬餘里，各在天一涯': { work: 'gushi19_xingxing' },
  '胡馬依北風，越鳥巢南枝': { work: 'gushi19_xingxing' },
  '相去日已遠，衣帶日已緩': { work: 'gushi19_xingxing' },
  '思君令人老，歲月忽已晚': { work: 'gushi19_xingxing' },
  '棄捐勿複道，努力加餐飯': { work: 'gushi19_xingxing' },
  /* --- 涉江採芙蓉 --- */
  '涉江採芙蓉': { work: 'gushi19_shejiang' },
  '涉江採芙蓉，蘭澤多芳草': { work: 'gushi19_shejiang' },
  '採之慾遺誰？所思在遠道': { work: 'gushi19_shejiang' },
  '還顧望舊鄉，長路漫浩浩': { work: 'gushi19_shejiang' },
  '同心而離居，憂傷以終老': { work: 'gushi19_shejiang' },
  /* --- 庭中有奇樹 --- */
  '庭中有奇樹': { work: 'gushi19_tingzhong' },
  '庭中有奇樹，綠葉發華滋': { work: 'gushi19_tingzhong' },
  '攀條折其榮，將以遺所思': { work: 'gushi19_tingzhong' },
  '馨香盈懷袖，路遠莫致之': { work: 'gushi19_tingzhong' },
  '此物何足貴？但感別經時': { work: 'gushi19_tingzhong' },
  /* --- 迢迢牽牛星 --- */
  '迢迢牽牛星': { work: 'gushi19_tiaotiao' },
  '迢迢牽牛星，皎皎河漢女': { work: 'gushi19_tiaotiao' },
  '纖纖擢素手，札札弄機杼': { work: 'gushi19_tiaotiao' },
  '終日不成章，泣涕零如雨': { work: 'gushi19_tiaotiao' },
  '河漢清且淺，相去復幾許': { work: 'gushi19_tiaotiao' },
  '盈盈一水間，脈脈不得語': { work: 'gushi19_tiaotiao' },
  /* --- 陌上桑 --- */
  '陌上桑': { work: 'yuefu_moshangsang' },
  '日出東南隅，照我秦氏樓': { work: 'yuefu_moshangsang' },
  '行者見羅敷，下擔捋髭鬚': { work: 'yuefu_moshangsang' },
  '使君自有婦，羅敷自有夫': { work: 'yuefu_moshangsang' },
  '坐中數千人，皆言夫婿殊': { work: 'yuefu_moshangsang' },
  /* --- 長歌行 --- */
  '長歌行': { work: 'yuefu_changgexing' },
  '青青園中葵，朝露待日晞': { work: 'yuefu_changgexing' },
  '陽春佈德澤，萬物生光輝': { work: 'yuefu_changgexing' },
  '常恐秋節至，焜黃華葉衰': { work: 'yuefu_changgexing' },
  '百川東到海，何時復西歸': { work: 'yuefu_changgexing' },
  '少壯不努力，老大徒傷悲': { work: 'yuefu_changgexing' },
  /* --- 十五從軍徵 --- */
  '十五從軍徵': { work: 'yuefu_shiwu' },
  '十五從軍徵，八十始得歸': { work: 'yuefu_shiwu' },
  '遙看是君家，松柏冢累累': { work: 'yuefu_shiwu' },
  '兔從狗竇入，雉從樑上飛': { work: 'yuefu_shiwu' },
  '中庭生旅谷，井上生旅葵': { work: 'yuefu_shiwu' },
  '羹飯一時熟，不知貽阿誰': { work: 'yuefu_shiwu' },
  '出門東向看，淚落沾我衣': { work: 'yuefu_shiwu' },
  /* --- 敕勒歌 --- */
  '敕勒歌': { work: 'yuefu_chile' },
  '敕勒川，陰山下': { work: 'yuefu_chile' },
  '天似穹廬，籠蓋四野': { work: 'yuefu_chile' },
  '天蒼蒼，野茫茫': { work: 'yuefu_chile' },
  '風吹草低見牛羊': { work: 'yuefu_chile' },
  /* --- 木蘭詩 --- */
  '木蘭詩': { work: 'yuefu_mulan' },
  '唧唧復唧唧，木蘭當戶織': { work: 'yuefu_mulan' },
  '萬里赴戎機，關山度若飛': { work: 'yuefu_mulan' },
  '朔氣傳金柝，寒光照鐵衣': { work: 'yuefu_mulan' },
  '將軍百戰死，壯士十年歸': { work: 'yuefu_mulan' },
  '脫我戰時袍，著我舊時裳': { work: 'yuefu_mulan' },
  '雄兔腳撲朔，雌兔眼迷離': { work: 'yuefu_mulan' },
  '雙兔傍地走，安能辨我是雄雌': { work: 'yuefu_mulan' },
  /* --- 白馬篇 --- */
  '白馬篇': { work: 'caozhi_baima' },
  '白馬飾金羈，連翩西北馳': { work: 'caozhi_baima' },
  '借問誰家子，幽並遊俠兒': { work: 'caozhi_baima' },
  '仰手接飛猱，俯身散馬蹄': { work: 'caozhi_baima' },
  '長驅蹈匈奴，左顧凌鮮卑': { work: 'caozhi_baima' },
  '捐軀赴國難，視死忽如歸': { work: 'caozhi_baima' },
  /* --- 七步詩 --- */
  '七步詩': { work: 'caozhi_qibu' },
  '煮豆持作羹，漉菽以為汁': { work: 'caozhi_qibu' },
  '萁在釜下燃，豆在釜中泣': { work: 'caozhi_qibu' },
  '本自同根生，相煎何太急': { work: 'caozhi_qibu' },
  /* --- 野田黃雀行 --- */
  '野田黃雀行': { work: 'caozhi_yetian' },
  '高樹多悲風，海水揚其波': { work: 'caozhi_yetian' },
  '利劍不在掌，結友何須多': { work: 'caozhi_yetian' },
  '羅家得雀喜，少年見雀悲': { work: 'caozhi_yetian' },
  '拔劍捎羅網，黃雀得飛飛': { work: 'caozhi_yetian' },
  '飛飛摩蒼天，來下謝少年': { work: 'caozhi_yetian' },
  /* --- 洛神賦 --- */
  '洛神賦': { work: 'caozhi_luoshen' },
  '翩若驚鴻，婉若游龍': { work: 'caozhi_luoshen' },
  '榮曜秋菊，華茂春松': { work: 'caozhi_luoshen' },
  '髣髴兮若輕雲之蔽月，飄颻兮若流風之迴雪': { work: 'caozhi_luoshen' },
  '遠而望之，皎若太陽昇朝霞': { work: 'caozhi_luoshen' },
  '迫而察之，灼若芙蕖出淥波': { work: 'caozhi_luoshen' },
  '凌波微步，羅襪生塵': { work: 'caozhi_luoshen' },
  '含辭未吐，氣若幽蘭': { work: 'caozhi_luoshen' },
  '恨人神之道殊兮，怨盛年之莫當': { work: 'caozhi_luoshen' },
  /* --- 詠懷八十二首·其一 --- */
  '詠懷八十二首·其一': { work: 'ruanji_yonghuai1' },
  '詠懷八十二首 · 其一': { work: 'ruanji_yonghuai1' },
  '夜中不能寐，起坐彈鳴琴': { work: 'ruanji_yonghuai1' },
  '薄帷鑑明月，清風吹我襟': { work: 'ruanji_yonghuai1' },
  '孤鴻號外野，翔鳥鳴北林': { work: 'ruanji_yonghuai1' },
  '徘徊將何見？憂思獨傷心': { work: 'ruanji_yonghuai1' },
  /* --- 詠懷八十二首·其十五 --- */
  '詠懷八十二首·其十五': { work: 'ruanji_yonghuai15' },
  '詠懷八十二首 · 其十五': { work: 'ruanji_yonghuai15' },
  '昔年十四五，志尚好書詩': { work: 'ruanji_yonghuai15' },
  '被褐懷珠玉，顏閔相與期': { work: 'ruanji_yonghuai15' },
  '開軒臨四野，登高望所思': { work: 'ruanji_yonghuai15' },
  '千秋萬歲後，榮名安所之？': { work: 'ruanji_yonghuai15' },
  '乃悟羨門子，噭噭今自嗤': { work: 'ruanji_yonghuai15' },
  /* --- 詠懷八十二首·其三十一 --- */
  '詠懷八十二首·其三十一': { work: 'ruanji_yonghuai31' },
  '詠懷八十二首 · 其三十一': { work: 'ruanji_yonghuai31' },
  '駕言發魏都，南向望吹臺': { work: 'ruanji_yonghuai31' },
  '簫管有遺音，梁王安在哉？': { work: 'ruanji_yonghuai31' },
  '戰士食糟糠，賢者處蒿萊': { work: 'ruanji_yonghuai31' },
  '歌舞曲未終，秦兵已復來': { work: 'ruanji_yonghuai31' },
  '軍敗華陽下，身竟為土灰': { work: 'ruanji_yonghuai31' },
  /* --- 詠懷八十二首·其三十九 --- */
  '詠懷八十二首·其三十九': { work: 'ruanji_yonghuai39' },
  '詠懷八十二首 · 其三十九': { work: 'ruanji_yonghuai39' },
  '壯士何慷慨，志欲威八荒': { work: 'ruanji_yonghuai39' },
  '良弓挾烏號，明甲有精光': { work: 'ruanji_yonghuai39' },
  '臨難不顧生，身死魂飛揚': { work: 'ruanji_yonghuai39' },
  '豈為全軀士？效命爭戰場': { work: 'ruanji_yonghuai39' },
  '垂聲謝後世，氣節故有常': { work: 'ruanji_yonghuai39' },
  /* --- 詠史八首·其一 --- */
  '詠史八首·其一': { work: 'zuosi_yongshi1' },
  '詠史八首 · 其一': { work: 'zuosi_yongshi1' },
  '弱冠弄柔翰，卓犖觀群書': { work: 'zuosi_yongshi1' },
  '邊城苦鳴鏑，羽檄飛京都': { work: 'zuosi_yongshi1' },
  '長嘯激清風，志若無東吳': { work: 'zuosi_yongshi1' },
  '左眄澄江湘，右盼定羌胡': { work: 'zuosi_yongshi1' },
  '功成不受爵，長揖歸田廬': { work: 'zuosi_yongshi1' },
  /* --- 詠史八首·其二 --- */
  '詠史八首·其二': { work: 'zuosi_yongshi2' },
  '詠史八首 · 其二': { work: 'zuosi_yongshi2' },
  '鬱郁澗底松，離離山上苗': { work: 'zuosi_yongshi2' },
  '以彼徑寸莖，蔭此百尺條': { work: 'zuosi_yongshi2' },
  '世胄躡高位，英俊沉下僚': { work: 'zuosi_yongshi2' },
  '地勢使之然，由來非一朝': { work: 'zuosi_yongshi2' },
  '馮公豈不偉，白首不見招': { work: 'zuosi_yongshi2' },
  /* --- 詠史八首·其三 --- */
  '詠史八首·其三': { work: 'zuosi_yongshi3' },
  '詠史八首 · 其三': { work: 'zuosi_yongshi3' },
  '吾希段幹木，偃息藩魏君': { work: 'zuosi_yongshi3' },
  '吾慕魯仲連，談笑卻秦軍': { work: 'zuosi_yongshi3' },
  '功成恥受賞，高節卓不群': { work: 'zuosi_yongshi3' },
  '臨組不肯紲，對珪寧肯分？': { work: 'zuosi_yongshi3' },
  '連璽耀前庭，比之猶浮雲': { work: 'zuosi_yongshi3' },
  /* --- 詠史八首·其五 --- */
  '詠史八首·其五': { work: 'zuosi_yongshi5' },
  '詠史八首 · 其五': { work: 'zuosi_yongshi5' },
  '皓天舒白日，靈景耀神州': { work: 'zuosi_yongshi5' },
  '列宅紫宮裡，飛宇若雲浮': { work: 'zuosi_yongshi5' },
  '峨峨高門內，藹藹皆王侯': { work: 'zuosi_yongshi5' },
  '被褐出閶闔，高步追許由': { work: 'zuosi_yongshi5' },
  '振衣千仞岡，濯足萬里流': { work: 'zuosi_yongshi5' },
  /* --- 登池上樓 --- */
  '登池上樓': { work: 'xielingyun_dengchishang' },
  '潛虯媚幽姿，飛鴻響遠音': { work: 'xielingyun_dengchishang' },
  '池塘生春草，園柳變鳴禽': { work: 'xielingyun_dengchishang' },
  '祁祁傷豳歌，萋萋感楚吟': { work: 'xielingyun_dengchishang' },
  '持操豈獨古，無悶徵在今': { work: 'xielingyun_dengchishang' },
  /* --- 登江中孤嶼 --- */
  '登江中孤嶼': { work: 'xielingyun_gushu' },
  '江南倦歷覽，江北曠周旋': { work: 'xielingyun_gushu' },
  '亂流趨正絕，孤嶼媚中川': { work: 'xielingyun_gushu' },
  '雲日相輝映，空水共澄鮮': { work: 'xielingyun_gushu' },
  '表靈物莫賞，蘊真誰為傳': { work: 'xielingyun_gushu' },
  /* --- 石壁精舍還湖中作 --- */
  '石壁精舍還湖中作': { work: 'xielingyun_shibi' },
  '昏旦變氣候，山水含清暉': { work: 'xielingyun_shibi' },
  '清暉能娛人，遊子憺忘歸': { work: 'xielingyun_shibi' },
  '林壑斂暝色，雲霞收夕霏': { work: 'xielingyun_shibi' },
  '慮澹物自輕，意愜理無違': { work: 'xielingyun_shibi' },
  /* --- 入彭蠡湖口 --- */
  '入彭蠡湖口': { work: 'xielingyun_ruchun' },
  '客遊倦水宿，風潮難具論': { work: 'xielingyun_ruchun' },
  '乘月聽哀狖，浥露馥芳蓀': { work: 'xielingyun_ruchun' },
  '春晚綠野秀，巖高白雲屯': { work: 'xielingyun_ruchun' },
  '千念集日夜，萬感盈朝昏': { work: 'xielingyun_ruchun' },
  '徒作千里曲，弦絕念彌敦': { work: 'xielingyun_ruchun' },
  /* --- 擬行路難·其四 --- */
  '擬行路難·其四': { work: 'baozhao_nixing4' },
  '擬行路難 · 其四': { work: 'baozhao_nixing4' },
  '瀉水置平地，各自東西南北流': { work: 'baozhao_nixing4' },
  '人生亦有命，安能行嘆復坐愁': { work: 'baozhao_nixing4' },
  '心非木石豈無感？吞聲躑躅不敢言': { work: 'baozhao_nixing4' },
  /* --- 擬行路難·其六 --- */
  '擬行路難·其六': { work: 'baozhao_nixing6' },
  '擬行路難 · 其六': { work: 'baozhao_nixing6' },
  '對案不能食，拔劍擊柱長嘆息': { work: 'baozhao_nixing6' },
  '丈夫生世會幾時？安能蹀躞垂羽翼': { work: 'baozhao_nixing6' },
  '自古聖賢盡貧賤，何況我輩孤且直': { work: 'baozhao_nixing6' },
  /* --- 梅花落 --- */
  '梅花落': { work: 'baozhao_meihua' },
  '中庭多雜樹，偏為梅諮嗟': { work: 'baozhao_meihua' },
  '念其霜中能作花，露中能作實': { work: 'baozhao_meihua' },
  '搖盪春風媚春日，念爾零落逐風飈': { work: 'baozhao_meihua' },
  '徒有霜華無霜質': { work: 'baozhao_meihua' },
  /* --- 代出自薊北門行 --- */
  '代出自薊北門行': { work: 'baozhao_jibeimen' },
  '羽檄起邊亭，烽火入咸陽': { work: 'baozhao_jibeimen' },
  '雁行緣石徑，魚貫度飛樑': { work: 'baozhao_jibeimen' },
  '馬毛縮如蝟，角弓不可張': { work: 'baozhao_jibeimen' },
  '時危見臣節，世亂識忠良': { work: 'baozhao_jibeimen' },
  '投軀報明主，身死為國殤': { work: 'baozhao_jibeimen' },
});

PERSONS.push(
  /* ===== 六位新詩人 / 總目 ===== */
  {
    id: 'shijing', name: '詩經民歌', aliases: ['詩經', '詩三百', '三百篇'],
    dynasty: '先秦', role: '詩歌總集 · 上古民歌與樂歌',
    bio: '《詩經》是中國最早的詩歌總集，收西周初至春秋中葉作品三百零五篇，分風、雅、頌。作者多不可考，經采詩、獻詩與樂官整理而成，孔子以之為教材。風詩多民間歌謠，雅頌多王朝樂歌，四言為主、重章疊句，開中國詩歌比興傳統。',
    poetId: 'shijing', related: ['kongzi', 'maoheng', 'maochang']
  },
  {
    id: 'gushi19', name: '古詩十九首', aliases: ['古詩'],
    dynasty: '東漢', role: '東漢末年文人五言詩總稱',
    bio: '東漢末年一組無名文人五言詩，南朝梁蕭統編《文選》時合為一組，題作《古詩十九首》。多寫遊子思婦、離別相思與人生短促，語言淺近而意味無窮；劉勰稱「五言之冠冕」，鍾嶸評「幾乎一字千金」。',
    poetId: 'gushi19', related: ['xiaotong', 'zhongrong', 'liuxie', 'bangu']
  },
  {
    id: 'yuefu', name: '樂府民歌', aliases: ['漢樂府', '樂府詩'],
    dynasty: '漢', role: '漢魏六朝樂府民歌總稱',
    bio: '樂府本漢武帝時採集民間歌謠、配樂演唱的官署；後世把樂府所採及文人擬作之詩也稱樂府。漢樂府民歌「感於哀樂，緣事而發」，善敘事寫人；北朝樂府則多寫草原與邊塞，風格剛健。',
    poetId: 'yuefu', related: ['hanwudi', 'liyannian', 'guomaoqian', 'huamulan', 'caocao']
  },
  {
    id: 'ruanji', name: '阮籍', aliases: ['阮步兵', '阮嗣宗'],
    dynasty: '魏晉', role: '魏晉詩人 · 竹林七賢之一',
    bio: '字嗣宗，陳留尉氏人，建安七子阮瑀之子。曾任步兵校尉，世稱阮步兵；竹林七賢之一。好老莊，發言玄遠，口不臧否人物，以飲酒避禍。作《詠懷》八十二首，開五言詠懷詩一路，鍾嶸稱其「言在耳目之內，情寄八荒之表」。',
    poetId: 'ruanji', related: ['ruanyu', 'jikang', 'shantao', 'simazhao', 'zhonghui', 'caopi']
  },
  {
    id: 'zuosi', name: '左思', aliases: ['左太沖'],
    dynasty: '西晉', role: '西晉詩人 · 《三都賦》作者',
    bio: '字太沖，齊國臨淄人。出身寒微，貌醜口訥而辭藻壯麗。構思十年作《三都賦》，皇甫謐作序，豪貴競相傳寫，洛陽為之紙貴。作《詠史》八首借史寫寒門不平，鍾嶸列為上品，稱「文典以怨，頗為精切，得諷諭之致」。',
    poetId: 'zuosi', related: ['zuofen', 'huangfumi', 'luji', 'panyue', 'jiami']
  },
  {
    id: 'baozhao', name: '鮑照', aliases: ['鮑參軍', '鮑明遠'],
    dynasty: '南朝宋', role: '南朝宋詩人 · 元嘉三大家',
    bio: '字明遠，出身寒門。因獻詩臨川王劉義慶得賞識，擢為國侍郎，歷秣陵令、中書舍人，終為臨海王劉子頊前軍參軍，世稱鮑參軍。長於樂府與七言歌行，詩風俊逸奔放，與謝靈運、顏延之並稱元嘉三大家。後有《擬行路難》十八首、《蕪城賦》，死於亂兵。',
    poetId: 'baozhao', related: ['liuyiqing', 'songxiaowudi', 'liuzixu', 'yanyanzhi', 'xielingyun', 'libai', 'dufu']
  },

  /* ===== 詩經相關人物 ===== */
  {
    id: 'kongzi', name: '孔子', aliases: ['孔丘', '仲尼', '孔夫子'],
    dynasty: '春秋', role: '思想家 · 教育家 · 儒家學派創始人',
    bio: '名丘，字仲尼，魯國陬邑（今山東曲阜）人。曾任魯國司寇，後周遊列國，晚年返魯整理六經、教授弟子。以《詩》為教材，說「不學詩，無以言」「詩可以興，觀，群，怨」，評《關雎》「樂而不淫，哀而不傷」。',
    related: ['shijing']
  },
  {
    id: 'maoheng', name: '毛亨', aliases: ['大毛公'],
    dynasty: '西漢', role: '《毛詩》開創者 · 學者',
    bio: '西漢魯國人（一說河間人），相傳為毛萇之叔父或老師。傳《毛詩故訓傳》，以訓詁解經，建立毛詩學派；漢初《詩》有齊、魯、韓三家，毛詩晚出而終獨尊。',
    related: ['shijing', 'maochang']
  },
  {
    id: 'maochang', name: '毛萇', aliases: ['小毛公'],
    dynasty: '西漢', role: '《毛詩》傳人 · 河間獻王博士',
    bio: '西漢趙國人，毛亨從子（一說弟子），受毛詩之學，為河間獻王劉德博士。今本《詩經》即出自毛詩系統；東漢鄭玄作《毛詩箋》後，毛詩遂為《詩經》唯一傳本。',
    related: ['shijing', 'maoheng']
  },

  /* ===== 古詩十九首相關人物 ===== */
  {
    id: 'xiaotong', name: '蕭統', aliases: ['昭明太子', '蕭德施'],
    dynasty: '南朝梁', role: '南朝梁文學家 · 《文選》主編',
    bio: '字德施，梁武帝蕭衍長子，立為太子，未及即位而卒，諡昭明，世稱昭明太子。好文士，主持編選《文選》三十卷，收錄先秦至梁詩文，其中的《古詩十九首》由此定名並流傳後世。',
    related: ['gushi19', 'zhongrong']
  },
  {
    id: 'zhongrong', name: '鍾嶸', aliases: ['鍾仲偉'],
    dynasty: '南朝梁', role: '文學批評家 · 《詩品》作者',
    bio: '字仲偉，潁川長社人。齊梁時歷任參軍、記室等職，著《詩品》三卷，品評漢魏至梁詩人一百二十餘人，分上中下三品，是中國最早的詩論專著。評《古詩十九首》「驚心動魄，可謂幾乎一字千金」。',
    related: ['gushi19', 'xielingyun', 'baozhao', 'xiaotong']
  },
  {
    id: 'liuxie', name: '劉勰', aliases: ['劉彥和'],
    dynasty: '南朝梁', role: '文學理論家 · 《文心雕龍》作者',
    bio: '字彥和，東莞莒人。早年依沙門僧祐，博通經論；梁時歷官東宮通事舍人。著《文心雕龍》五十篇，體大思精，為中國古代文論鉅著；在《明詩》中稱《古詩十九首》為「五言之冠冕」。',
    related: ['gushi19', 'xiaotong']
  },
  {
    id: 'bangu', name: '班固', aliases: ['班孟堅'],
    dynasty: '東漢', role: '史學家 · 文學家 · 《漢書》作者',
    bio: '字孟堅，扶風安陵人。續父班彪之業，撰《漢書》一百篇，創紀傳體斷代史體例。又有《兩都賦》等；其五言《詠史》寫緹縈救父，是文人五言詩早期嘗試。',
    related: ['gushi19']
  },

  /* ===== 樂府民歌相關人物 ===== */
  {
    id: 'hanwudi', name: '漢武帝', aliases: ['劉徹', '漢武帝劉徹'],
    dynasty: '西漢', role: '西漢皇帝 · 樂府擴建者',
    bio: '名劉徹，漢景帝之子，前141—前87年在位，年號建元、元狩等。在位時北擊匈奴、通西域、尊儒術；擴充樂府官署，命李延年為協律都尉，採集趙、代、秦、楚歌謠配樂演唱，漢樂府由此大盛。',
    related: ['yuefu', 'liyannian']
  },
  {
    id: 'liyannian', name: '李延年', aliases: ['李協律'],
    dynasty: '西漢', role: '音樂家 · 協律都尉',
    bio: '中山人，漢武帝李夫人之兄。善歌，通音律，曾任協律都尉，為樂府新聲配曲，對漢代樂府音樂的發展貢獻甚大。相傳其歌「北方有佳人，絕世而獨立」即由他唱給武帝。',
    related: ['yuefu', 'hanwudi']
  },
  {
    id: 'guomaoqian', name: '郭茂倩', aliases: [],
    dynasty: '北宋', role: '音樂文獻學家 · 《樂府詩集》編者',
    bio: '北宋後期人，約活動於公元 11 世紀，官至河南府法曹參軍。編《樂府詩集》一百卷，按郊廟、燕射、鼓吹、橫吹、相和、清商、舞曲等十二類收錄漢魏至唐五代樂府歌辭，保存了大量樂府民歌與曲辭。',
    related: ['yuefu']
  },
  {
    id: 'huamulan', name: '花木蘭', aliases: ['木蘭'],
    dynasty: '南北朝', role: '《木蘭詩》女主人公 · 巾幗英雄',
    bio: '北朝樂府《木蘭詩》中的女主人公。傳說她女扮男裝、替父從軍，征戰十二載後辭官還鄉，恢復女兒身。其姓氏、籍貫、時代史無確載，形象經長期民間流傳與文人加工，成為中國文化中孝勇雙全的巾幗英雄。',
    related: ['yuefu']
  },

  /* ===== 曹植相關人物 ===== */
  {
    id: 'caopi', name: '曹丕', aliases: ['曹子桓', '魏文帝'],
    dynasty: '三國魏', role: '魏文帝 · 文學家',
    bio: '字子桓，曹操次子。220 年代漢稱帝，國號魏，都洛陽，年號黃初。善詩文，作《燕歌行》為現存最早的完整七言歌行，著《典論·論文》開中國文學批評先河。稱帝后對同母弟曹植多有猜防，屢徙其封地。',
    related: ['caocao', 'caozhi', 'ruanji']
  },
  {
    id: 'yangxiu', name: '楊修', aliases: ['楊德祖'],
    dynasty: '東漢末', role: '曹操主簿 · 才士',
    bio: '字德祖，弘農華陰人。博學多才，任曹操主簿，深得曹操賞識。與曹植交厚，多次為曹植謀畫應對曹操考問。建安二十四年（219）曹操以「前後漏洩言教，交關諸侯」將其處死。',
    related: ['caozhi', 'caocao']
  },
  {
    id: 'dingyi', name: '丁儀', aliases: ['丁正禮'],
    dynasty: '三國魏', role: '曹植親信 · 文人',
    bio: '沛國譙人，丁衝之子。與弟丁廙皆為曹植的親信，力助曹植爭嗣。曹丕即位後，為報舊怨，將丁儀、丁廙兄弟及家中男丁一併誅殺。曹植《野田黃雀行》相傳即為此事而作。',
    related: ['caozhi']
  },
  {
    id: 'caorui', name: '曹叡', aliases: ['魏明帝', '曹元仲'],
    dynasty: '三國魏', role: '魏明帝 · 曹魏第二帝',
    bio: '字元仲，曹丕長子。226—239 年在位，年號太和、青龍、景初。聰慧明察，在位時抵禦蜀漢、東吳進攻；曹植多次上表求用，曹叡溫言撫慰卻始終不予實權。',
    related: ['caozhi', 'caopi']
  },
  {
    id: 'wangcan', name: '王粲', aliases: ['王仲宣'],
    dynasty: '東漢末', role: '建安七子之一 · 文學家',
    bio: '字仲宣，山陽高平人。建安七子中文學成就最高者，博聞強記，著《登樓賦》。初依劉表，後歸曹操為侍中；與曹丕、曹植兄弟交遊，曹植詩文常與之往來。',
    related: ['caozhi', 'caopi']
  },

  /* ===== 阮籍相關人物 ===== */
  {
    id: 'jikang', name: '嵇康', aliases: ['嵇叔夜', '嵇中散'],
    dynasty: '魏晉', role: '魏晉思想家 · 文學家 · 竹林七賢',
    bio: '字叔夜，譙國銍人。好老莊，居高談玄遠，為竹林七賢之一，與阮籍並稱「嵇阮」。著《與山巨源絕交書》《聲無哀樂論》。因不與司馬氏合作遭鍾會構陷，被司馬昭所殺，臨刑索琴彈《廣陵散》。',
    related: ['ruanji', 'shantao']
  },
  {
    id: 'shantao', name: '山濤', aliases: ['山巨源'],
    dynasty: '魏晉', role: '魏晉名士 · 竹林七賢之一 · 西晉司徒',
    bio: '字巨源，河內懷人。竹林七賢之一，年長於諸賢。後出仕司馬氏，西晉建立後官至司徒。曾自代官職舉薦嵇康，嵇康作《與山巨源絕交書》拒絕。',
    related: ['ruanji', 'jikang']
  },
  {
    id: 'simazhao', name: '司馬昭', aliases: ['晉文王', '司馬子上'],
    dynasty: '魏晉', role: '曹魏權臣 · 晉王',
    bio: '字子上，司馬懿之子，司馬師之弟。繼兄專掌曹魏大權，滅蜀漢，封晉王，加九錫；其子司馬炎代魏建晉後追尊為文帝。阮籍在其幕府任從事中郎、步兵校尉，以醉酒避禍。',
    related: ['ruanji', 'zhonghui']
  },
  {
    id: 'zhonghui', name: '鍾會', aliases: ['鍾士季'],
    dynasty: '魏晉', role: '曹魏將領 · 司馬氏謀臣',
    bio: '字士季，潁川長社人，鍾繇之子。才思敏捷，為司馬氏心腹，曾數次試探阮籍而不得其言；後與鄧艾滅蜀，因謀反被殺。率軍伐蜀前曾到竹林拜訪嵇康。',
    related: ['ruanji', 'simazhao']
  },
  {
    id: 'heceng', name: '何曾', aliases: ['何穎考'],
    dynasty: '西晉', role: '西晉大臣 · 司隸校尉',
    bio: '字穎考，陳國陽夏人。曹魏時官至司隸校尉，入晉官至司徒。崇尚禮法，曾以「任情背禮，敗俗之人」彈劾阮籍居母喪而飲酒食肉，請司馬昭將其流放，司馬昭不從。',
    related: ['ruanji']
  },
  {
    id: 'ruanyu', name: '阮瑀', aliases: ['阮元瑜'],
    dynasty: '東漢末', role: '建安七子之一 · 章表家',
    bio: '字元瑜，陳留尉氏人。建安七子之一，善章表書記，與陳琳並稱「琳瑀」，為曹操司空軍謀祭酒，掌記室。其子阮籍為竹林七賢之一。',
    related: ['ruanji', 'caopi']
  },

  /* ===== 左思相關人物 ===== */
  {
    id: 'zuofen', name: '左棻', aliases: ['左貴嬪', '左蘭芝', '左九嬪'],
    dynasty: '西晉', role: '西晉女詩人 · 左思之妹',
    bio: '字蘭芝，齊國臨淄人，左思之妹。少好學，善屬文；泰始八年（272）晉武帝納為貴人，後拜貴嬪。其入宮使左家遷居洛陽，也為左思提供了接觸秘府典籍的機會。有《離思賦》《啄木詩》等。',
    related: ['zuosi']
  },
  {
    id: 'huangfumi', name: '皇甫謐', aliases: ['皇甫士安'],
    dynasty: '西晉', role: '西晉學者 · 醫學家',
    bio: '字士安，幼名靜，安定朝那人。博通經史，著《針灸甲乙經》，為中醫針灸學奠基之作。左思《三都賦》初成時不為時人所重，皇甫謐見而歎賞，為之作序，使其一時風行，洛陽紙貴。',
    related: ['zuosi']
  },
  {
    id: 'luji', name: '陸機', aliases: ['陸士衡', '陸平原'],
    dynasty: '西晉', role: '西晉文學家 · 書法家',
    bio: '字士衡，吳郡吳縣人，吳名將陸遜之孫。與弟陸雲並稱「二陸」，著《文賦》為中國古代文論名篇。初入洛陽時曾笑左思欲作《三都賦》，及讀其賦，歎服輟筆。後仕成都王司馬穎，兵敗被殺。',
    related: ['zuosi']
  },
  {
    id: 'panyue', name: '潘岳', aliases: ['潘安仁', '潘安'],
    dynasty: '西晉', role: '西晉文學家 · 美男子',
    bio: '字安仁，滎陽中牟人。少以才名，貌美，世稱「潘安」；詩辭綺麗，與陸機並稱「潘江陸海」。依附權臣賈謐，為「二十四友」之一；永康元年（300）趙王司馬倫政變後被誅。',
    related: ['zuosi', 'jiami']
  },
  {
    id: 'jiami', name: '賈謐', aliases: ['賈長深'],
    dynasty: '西晉', role: '西晉權臣 · 賈后之侄',
    bio: '字長深，賈充之孫，賈南風皇后之侄。襲封魯郡公，權傾一時，喜好文士，招攬潘岳、陸機、左思等，號「二十四友」。永康元年（300）趙王司馬倫發動政變，賈后被廢，賈謐被殺。',
    related: ['zuosi', 'panyue']
  },

  /* ===== 謝靈運相關人物 ===== */
  {
    id: 'xiexuan', name: '謝玄', aliases: ['謝幼度', '康樂縣公'],
    dynasty: '東晉', role: '東晉名將 · 淝水之戰統帥',
    bio: '字幼度，陳郡陽夏人，謝安之侄。組建北府兵，太元八年（383）淝水之戰任前鋒都督，以少勝多大敗前秦苻堅；封康樂縣公。其孫謝靈運襲封康樂公，世稱謝康樂。',
    related: ['xielingyun']
  },
  {
    id: 'yanyanzhi', name: '顏延之', aliases: ['顏延年'],
    dynasty: '南朝宋', role: '南朝宋文學家 · 元嘉三大家',
    bio: '字延年，琅琊臨沂人。歷官至金紫光祿大夫。詩文與謝靈運齊名，時稱「顏謝」，又與謝靈運、鮑照並稱「元嘉三大家」。詩風喜用典故、雕琢辭采，時人謂謝詩如「初日芙蓉」，顏詩如「錯採鏤金」。',
    related: ['xielingyun', 'baozhao']
  },
  {
    id: 'songwendi', name: '宋文帝', aliases: ['劉義隆', '宋太祖'],
    dynasty: '南朝宋', role: '南朝宋第三位皇帝 · 元嘉之治',
    bio: '小字車兒，宋武帝劉裕第三子，424—453 年在位，年號元嘉。在位三十年，史稱「元嘉之治」。好文章，召謝靈運為秘書監，優禮有加；後因其狂放不羈，先免官，再流放廣州，終下詔棄市。',
    related: ['xielingyun']
  },
  {
    id: 'liuyiqing', name: '劉義慶', aliases: ['臨川王', '臨川康王'],
    dynasty: '南朝宋', role: '南朝宋宗室 · 《世說新語》主編',
    bio: '彭城人，宋武帝劉裕之侄，襲封臨川王。愛好文學，招聚文士，主持編纂《世說新語》，記漢末至東晉名士言行軼事。鮑照曾獻詩其門，劉義慶大加賞識，擢為國侍郎。',
    related: ['baozhao', 'xielingyun']
  },
  {
    id: 'shenyue', name: '沈約', aliases: ['沈休文'],
    dynasty: '南朝梁', role: '南朝文學家 · 史學家',
    bio: '字休文，吳興武康人。歷仕宋、齊、梁，官至尚書令。著《宋書》，提出詩歌「四聲八病」之說，為近體詩聲律奠下基礎；曾大力推重謝靈運詩。',
    related: ['xielingyun', 'zhongrong']
  },
  {
    id: 'songxiaowudi', name: '宋孝武帝', aliases: ['劉駿', '宋世祖'],
    dynasty: '南朝宋', role: '南朝宋皇帝 · 好文章',
    bio: '宋文帝第三子，453—464 年在位，年號孝建、大明。其人好為文章，自謂人莫能及；鮑照任中書舍人，深知其意，為文故意多寫鄙言累句，時人誤以為鮑照「才盡」。',
    related: ['baozhao']
  },
  {
    id: 'liuzixu', name: '劉子頊', aliases: ['臨海王'],
    dynasty: '南朝宋', role: '宋孝武帝第七子 · 臨海王',
    bio: '宋孝武帝劉駿第七子，封臨海王。泰始元年（465）出鎮荊州，鮑照為其前軍參軍，掌書記。次年響應晉安王劉子勳起兵，兵敗被殺，鮑照亦在亂軍中遇害。',
    related: ['baozhao', 'songxiaowudi']
  }
);

/* 修正此前人物卡：曹植、謝靈運已補入詩人生平線 */
(function () {
  const fix = {
    caozhi: {
      id: 'caozhi', name: '曹植', aliases: ['曹子建', '陳思王', '陳王'],
      dynasty: '三國魏', role: '詩人 · 建安之傑',
      bio: '字子建，曹操第三子，封陳王，諡曰思，世稱陳思王。少以文才見寵，幾為太子；曹丕即位後屢遭猜忌貶徙。鍾嶸《詩品》推為「建安之傑」，謝靈運稱天下才共一石、曹子建獨得八斗。代表作《洛神賦》《白馬篇》《七步詩》。',
      poetId: 'caozhi', related: ['caocao', 'caopi', 'yangxiu', 'dingyi', 'caorui', 'xielingyun']
    },
    xielingyun: {
      id: 'xielingyun', name: '謝靈運', aliases: ['謝康樂', '謝客', '客兒'],
      dynasty: '東晉末 · 南朝宋', role: '山水詩鼻祖 · 元嘉三大家',
      bio: '陳郡陽夏人，謝玄之孫，襲封康樂公，世稱謝康樂。入宋降爵，因政治失意寄情山水，歷任永嘉太守、秘書監、臨川內史。善寫山水，講究聲色對偶，開山水詩一派；代表作《登池上樓》《登江中孤嶼》《石壁精舍還湖中作》。後流放廣州，被詔棄市。',
      poetId: 'xielingyun', related: ['xiexuan', 'yanyanzhi', 'baozhao', 'liuyiqing', 'songwendi', 'shenyue', 'zhongrong', 'libai']
    }
  };
  Object.keys(fix).forEach(id => {
    const i = PERSONS.findIndex(p => p.id === id);
    if (i >= 0) PERSONS[i] = fix[id]; else PERSONS.push(fix[id]);
  });
})();


/* 詩脈 · 分類口徑統一層（1.3.3）
   不同數據批次裡，同一朝代或體裁常被寫成不同的細分標籤：
   「唐」「唐 · 盛唐」「盛唐」；「七言絕句」「樂府 · 七言古詩」「詞 · 慢詞」……
   作品庫若直接按原始字符串分組，會拆出 18 個朝代、68 個體裁，選「唐」漏掉盛唐晚唐，
   兩兩組合大量為空。這裡為篩選補充統一口徑的 dynastyGroup / formGroup，
   原始細分標籤（w.dynasty / w.form、p.dynasty）保留，繼續用於卡片與詳情展示。 */

const TAXONOMY = {
  dynasties: ['先秦', '漢', '東晉', '唐', '五代', '北宋', '南宋', '元', '明', '清'],
  forms: ['絕句', '律詩', '古體詩', '樂府', '歌行', '楚辭', '詞', '散曲', '戲曲', '賦', '駢文', '銘文', '楹聯', '散文'],

  /* 朝代的細分標籤（「唐 · 盛唐」「南唐 · 宋」「南宋末」）歸入標準朝代 */
  dynastyOf(label){
    const s = String(label == null ? '' : label).trim();
    if (!s) return '其他';
    if (s.includes('戰國') || s.includes('先秦')) return '先秦';
    if (s.includes('東漢') || s.includes('漢')) return '漢';
    if (s.includes('東晉') || s.includes('西晉') || s.includes('魏晉') || s.includes('三國魏') || s.includes('南朝') || s.includes('北朝') || s.includes('隋')) return '東晉'; // 魏晉南北朝隋合為一組
    if (s.includes('南唐') || s.includes('五代')) return '五代';
    if (s.includes('北宋') && s.includes('南宋')) return '南宋'; // 兩宋之交：主要創作在南渡後
    if (s.includes('兩宋之交')) return '南宋';
    if (s.includes('北宋')) return '北宋';
    if (s.includes('南宋')) return '南宋';
    if (s.includes('唐')) return '唐';
    if (s.includes('元')) return '元';
    if (s.includes('明')) return '明';
    if (s.includes('清')) return '清';
    return s;
  },

  /* 先把 68 種原始體裁歸為 14 類，再在卡片標籤/詳情裡保留細分寫法 */
  formOf(label){
    const s = String(label == null ? '' : label).trim();
    if (!s) return '散文';
    if (s.includes('楚辭')) return '楚辭';
    if (/雜劇|戲曲|曲詞/.test(s)) return '戲曲';
    if (s.includes('散曲')) return '散曲';
    if (s.includes('題詞')) return '散文'; // 《牡丹亭記題詞》是序跋類散文
    if (s.includes('詞')) return '詞';
    if (s.includes('賦')) return '賦'; // 文賦、辭賦、賦
    if (s.includes('駢文')) return '駢文';
    if (s.includes('樂府')) return '樂府'; // 新樂府、樂府舊題、樂府·七言古詩等
    if (s.includes('歌行')) return '歌行';
    if (s.includes('絕句')) return '絕句'; // 五言/七言/六言絕句
    if (s.includes('律詩') || s.includes('排律')) return '律詩';
    if (/古詩|古體詩|敘事詩/.test(s)) return '古體詩';
    if (s === '銘') return '銘文';
    if (s.includes('楹聯')) return '楹聯';
    return '散文'; // 山水遊記、寓言小品、史論、書信、祭文、贈序等
  }
};

/* 少數跨代詩人的歸屬，按其主要創作期或作品朝代歸組 */
const POET_DYNASTY_GROUP = {
  wangmian: '元',      // 元末明初，作品《墨梅》《白梅》屬元
  songlian: '明',      // 元末明初，明代開國文臣，《送東陽馬生序》屬明
  zhangdai: '明',      // 明末清初，作品多為明亡前後所記
  liqingzhao: '南宋'   // 兩宋之交，主要詞作寫於南渡後
};

Object.values(WORKS).forEach(w => {
  w.dynastyGroup = TAXONOMY.dynastyOf(w.dynasty);
  w.formGroup = TAXONOMY.formOf(w.form);
});

POETS.forEach(p => {
  p.dynastyGroup = POET_DYNASTY_GROUP[p.id] || TAXONOMY.dynastyOf(p.dynasty);
});

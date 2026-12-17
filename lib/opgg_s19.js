// =========================================================================
// TFT S19.2 OP.GG 官方即時統計資料共用模組（同時供本機 server.js 與 Vercel Serverless 使用）
// 無需任何第三方套件，Node.js 18+ 原生支援
// =========================================================================
const OPGG_MCP_URL = 'https://mcp-api.op.gg/mcp';

// 94 位 S19 英雄中文名、費用與定位對照表
const HERO_META = {
  elise: { name: '伊莉絲', cost: 1, role: 'tank' },
  gnar: { name: '吶兒', cost: 1, role: 'dps' },
  katarina: { name: '卡特蓮娜', cost: 1, role: 'dps' },
  kayn: { name: '慨影', cost: 1, role: 'dps' },
  kennen: { name: '凱能', cost: 1, role: 'tank' },
  kobuko: { name: '柯布柯', cost: 1, role: 'tank' },
  lillia: { name: '莉莉亞', cost: 1, role: 'tank' },
  neeko: { name: '妮可', cost: 1, role: 'tank' },
  olaf: { name: '歐拉夫', cost: 1, role: 'tank' },
  sett: { name: '賽特', cost: 1, role: 'tank' },
  taric: { name: '塔里克', cost: 1, role: 'tank' },
  varus: { name: '法洛士', cost: 1, role: 'dps' },
  yunara: { name: '尤娜拉', cost: 1, role: 'dps' },
  ziggs: { name: '希格斯', cost: 1, role: 'dps' },
  zoe: { name: '柔依', cost: 1, role: 'dps' },
  annie: { name: '安妮', cost: 2, role: 'tank' },
  ashe: { name: '艾希', cost: 2, role: 'dps' },
  camille: { name: '卡蜜兒', cost: 2, role: 'tank' },
  ezreal: { name: '伊澤瑞爾', cost: 2, role: 'dps' },
  gragas: { name: '古拉格斯', cost: 2, role: 'tank' },
  illaoi: { name: '伊羅旖', cost: 2, role: 'tank' },
  jax: { name: '賈克斯', cost: 2, role: 'tank' },
  karthus: { name: '卡爾瑟斯', cost: 2, role: 'dps' },
  lucian: { name: '路西恩', cost: 2, role: 'dps' },
  lulu: { name: '露璐', cost: 2, role: 'support' },
  lux: { name: '拉克絲', cost: 2, role: 'dps' },
  nasus: { name: '納瑟斯', cost: 2, role: 'tank' },
  qiyana: { name: '姬亞娜', cost: 2, role: 'dps' },
  renataglasc: { name: '睿娜妲', cost: 2, role: 'support' },
  renekton: { name: '雷尼克頓', cost: 2, role: 'tank' },
  samira: { name: '煞蜜拉', cost: 2, role: 'dps' },
  seraphine: { name: '瑟菈紛', cost: 2, role: 'support' },
  tristana: { name: '崔絲塔娜', cost: 2, role: 'dps' },
  amumu: { name: '阿姆姆', cost: 3, role: 'tank' },
  bard: { name: '巴德', cost: 3, role: 'dps' },
  braum: { name: '布郎姆', cost: 3, role: 'tank' },
  briar: { name: '布萊爾', cost: 3, role: 'dps' },
  draven: { name: '達瑞文', cost: 3, role: 'dps' },
  ekko: { name: '艾克', cost: 3, role: 'tank' },
  evelynn: { name: '伊芙琳', cost: 3, role: 'dps' },
  galio: { name: '加里歐', cost: 3, role: 'tank' },
  ksante: { name: '卡桑帝', cost: 3, role: 'tank' },
  kaisa: { name: '凱莎', cost: 3, role: 'dps' },
  malzahar: { name: '瑪爾札哈', cost: 3, role: 'dps' },
  senna: { name: '姍娜', cost: 3, role: 'dps' },
  swain: { name: '斯溫', cost: 3, role: 'tank' },
  syndra: { name: '星朵拉', cost: 3, role: 'dps' },
  tibbers: { name: '泰貝爾', cost: 3, role: 'tank' },
  viego: { name: '維爾戈', cost: 3, role: 'dps' },
  ahri: { name: '阿璃', cost: 4, role: 'dps' },
  alistar: { name: '亞歷斯塔', cost: 4, role: 'tank' },
  alune: { name: '亞盧妮', cost: 4, role: 'support' },
  aurora: { name: '歐羅拉', cost: 4, role: 'dps' },
  garen: { name: '蓋倫', cost: 4, role: 'tank' },
  graves: { name: '葛雷夫', cost: 4, role: 'dps' },
  jhin: { name: '燼', cost: 4, role: 'dps' },
  jinx: { name: '吉茵珂絲', cost: 4, role: 'dps' },
  kayle: { name: '凱爾', cost: 4, role: 'dps' },
  leona: { name: '雷歐娜', cost: 4, role: 'tank' },
  locke: { name: '洛克', cost: 4, role: 'dps' },
  mel: { name: '梅爾', cost: 4, role: 'dps' },
  shyvana: { name: '希瓦娜', cost: 4, role: 'tank' },
  thresh: { name: '瑟雷西', cost: 4, role: 'tank' },
  vayne: { name: '汎', cost: 4, role: 'dps' },
  wukong: { name: '悟空', cost: 4, role: 'tank' },
  xayah: { name: '剎雅', cost: 4, role: 'dps' },
  yasuo: { name: '犽宿', cost: 4, role: 'dps' },
  yone: { name: '永恩', cost: 4, role: 'dps' },
  yorick: { name: '約瑞科', cost: 4, role: 'tank' },
  yuumi: { name: '悠咪', cost: 4, role: 'support' },
  zac: { name: '札克', cost: 4, role: 'tank' },
  akali_kda: { name: '阿卡莉 (K/DA)', cost: 5, role: 'dps' },
  akali_td: { name: '阿卡莉 (真傷)', cost: 5, role: 'dps' },
  aphelios: { name: '亞菲利歐', cost: 5, role: 'dps' },
  drmundo: { name: '蒙多醫生', cost: 5, role: 'tank' },
  gwen: { name: '關', cost: 5, role: 'dps' },
  janna: { name: '珍娜', cost: 5, role: 'support' },
  leesin: { name: '李星', cost: 5, role: 'tank' },
  missfortune: { name: '好運姐', cost: 5, role: 'dps' },
  mordekaiser: { name: '魔鬥凱薩', cost: 5, role: 'tank' },
  nidalee: { name: '奈德麗', cost: 5, role: 'dps' },
  nunu: { name: '努努和威朗普', cost: 5, role: 'tank' },
  pyke: { name: '派克', cost: 5, role: 'dps' },
  rell: { name: '銳兒', cost: 5, role: 'tank' },
  taliyah: { name: '塔莉雅', cost: 5, role: 'dps' },
  teemo: { name: '提摩', cost: 5, role: 'dps' },
  twistedfate: { name: '逆命', cost: 5, role: 'dps' },
  vi: { name: '菲艾', cost: 5, role: 'tank' },
  vladimir: { name: '弗拉迪米爾', cost: 5, role: 'dps' },
  zeri: { name: '婕莉', cost: 5, role: 'dps' },
  baronnashor: { name: '巴龍納許', cost: 7, role: 'tank' },
  rakan: { name: '銳空', cost: 7, role: 'tank' },
  smeech: { name: '史密奇', cost: 7, role: 'dps' },
  sona: { name: '索娜', cost: 7, role: 'support' }
};

// OP.GG 內部特質 key -> 本機繁中名稱對照（不分大小寫查表）
const TRAIT_KEY_MAP = {
  da_8bit19: '8-Bit',
  da_oceansong19: '沙灘流行',
  da_beachpop19: '沙灘流行',
  da_virtuosos19: '古典樂',
  da_classical19: '古典樂',
  da_edm19: 'EDM',
  da_heavenscale19: '古風',
  da_gufeng19: '古風',
  da_heartsteel19: '心鋼之聲',
  da_glitterbomb19: '超流行',
  da_hyperpop19: '超流行',
  da_illbeats19: 'Illbeats',
  da_ionicspark19: '離子火花',
  da_jazz19: '爵士樂',
  da_kda19: 'K/DA',
  da_pentakill19: '殺五社',
  da_rnb19: 'R&B',
  da_demonvision19: '搖滾',
  da_rock19: '搖滾',
  da_truedamage19: 'True Damage',
  da_arcanist19: '奧術大師',
  da_bodyguard19: '保鑣',
  da_choreographer19: '編舞家',
  da_collab19: '合作無間',
  da_encore19: '安可',
  da_frontman19: '主唱',
  da_hitmaker19: '金曲製造機',
  da_juggernaut19: '重裝戰士',
  da_manager19: '經紀人',
  da_prodigy19: '奇才',
  da_renegade19: '叛逆者',
  da_mosher19: '殺戮者',
  da_slayer19: '殺戮者',
  da_swiftstriker19: '迅捷打擊者',
  da_trickshot19: '魔術射手',
  // 18 個獨立藝人與傳奇專屬特質
  da_seraphine19_indietrait: '獨立音樂人',
  da_amumu19_uniquetrait: 'Emo',
  da_bard19_uniquetrait: '作曲家',
  da_garen19_uniquetrait: '鄉村樂',
  da_yuumi19_uniquetrait: '合成波',
  da_akali19_uniquetrait: '自由式',
  da_drmundo19_uniquetrait: '唱片大亨',
  da_gwen19_uniquetrait: '旋律之心',
  da_janna19_uniquetrait: '風祝福',
  da_leesin19_uniquetrait: '瑪麗亞奇',
  da_twistedfate19_uniquetrait: '迪斯可',
  da_nunu19_uniquetrait: '節奏大師',
  da_pyke19_uniquetrait: '炒熱大師',
  da_teemo19_uniquetrait: '探戈',
  da_taliyah19_uniquetrait: '炒熱大師',
  da_zeri19_uniquetrait: '哥德風',
  da_baronnashor19_uniquetrait: '一怪樂團',
  da_rakan19_uniquetrait: '男孩樂團',
  da_smeech19_uniquetrait: '炒熱大師',
  da_sona19_uniquetrait: '製作人'
};

function mapOpggTraitKey(key) {
  if (!key) return '';
  const hit = TRAIT_KEY_MAP[String(key).toLowerCase()];
  if (hit) return hit;
  return String(key).replace(/^DA_/, '').replace(/19(_UniqueTrait|_IndieTrait)?$/i, '');
}

function mapOpggHeroKey(key) {
  if (!key) return null;
  const special = {
    DA_AkaliKDA19: 'akali_kda',
    DA_Akali_TrueDamage19: 'akali_td',
    DA_19_Ahri: 'ahri',
    DA_Seraphine19_Indie: 'seraphine',
    TFT19_Seraphine: 'seraphine',
    DA_KSante19: 'ksante',
    DA_RenataGlasc19: 'renataglasc',
    DA_BaronNashor19: 'baronnashor',
    DA_DrMundo19: 'drmundo',
    DA_MissFortune19: 'missfortune',
    DA_TwistedFate19: 'twistedfate',
    DA_LeeSin19: 'leesin'
  };
  if (special[key]) return special[key];
  const cleaned = key.replace(/^DA_/, '').replace(/^TFT19_/, '').replace(/19$/, '').toLowerCase();
  return HERO_META[cleaned] ? cleaned : null;
}

async function fetchWithRetry(url, options, retries = 3, timeoutMs = 15000) {
  let lastErr = null;
  for (let attempt = 1; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res;
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      if (attempt < retries) {
        await new Promise(r => setTimeout(r, 800 * attempt));
      }
    }
  }
  throw lastErr || new Error('Network request failed');
}

async function callOpggMcp(toolName, args = {}) {
  const res = await fetchWithRetry(OPGG_MCP_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: Date.now(),
      method: 'tools/call',
      params: { name: toolName, arguments: args }
    })
  });
  const json = await res.json();
  if (json.error) throw new Error(json.error.message || 'OP.GG MCP error');
  const rawText = json.result?.content?.[0]?.text;
  if (!rawText) throw new Error('OP.GG MCP empty payload');
  return JSON.parse(rawText);
}

// 取得最新真實對局統計陣容 (OP.GG 官方 MCP 900萬+場實戰統計 + zh_TW 裝備字典)
async function fetchLiveMetaComps() {
  const [decksPayload, itemsPayload] = await Promise.all([
    callOpggMcp('tft_list_meta_decks', { client_app: 'TFT-S19-Simulator/19.2' }),
    callOpggMcp('tft_list_item_combinations', { lang: 'zh_TW', client_app: 'TFT-S19-Simulator/19.2' }).catch(() => ({ data: [] }))
  ]);

  const itemNameMap = {};
  (itemsPayload.data || []).forEach(it => {
    if (it.apiName && it.name) itemNameMap[it.apiName] = it.name;
  });

  const formatItem = (apiName) => {
    if (!apiName) return '';
    if (itemNameMap[apiName]) return itemNameMap[apiName];
    return apiName.replace(/^DA_/, '').replace(/Radiant$/, '(聖光)').replace(/19_Emblem$/, '徽章');
  };

  const metadata = decksPayload.metadata || {};
  const patchVersion = itemsPayload.version || '19.2';
  const totalGames = metadata.gameStatCounts || 0;
  const statDateTime = metadata.gameStatDateTime || new Date().toISOString();

  const comps = (decksPayload.data || []).map((d, idx) => {
    const mappedUnits = (d.units || []).map(u => {
      const heroId = mapOpggHeroKey(u.key);
      if (!heroId) return null;
      const meta = HERO_META[heroId];
      const col = Math.max(0, Math.min(6, ((u.cell && u.cell.x) ? u.cell.x : 1) - 1));
      const row = Math.max(0, Math.min(3, 4 - ((u.cell && u.cell.y) ? u.cell.y : 1)));
      const slot = row * 7 + col;
      return {
        heroId,
        meta,
        slot,
        tier: u.tier || 2,
        isCore: Boolean(u.isCore),
        priority: u.priority || 99,
        items: (u.items || []).filter(Boolean).map(formatItem)
      };
    }).filter(Boolean);

    const usedSlots = new Set();
    const positions = [];
    mappedUnits.forEach(u => {
      let s = u.slot;
      if (usedSlots.has(s)) {
        for (let k = 0; k < 28; k++) {
          if (!usedSlots.has(k)) { s = k; break; }
        }
      }
      usedSlots.add(s);
      u.slot = s;
      positions.push({ heroId: u.heroId, slot: s });
    });

    const champions = Array.from(new Set(mappedUnits.map(u => u.heroId)));
    const popNeeded = mappedUnits.reduce((sum, u) => sum + (u.heroId === 'baronnashor' ? 2 : 1), 0);
    const finalHeroSet = new Set(champions);

    const equippedUnits = [...mappedUnits].sort((a, b) => {
      if (a.isCore !== b.isCore) return a.isCore ? -1 : 1;
      if (a.priority !== b.priority) return a.priority - b.priority;
      if (b.items.length !== a.items.length) return b.items.length - a.items.length;
      return b.meta.cost - a.meta.cost;
    });

    const carryUnit = equippedUnits.find(u => u.meta.role === 'dps' && u.items.length > 0)
      || equippedUnits.find(u => u.meta.role === 'dps')
      || equippedUnits[0];
    const tankUnit = equippedUnits.find(u => u.meta.role === 'tank' && u.heroId !== carryUnit?.heroId && u.items.length > 0)
      || equippedUnits.find(u => u.meta.role === 'tank' && u.heroId !== carryUnit?.heroId)
      || equippedUnits[1] || carryUnit;

    const carryItemsDesc = carryUnit && carryUnit.items.length > 0
      ? carryUnit.items.join(' / ')
      : '依對局彈性配裝';
    const tankItemsDesc = tankUnit && tankUnit.items.length > 0
      ? tankUnit.items.join(' / ')
      : '狂徒 / 石像鬼 / 坦裝';

    const st = d.stat?.label || d.stat?.deck || {};
    const avg = st.avgPlacement !== undefined ? Number(st.avgPlacement).toFixed(2) : '-';
    const top4 = st.top4Rate !== undefined ? (st.top4Rate * 100).toFixed(1) + '%' : '-';
    const win = st.winRate !== undefined ? (st.winRate * 100).toFixed(1) + '%' : '-';
    const pick = st.pickRate !== undefined ? (st.pickRate * 100).toFixed(2) + '%' : '-';
    const samples = st.compsCount ? st.compsCount.toLocaleString('en-US') : '-';

    const rerollBadge = (d.badge || []).find(b => b.key === 'reroll');
    let playstyle = '';
    if (rerollBadge && rerollBadge.value) {
      const rl = Number(rerollBadge.value);
      playstyle = rl <= 6 ? `${rl} 等慢 D 三星` : (rl === 7 ? '7 等慢 D 三星' : `Fast ${rl} 營運`);
    } else {
      const threeStarUnits = mappedUnits.filter(u => u.tier === 3);
      const coreThreeStar = threeStarUnits.filter(u => u.isCore || u.items.length > 0);
      const refThree = coreThreeStar.length > 0 ? coreThreeStar : threeStarUnits;
      if (refThree.length > 0) {
        const maxThreeCost = Math.max(...refThree.map(u => u.meta.cost));
        if (maxThreeCost <= 1) playstyle = '5 等慢 D 三星';
        else if (maxThreeCost === 2) playstyle = '6 等慢 D 三星';
        else playstyle = '7 等慢 D 三星';
      } else {
        playstyle = popNeeded >= 9 ? 'Fast 9 營運' : `Fast ${Math.max(8, popNeeded)} 營運`;
      }
    }

    const parseStageData = (rawStage, fallbackLevel, label, timing) => {
      if (!rawStage || !Array.isArray(rawStage.units) || rawStage.units.length === 0) return null;
      const lvl = parseInt(rawStage.level, 10) || fallbackLevel;
      const seenHero = new Set();
      const usedStageSlots = new Set();
      const stageUnits = [];

      rawStage.units.forEach(u => {
        const hid = mapOpggHeroKey(u.characterId || u.key);
        if (!hid || seenHero.has(hid)) return;
        seenHero.add(hid);
        const col = Math.max(0, Math.min(6, ((u.cell && u.cell.x) ? u.cell.x : 1) - 1));
        const row = Math.max(0, Math.min(3, 4 - ((u.cell && u.cell.y) ? u.cell.y : 1)));
        let slot = row * 7 + col;
        if (usedStageSlots.has(slot)) {
          for (let k = 0; k < 28; k++) {
            if (!usedStageSlots.has(k)) { slot = k; break; }
          }
        }
        usedStageSlots.add(slot);
        stageUnits.push({
          heroId: hid,
          slot,
          isTemp: !finalHeroSet.has(hid)
        });
      });

      if (stageUnits.length === 0) return null;
      const stageTraits = (rawStage.traits || [])
        .filter(t => t.style > 0)
        .sort((a, b) => b.style - a.style || b.numUnits - a.numUnits)
        .map(t => `${t.numUnits} ${mapOpggTraitKey(t.key)}`);

      return {
        label: `${lvl} 等${label}`,
        level: Math.min(10, Math.max(lvl, stageUnits.reduce((s, u) => s + (u.heroId === 'baronnashor' ? 2 : 1), 0))),
        timing,
        traits: stageTraits,
        units: stageUnits
      };
    };

    const activeTraitList = (d.traits || [])
      .filter(t => t.style > 0)
      .sort((a, b) => b.style - a.style || b.numUnits - a.numUnits)
      .map(t => `${t.numUnits} ${mapOpggTraitKey(t.key)}`);

    const earlyStage = parseStageData(d.early, 5, '前期過渡', '2-5 ~ 3-2 階段');
    const midStage = parseStageData(d.middle, 7, '中期穩血', '3-5 ~ 4-1 階段');

    const derivedStages = [];
    if (earlyStage) {
      derivedStages.push(earlyStage);
    } else {
      const lowCore = [...mappedUnits].sort((a, b) => a.meta.cost - b.meta.cost).slice(0, Math.min(5, mappedUnits.length));
      if (lowCore.length > 0) {
        derivedStages.push({
          label: `${lowCore.length} 等前期核心`,
          level: Math.max(5, lowCore.length),
          timing: '2-5 ~ 3-2 階段',
          traits: ['優先抓低費本家核心'],
          units: lowCore.map(u => ({ heroId: u.heroId, slot: u.slot, isTemp: false })),
          tip: '前期直接用本家低費英雄過渡，不需大換陣；存 50 金後按節奏慢 D 追三星。'
        });
      }
    }

    if (midStage) {
      derivedStages.push(midStage);
    } else if (mappedUnits.length >= 7) {
      const midCore = [...mappedUnits].sort((a, b) => a.meta.cost - b.meta.cost).slice(0, 7);
      derivedStages.push({
        label: '7 等中期補強',
        level: 7,
        timing: '3-5 ~ 4-2 階段',
        traits: ['補齊中階主力與關鍵羈絆'],
        units: midCore.map(u => ({ heroId: u.heroId, slot: u.slot, isTemp: false })),
        tip: '主 C / 主坦追出關鍵星等後拉 7 補上核心羈絆，穩血準備上 8 補最後一塊拼圖。'
      });
    }

    const finalStageLevel = Math.max(8, Math.min(10, popNeeded));
    const finalStage = {
      label: `${finalStageLevel} 等最終成型`,
      level: finalStageLevel,
      timing: finalStageLevel >= 9 ? '5-1 以後衝 9 成型' : '4-2 ~ 4-5 抽乾成型',
      traits: activeTraitList,
      units: positions.map(p => ({ heroId: p.heroId, slot: p.slot, isTemp: false }))
    };
    derivedStages.push(finalStage);

    for (let i = 0; i < derivedStages.length; i++) {
      const cur = derivedStages[i];
      if (i === 0) {
        cur.swapIn = [];
        cur.swapOut = [];
      } else {
        const prevIds = new Set(derivedStages[i - 1].units.map(u => u.heroId));
        const curIds = new Set(cur.units.map(u => u.heroId));
        cur.swapOut = [...prevIds].filter(id => !curIds.has(id));
        cur.swapIn = [...curIds].filter(id => !prevIds.has(id));
      }
    }

    const tempUnitMap = new Map();
    derivedStages.slice(0, -1).forEach(stg => {
      stg.units.forEach(u => {
        if (!finalHeroSet.has(u.heroId)) {
          if (!tempUnitMap.has(u.heroId)) {
            tempUnitMap.set(u.heroId, { heroId: u.heroId, stages: [stg.level + '等'] });
          } else {
            tempUnitMap.get(u.heroId).stages.push(stg.level + '等');
          }
        }
      });
    });

    const lateAddedUnits = mappedUnits
      .filter(u => !(earlyStage && earlyStage.units.some(eu => eu.heroId === u.heroId)))
      .sort((a, b) => b.meta.cost - a.meta.cost);

    const allWithItems = equippedUnits.filter(u => u.items.length > 0);
    const usedTempHolders = new Set();
    const itemHolders = allWithItems.map((u, i) => {
      let roleLabel = '✨ 輔助/副核';
      if (u.heroId === carryUnit?.heroId) roleLabel = '👑 主C';
      else if (u.heroId === tankUnit?.heroId) roleLabel = '🛡️ 主坦';
      else if (u.meta.role === 'dps') roleLabel = '⚔️ 副C';
      else if (u.meta.role === 'tank') roleLabel = '🛡️ 副坦';

      let tempHolder = '';
      const inEarly = earlyStage && earlyStage.units.some(eu => eu.heroId === u.heroId);
      if (!inEarly && u.meta.cost >= 3 && earlyStage) {
        const sameRoleTemp = earlyStage.units.find(eu =>
          eu.isTemp && HERO_META[eu.heroId]?.role === u.meta.role && !usedTempHolders.has(eu.heroId)
        );
        const sameRoleKeep = earlyStage.units.find(eu =>
          !eu.isTemp && HERO_META[eu.heroId]?.role === u.meta.role && eu.heroId !== u.heroId && !usedTempHolders.has(eu.heroId)
        );
        const anyTemp = earlyStage.units.find(eu => eu.isTemp && !usedTempHolders.has(eu.heroId));
        const picked = sameRoleTemp || sameRoleKeep || anyTemp;
        if (picked) {
          usedTempHolders.add(picked.heroId);
          const hm = HERO_META[picked.heroId];
          tempHolder = picked.isTemp
            ? `前期由【${hm.name} (${hm.cost}費過渡)】先穿，後期賣掉轉裝`
            : `前期可暫給【${hm.name}】過渡，拆裝/換星再轉`;
        }
      }

      return {
        heroId: u.heroId,
        name: u.meta.name,
        cost: u.meta.cost,
        tier: u.tier,
        roleLabel,
        priority: (u.priority && u.priority < 90) ? u.priority : (i + 1),
        items: u.items,
        tempHolder
      };
    });

    const tempUnitsSummary = Array.from(tempUnitMap.values()).map(item => {
      const hm = HERO_META[item.heroId] || { name: item.heroId, cost: 1, role: 'dps' };
      const matchedHolder = itemHolders.find(ih => ih.tempHolder && ih.tempHolder.includes(`【${hm.name}`));
      const sameRoleLate = lateAddedUnits.find(lu => lu.meta.role === hm.role) || lateAddedUnits[0];
      const replacedBy = matchedHolder
        ? matchedHolder.name
        : (sameRoleLate ? sameRoleLate.meta.name : '高費最終核心');
      const reason = matchedHolder
        ? `打工穿【${matchedHolder.name}】裝備，後期賣出轉裝`
        : `前期湊羈絆穩血，中後期換成高費核心`;
      return {
        heroId: item.heroId,
        name: hm.name,
        cost: hm.cost,
        stage: item.stages.join('~'),
        replacedBy,
        reason
      };
    });

    const tempReasonLookup = Object.fromEntries(tempUnitsSummary.map(t => [t.heroId, t]));
    derivedStages.forEach((stg, idx) => {
      stg.units.forEach(u => {
        if (u.isTemp && tempReasonLookup[u.heroId]) {
          u.replacedBy = tempReasonLookup[u.heroId].replacedBy;
        }
      });
      if (!stg.tip) {
        if (idx === 0) {
          const tempNames = stg.units.filter(u => u.isTemp).map(u => HERO_META[u.heroId]?.name).filter(Boolean);
          stg.tip = tempNames.length > 0
            ? `前期穩血過渡陣；其中【${tempNames.join('、')}】為過渡卡（可放心打工穿裝，之後會換掉）。`
            : `前期即開始收集本家低費核心，存經濟準備中後期發力。`;
        } else if (idx === derivedStages.length - 1) {
          const threeStarNames = mappedUnits.filter(u => u.tier === 3).map(u => u.meta.name);
          stg.tip = threeStarNames.length > 0
            ? `最終成型陣！重點追三星：${threeStarNames.join('、')}，補齊高費掛件完成最終羈絆。`
            : `最終成型陣！換下所有過渡卡並把神裝轉給高費核心，按站位表對位敵方主C。`;
        } else {
          const outNames = stg.swapOut.map(id => HERO_META[id]?.name).filter(Boolean);
          const inNames = stg.swapIn.map(id => HERO_META[id]?.name).filter(Boolean);
          stg.tip = (outNames.length > 0 ? `換下 ${outNames.join('、')}，` : '')
            + (inNames.length > 0 ? `補進 ${inNames.join('、')} 過渡穩血。` : '補齊中期核心羈絆穩血。');
        }
      }
    });

    const rawTier = d.stat?.opTier || 'S';
    const displayTier = rawTier === 'OP' ? 'OP' : (['S', 'A+', 'A', 'B'].includes(rawTier) ? rawTier : 'S');

    const strategyParts = [];
    const threeStars = mappedUnits.filter(u => u.tier === 3).map(u => u.meta.name);
    if (threeStars.length > 0) strategyParts.push(`【必追三星】${threeStars.join('、')}`);
    if (tempUnitsSummary.length > 0) {
      strategyParts.push(`【過渡會換掉】${tempUnitsSummary.map(t => `${t.name}(→${t.replacedBy})`).join('、')}`);
    } else {
      strategyParts.push('【核心連貫】前期核心多數保留至成型，無需大換陣');
    }
    strategyParts.push(`【統計樣本】OP.GG 真實對局 ${samples} 場`);

    const rawName = (d.name && (d.name.zh_TW || d.name.zh_CN || d.name.en_US)) || `OP.GG 陣容 #${idx + 1}`;

    return {
      id: `opgg_live_${d.id || idx}`,
      isLiveApi: true,
      name: `🔥 ${rawName}`,
      tier: displayTier,
      source: `OP.GG 即時 (${patchVersion})`,
      stats: `平均 #${avg}｜前四率 ${top4}｜吃雞率 ${win}｜出場率 ${pick}｜樣本 ${samples} 場`,
      playstyle,
      teamCode: d.teamCode || '',
      coreTraits: activeTraitList.length > 0 ? activeTraitList.join(' ｜ ') : 'OP.GG 實戰成型陣',
      carry: {
        id: carryUnit ? carryUnit.heroId : champions[0],
        name: carryUnit ? `${carryUnit.meta.name} (${carryUnit.meta.cost}費${carryUnit.tier === 3 ? '3星' : ''})` : '主 C',
        desc: carryItemsDesc
      },
      tank: {
        id: tankUnit ? tankUnit.heroId : champions[0],
        name: tankUnit ? `${tankUnit.meta.name} (${tankUnit.meta.cost}費${tankUnit.tier === 3 ? '3星' : ''})` : '主坦',
        desc: tankItemsDesc
      },
      itemHolders,
      stages: derivedStages,
      tempUnitsSummary,
      strategy: strategyParts.join(' ｜ '),
      targetLevel: finalStageLevel,
      champions,
      positions
    };
  });

  return {
    version: patchVersion,
    fetchedAt: new Date().toISOString(),
    sourceStatDateTime: statDateTime,
    totalGamesAnalyzed: totalGames,
    sourceName: 'OP.GG Official Live API (mcp-api.op.gg)',
    comps
  };
}

module.exports = {
  HERO_META,
  TRAIT_KEY_MAP,
  mapOpggHeroKey,
  mapOpggTraitKey,
  fetchLiveMetaComps
};

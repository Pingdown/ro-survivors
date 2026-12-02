import { By, settings } from "../config/preferencias.js";
import { cl } from "./textos.en.js";
import { zE } from "./skills.es.js";
import { aN } from "./textos.ja.js";
import { RE } from "./nomes.ja.js";
import { tN } from "./textos.pt.js";
import { qE } from "./skills.pt.js";
import { oN } from "./textos.zh.js";

const LE = {
  Novice: "初心者",
  Swordsman: "劍士",
  Mage: "魔法師",
  Archer: "弓箭手",
  Acolyte: "服事",
  Thief: "盜賊",
  Merchant: "商人",
  Taekwon: "跆拳少年",
  Ninja: "忍者",
  Gunslinger: "神槍手",
  Knight: "騎士",
  Crusader: "十字軍",
  Wizard: "巫師",
  Sage: "賢者",
  Hunter: "獵人",
  Bard: "吟遊詩人",
  Dancer: "舞孃",
  Priest: "祭司",
  Monk: "武僧",
  Assassin: "刺客",
  Rogue: "流氓",
  Blacksmith: "鐵匠",
  Alchemist: "鍊金術師",
  "Star Gladiator": "拳聖",
  "Soul Linker": "悟靈士",
  Bash: "狂擊",
  "Magnum Break": "怒爆",
  "Sword Dance": "劍舞",
  Provoke: "挑釁",
  "Demoralizing Shout": "降低士氣的吶喊",
  "Shield Bash": "盾牌衝擊",
  "Sword Mastery": "單手劍使用熟練度",
  "Two-Hand Mastery": "雙手劍使用熟練度",
  Endure: "霸體",
  "Increase HP Recovery": "快速恢復",
  "Auto Berserk": "狂暴狀態",
  "Fatal Blow": "攻擊弱點",
  "Two-Hand Quicken": "雙手劍攻擊速度增加",
  Berserk: "狂暴",
  "Moving HP Recovery": "移動時恢復HP",
  "Shield Mastery": "盾牌精通",
  "Fire Bolt": "火箭術",
  "Cold Bolt": "冰箭術",
  "Lightning Bolt": "雷擊術",
  "Soul Strike": "聖靈召喚",
  "Napalm Beat": "心靈爆破",
  "Napalm Vulcan": "念力連擊",
  "Fire Wall": "火焰之壁",
  "Frost Diver": "冰凍術",
  Sight: "火狩",
  Sightrasher: "火之獵殺",
  Thunderstorm: "雷爆術",
  "Increase SP Recovery": "禪心",
  "Energy Coat": "能量外套",
  "Stone Curse": "石化術",
  Firestorm: "火焰風暴",
  "Deep Freeze": "深度冰凍",
  "Double Casting": "雙重施法",
  Clearcast: "清晰施法",
  "Electrical Mayhem": "電力混沌",
  "Fire Ball": "火球術",
  "Chain Lightning": "連鎖閃電",
  "Soul Drain": "吸魂術",
  "Double Strafe": "二連矢",
  "Arrow Shower": "箭雨",
  "Arrow Rain": "箭矢暴雨",
  "Arcane Shot": "奧術射擊",
  "Arrow Repel": "衝鋒箭",
  "Improve Concentration": "心神凝聚",
  "Arrow Crafting": "製作箭",
  "Sharp Shooting": "銳利射擊",
  "True Sight": "狙殺瞄準",
  "Wind Walk": "風之步",
  Heal: "治癒術",
  "Holy Light": "神聖之光",
  "Decrease AGI": "緩速術",
  Blessing: "天使之賜福",
  "Increase AGI": "加速術",
  "Increase AGI+": "加速術+",
  "Divine Protection": "天使之護",
  "Demon Bane": "天使之擊",
  "Mace Mastery": "權杖使用熟練度",
  "Iron Hand": "鐵沙掌",
  "Triple Attack": "六合拳",
  Investigate: "浸透勁",
  "Mana Recharge": "魔力回充",
  "Duple Light": "雙重之光",
  Retribution: "懲戒",
  Envenom: "施毒",
  "Sand Attack": "噴砂",
  "Throw Stone": "投擲石頭",
  Hiding: "隱匿",
  "Poison Bomb": "毒藥瓶",
  Shadowstep: "影步",
  "Fan of Knives": "飛刀扇",
  Caltrops: "撒菱",
  "Double Attack": "二刀連擊",
  "Improve Dodge": "殘影",
  Steal: "偷竊",
  "Enchant Deadly Poison": "致命塗毒",
  "Venom Splasher": "毒性感染",
  "Strip Armor": "卸除鎧甲",
  "Gangster Paradise": "流氓天國",
  "Adrenaline Rush": "速度激發",
  "Reject Sword": "劍刃反彈",
  Preserve: "自由保護",
  "Dimension Door": "次元之門",
  Mammonite: "金錢攻擊",
  "Cart Revolution": "手推車攻擊",
  "Crazy Uproar": "大聲吶喊",
  Overcharge: "高價賣出",
  Discount: "低價買進",
  "Enlarge Weight Limit": "負重量上升",
  "Zeny Rain": "金幣雨",
  "Cart Rush": "手推車衝撞",
  Vending: "露天商店",
  Pushcart: "手推車使用",
  "Cart Termination": "手推車終結技",
  "Weapon Research": "武器研究",
  "Hilt Binding": "武器保有",
  "Hammer Fall": "大地之擊",
  "Over Thrust": "凶砍",
  Meltdown: "野蠻凶砍",
  "Maximize Power": "武器值最大化",
  "Tornado Kick": "迴旋踢",
  "Heel Drop": "砸踢",
  Roundhouse: "轉身踢",
  "Counter Kick": "還擊踢",
  Sprint: "跑步",
  "Peaceful Break": "平安的休息",
  "Mild Wind": "溫和之風",
  "Warm Wind": "溫暖的風",
  Feeling: "感覺",
  Devil: "太陽和月亮和星星的惡魔",
  "Taekwon Mission": "太拳任務",
  Comfort: "平安感",
  Knowledge: "知識",
  "Soul Link": "靈魂連結",
  "Throw Shuriken": "投擲飛鏢",
  "Throw Kunai": "投擲飛刀",
  "Throw Huuma Shuriken": "投擲風魔飛鏢",
  "Flaming Petals": "火炎花",
  "Lightning Strike": "雷擊碎",
  "Dagger Throwing Practice": "飛刀修練",
  "Cicada Skin Shed": "金蟬脫殼",
  Soul: "靈魂",
  "Blaze Shuriken": "烈焰手裡劍",
  "Final Strike": "一閃擊",
  "Triple Action": "三連攻擊",
  "Rapid Shower": "五連擊",
  "Spread Attack": "火力全開",
  "Ground Drift": "四面埋伏",
  Tracking: "百步穿楊",
  "Single Action": "單槍射擊",
  "Snake Eye": "瞄準之眼",
  "Chain Action": "連鎖衝擊",
  "Madness Canceller": "瘋狂凱斯樂",
  Fling: "投擲硬幣",
  "Gatling Fever": "格林狂熱",
  Adjustment: "終極閃躲",
  "Heat Barrel": "熱槍管",
  "Fire Dance": "火之舞",
  "Full Buster": "全面破壞",
  Dust: "彈片四射",
  "Slug Shot": "獨頭彈射擊",
  "Platinum Alter": "白金祭壇",
  "Mass Spiral": "螺旋射擊",
  "Banishing Buster": "驅逐爆破",
  "Magical Bullet": "魔術彈",
  "Fallen Angel": "墮天使",
  "Hammer of God": "神之鎚",
  Riding: "騎乘術",
  "Cavalier Mastery": "騎兵修練",
  "Brandish Spear": "騎乘攻擊",
  "Charge Attack": "衝鋒攻擊",
  Pierce: "連刺攻擊",
  "Spear Boomerang": "投擲長矛攻擊",
  "Counter Attack": "反擊",
  "Bowling Bash": "怪物互擊",
  "Spear Quicken": "長矛加速術",
  "Spear Mastery": "長矛使用熟練度",
  "Spiral Pierce": "螺旋擊刺",
  "Grand Peco": "神聖大嘴鳥",
  "Shield Charge": "盾擊",
  "Holy Cross": "聖十字攻擊",
  "Grand Cross": "聖錘 十字星",
  "Shield Boomerang": "迴旋盾擊",
  "Auto Guard": "自動防禦",
  Faith: "信任",
  Gospel: "聖音",
  Defender: "光之盾",
  "Reflect Shield": "反射盾",
  Providence: "神祐之光",
  Devotion: "犧牲",
  "Meteor Storm": "隕石術",
  "Fire Pillar": "火柱攻擊",
  "Frost Nova": "霜凍之術",
  "Storm Gust": "暴風雪",
  "Jupitel Thunder": "雷鳴術",
  "Lord of Vermilion": "怒雷強擊",
  Volcano: "火元素領域",
  Deluge: "水元素領域",
  "Earth Spike": "地震術",
  "Heaven's Drive": "崩裂術",
  Hindsight: "自動念咒",
  Abracadabra: "隨機技能",
  "Advanced Book": "進化之書",
  Dragonology: "龍知識",
  "Spell Breaker": "念咒拆除",
  "Soul Burn": "靈魂燃燒",
  "Blitz Beat": "閃電衝擊",
  Detecting: "獵鷹尋敵",
  "Claymore Trap": "爆散陷阱",
  Sandman: "睡魔陷阱",
  "Beast Strafing": "動物猛擊",
  "Phantasmic Arrow": "幻影箭",
  "Falconry Mastery": "馴鷹術",
  "Falcon Assault": "獵鷹突擊",
  "Trap Research": "陷阱研究",
  "Ankle Snare": "定位陷阱",
  "Freezing Trap": "霜凍陷阱",
  "Blast Mine": "定時爆炸陷阱",
  "Beast Bane": "動物殺手",
  "Arrow Vulcan": "奧義箭亂舞",
  Dissonance: "不諧和音",
  Lullaby: "搖籃曲",
  "A Drum on the Battlefield": "戰鼓震天",
  "Invulnerable Siegfried": "不死神齊格弗里德",
  "Musical Lesson": "操控樂器",
  "Dancing Lesson": "練習舞蹈",
  "Wink of Charm": "眨眼之誘",
  "Service for You": "為您服務",
  "Eternal Chaos": "永遠的混沌",
  "A Poem of Bragi": "布萊奇之詩",
  "Apple of Idun": "伊登的蘋果",
  "Assassin Cross of Sunset": "刺客的黃昏",
  "A Whistle": "吹口哨",
  "Mr. Kim A Rich Man": "經驗值倍增",
  "Frost Joke": "冷笑話",
  Encore: "安可",
  "Loki's Veil": "洛奇的悲鳴",
  Sanctuary: "光耀之堂",
  "Safety Wall": "暗之障壁",
  Benedictio: "聖母之祈福",
  "Magnus Exorcismus": "十字驅魔攻擊",
  "Impositio Manus": "神威祈福",
  Magnificat: "聖母之頌歌",
  "Call Spirits": "蓄氣",
  "Finger Offensive": "彈指神通",
  "Chain Combo": "連環全身掌",
  "Combo Finish": "猛龍誇強",
  Fury: "爆氣",
  "Asura Strike": "阿修羅霸凰拳",
  Dodge: "移花接木",
  "Steel Body": "金剛不壞",
  "Body Relocation": "弓身彈影",
  "Blade Stop": "真劍百破道",
  "Ki Translation": "振氣注入",
  "Gate of Hell": "地獄之門",
  "Sonic Blow": "音速投擲",
  Grimtooth: "無影之牙",
  "Enchant Poison": "塗毒",
  "Venom Dust": "病毒散撥",
  Cloaking: "偽裝",
  "Venom Knife": "毒刃",
  "Katar Mastery": "拳刃修練",
  "Sonic Acceleration": "超音速投擲",
  "Meteor Assault": "黑暗瞬間",
  "Poison React": "毒性反彈",
  "Soul Destroyer": "心靈震波",
  "Back Stab": "背刺",
  Raid: "潛擊",
  "Divest Weapon": "卸除武器",
  Intimidate: "脅持",
  "Steal Coin": "偷錢",
  Graffiti: "塗鴉",
  Gangster: "惡棍",
  Snatcher: "強奪",
  Plagiarism: "抄襲",
  "Full Strip": "所有卸除",
  "Tunnel Drive": "潛遁",
  "Axe Tornado": "旋風斧",
  "Axe Boomerang": "回力斧",
  "Weapon Perfection": "無視體型攻擊",
  "Rush Quake": "衝擊震地",
  Greed: "貪婪",
  "Ore Discovery": "尋找礦石",
  "Skin Tempering": "強化火屬性",
  "Weapon Repair": "武器修理",
  "Acid Terror": "強酸攻擊",
  Demonstration: "火煙瓶投擲",
  "Call Homunculus": "生命體召喚",
  "Summon Flora": "生物調撥",
  "Potion Pitcher": "藥水投擲",
  "Chemical Protection": "化學保護",
  Alchemy: "融合試驗",
  Biotechnology: "生命工學研究",
  Cultivation: "培養",
  Pharmacy: "配藥",
  "Twilight Alchemy": "暮光鍊金",
  "Full Chemical Protection": "所有化學武器保護",
  "Warmth of the Sun": "太陽的溫暖",
  "Solar Burst": "太陽爆發",
  "Full Moon Kick": "滿月踢",
  "New Moon Kick": "新月踢",
  "Falling Star": "流星墜落",
  "Union of the Sun, Moon and Stars": "太陽和月亮和星星的融合",
  "Knowledge of the Stars": "太陽和月亮和星星的知識",
  "Spirit of the Knight": "騎士的靈魂",
  "Spirit of the Wizard": "巫師的靈魂",
  "Spirit of the Priest": "祭司的靈魂",
  "Spirit of the Hunter": "獵人的靈魂",
  "Spirit of the Star": "拳聖的靈魂",
  "Spirit of the Monk": "武道家的靈魂",
  "Spirit of the Crusader": "十字軍的靈魂",
  "Spirit of the Assassin": "刺客的靈魂",
  "Spirit of the Sage": "賢者的靈魂",
  "Spirit of the Blacksmith": "鐵匠的靈魂",
  "Spirit of the Alchemist": "鍊金術師的靈魂",
  "Spirit of the Bard and Dancer": "吟遊詩人和舞孃的靈魂",
  "Spirit of the Soul Linker": "悟靈士的靈魂",
  "Vulture's Eye": "鷹眼",
  "Owl's Eye": "梟之眼",
  Ruwach: "光獵",
  "Signum Crucis": "天使之光",
  "Aqua Benedicta": "天使之淚",
  Angelus: "天使之護",
  Kihop: "氣合",
  Desperado: "亡命之徒",
  "Peco Peco": "大嘴鳥",
  Vanilmirth: "凡尼米斯",
  Esma: "艾斯麻",
  Estin: "艾斯提",
  Estun: "艾斯敦",
  Kaizel: "凱易哲",
  Kaahi: "凱阿希",
  Kaupe: "凱誣僕",
  Kaina: "凱伊那",
  Kaite: "凱易特",
  Meditatio: "冥想術",
  Assumptio: "聖母之祈福",
  Basilica: "聖域",
  "Lex Divina": "神聖沉默",
  "Lex Aeterna": "永恆之語",
  Suffragium: "讚美詩",
  Oratio: "祈禱之語",
  Eucharistica: "聖餐",
  Clementia: "慈悲",
  Silentium: "靜默",
  Judex: "審判",
  Aspersio: "聖水祝福",
  Kyrie: "霸邪之陣",
  "Zeny Nage": "擲錢術",
  Hyousensou: "冰閃槍",
  Izayoi: "十六夜",
  Kasumikiri: "霞斬",
  "Tatami Gaeshi": "翻疊",
  Yamikumo: "闇雲",
  "Bull's Eye": "正中紅心",
  "Fortune's Kiss": "幸運之吻",
  "Please Don't Forget Me": "請別忘了我",
  Angeling: "天使波利",
  "Archer Skeleton": "邪骸弓箭手",
  "Baby Desert Wolf": "沙漠幼狼",
  Baphomet: "巴風特",
  Bigfoot: "大腳熊",
  "Biting Tarou": "啃咬白鼠",
  Boa: "青蛇",
  Bongun: "妖道",
  "Burrowing Tarou": "鑽地白鼠",
  "Cat O' Nine Tails": "狂暴月夜貓",
  Chonchon: "蒼蠅",
  "Chung E": "小青",
  Condor: "禿鷹",
  Cornutus: "卡那多斯",
  Cramp: "藍鼠",
  Creamy: "克瑞米",
  "Dancing Dragon": "舞獅",
  Deviace: "狄奧斯",
  Deviling: "惡魔波利",
  Dokebi: "土人",
  "Dragon Fly": "龍蠅",
  Coco: "可可",
  Petite: "小龍",
  Flora: "食人花",
  Argos: "毒蜘蛛",
  Argiope: "巨蜈蚣",
  "Kobold Archer": "弓箭犬妖",
  "Kobold Leader": "犬妖首領",
  "Goblin Archer": "哥布靈弓箭手",
  "Goblin Steamrider": "蒸汽哥布靈",
  "Goblin Leader": "哥布靈首領",
  "Goblin King": "哥布靈王",
  "Kobold Banner": "犬妖戰旗",
  "Axe Kobold": "大斧犬妖頭目",
  "Hammer Kobold": "鐵鎚犬妖頭目",
  "Mace Kobold": "狼牙棒犬妖頭目",
  "Dragon Tail": "刺尾蜻蜓",
  Drainliar: "紅蝙蝠",
  Drake: "海盜之王",
  Drops: "土波利",
  Eclipse: "藍瘋兔",
  Eddga: "虎王",
  "Elder Willow": "長老樹精",
  "Evil Snake Lord": "蛇王",
  Fabre: "綠棉蟲",
  Familiar: "吸血蝙蝠",
  Ghostring: "幽靈波利",
  Goblin: "刺刀哥布靈",
  "Golden Thief Bug": "黃金蟲",
  "Greatest General": "將軍魔碑",
  "High Orc": "獸人戰士長",
  Hornet: "蜂兵",
  Horong: "鬼火",
  Hydra: "海葵",
  Hyegun: "妖君",
  "Ink Serpent": "墨蛇",
  "Iron Fist": "鐵蠍",
  Kapha: "釣魚河童",
  "King Dramoh": "大腳龍蝦",
  Kobold: "大斧犬妖",
  Kraken: "魔鬼大烏賊",
  "Kraken Leg": "魔鬼大烏賊腳",
  Kukre: "庫克雷",
  "Leaf Cat": "群葉貓",
  "Live Peach Tree": "猴桃木",
  Lunatic: "瘋兔",
  Mandragora: "曼陀蘿魔花",
  Marina: "水母",
  "Marine Sphere": "氣泡蟲",
  Marse: "烏賊",
  Mastering: "波利之王",
  Merman: "人魚士兵",
  "Moonlight Flower": "月夜貓",
  Munak: "殭屍",
  "Nine Tail": "九尾狐",
  Obeaune: "人魚",
  "Orc Hero": "獸人英雄",
  "Orc Lady": "獸人女戰士",
  "Orc Skeleton": "邪骸獸人",
  "Orc Warrior": "獸人戰士",
  Osiris: "俄塞里斯",
  "Peco Peco Egg": "大嘴鳥蛋",
  Penomena: "梅納海葵",
  Phen: "劍魚",
  Picky: "小雞",
  "Pirate Skeleton": "邪骸海盜",
  "Plague Tarou": "瘟疫白鼠",
  Plankton: "漂浮蟲",
  "Poison Spore": "毒魔菇",
  Poporing: "波波利",
  Poring: "波利",
  Pupa: "蟲蛹",
  "Rice Cake Boy": "元宵童子",
  Rocker: "搖滾蝗蟲",
  "Roda Frog": "羅達蛙",
  "Savage Babe": "小野豬",
  Skeleton: "邪骸戰士",
  "Skeleton General": "邪骸戰士長",
  Smokie: "狸貓",
  Sohee: "鬼女",
  "Soldier Skeleton": "邪骸士兵",
  Spore: "魔菇",
  "Spring Rabbit": "彈簧兔",
  "Stone Shooter": "石砲火樹",
  Strouf: "海神",
  "Sword Fish": "異變魚",
  Tarou: "白鼠",
  "The Paper": "紙妖",
  "Thief Bug": "盜蟲",
  "Thief Bug Egg": "盜蟲卵",
  "Thief Bug Female": "母盜蟲",
  Toad: "蛙王",
  Vadon: "螃蟹",
  "Vagabond Wolf": "流浪之狼",
  Vocal: "蝗蟲之王",
  Wanderer: "邪骸浪人",
  Whisper: "白幽靈",
  "White Lady": "白素貞",
  Willow: "樹精",
  Wolf: "狼",
  "Wooden Golem": "機木人",
  Wormtail: "森靈",
  Zombie: "腐屍",
};
const QY = [
  { id: "es", name: "Español" },
  { id: "en", name: "English" },
  { id: "zh-TW", name: "繁體中文" },
  { id: "pt-BR", name: "Português (BR)" },
  { id: "ja", name: "日本語" },
];
const DE = { es: null, en: cl, "zh-TW": oN, "pt-BR": tN, ja: aN };
const sN = { es: null, en: null, "zh-TW": cl, "pt-BR": cl, ja: cl };
function ZY() {
  return settings.lang === "es" ? "es-ES" : settings.lang === "en" ? "en-GB" : settings.lang;
}
function eX(t, e, a, o, s) {
  return settings.lang === "es"
    ? t
    : settings.lang === "zh-TW" && a
      ? a
      : settings.lang === "pt-BR" && o
        ? o
        : settings.lang === "ja" && s
          ? s
          : e;
}
function translate(t, e) {
  const a = DE[settings.lang],
    o = a ? (a[t] ?? Cp(t)) : FE(t);
  return e ? o.replace(/\{(\w+)\}/g, (s, n) => (n in e ? String(e[n]) : s)) : o;
}
function Pf(t) {
  const regExp = new RegExp(
      `(?<![\\p{L}'])(${Object.keys(t)
        .sort((o, s) => s.length - o.length)
        .map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|")})(?![\\p{L}'+]| \\p{Lu})`,
      "gu",
    ),
    map = new Map();
  return (o) => {
    let s = map.get(o);
    if (s === undefined) {
      s = o.replace(regExp, (n) => t[n]);
      if (map.size > 5e3) {
        map.clear();
      }
      map.set(o, s);
    }
    return s;
  };
}
const nN = Object.fromEntries(Object.entries(zE).map(([key, value]) => [value, key]));
const rN = Object.fromEntries(Object.entries(LE).map(([key, value]) => [value, key]));
const iN = Object.fromEntries(Object.entries(qE).map(([key, value]) => [value, key]));
const lN = Object.fromEntries(Object.entries(RE).map(([key, value]) => [value, key]));
const FE = Pf(zE);
const dN = Pf(LE);
const cN = Pf(qE);
const uN = Pf(RE);
function Cp(t) {
  const lang = settings.lang;
  return lang === "zh-TW"
    ? dN(cl[t] ?? t)
    : lang === "pt-BR"
      ? cN(cl[t] ?? t)
      : lang === "ja"
        ? uN(cl[t] ?? t)
        : t;
}
function aX(t) {
  const e =
    settings.lang === "es"
      ? nN
      : settings.lang === "zh-TW"
        ? rN
        : settings.lang === "pt-BR"
          ? iN
          : settings.lang === "ja"
            ? lN
            : null;
  return (e == null ? undefined : e[t]) ?? "";
}
const mN = ["title", "aria-label", "placeholder"];
let Yp = null;
let BE = [];
function hN() {
  var e, a;
  Yp = [];
  const treeWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let o = treeWalker.nextNode(); o; o = treeWalker.nextNode()) {
    if (
      ((e = o.nodeValue) == null ? undefined : e.trim()) &&
      ((a = o.parentElement) == null ? undefined : a.tagName) !== "SCRIPT"
    ) {
      Yp.push({ node: o, es: o.nodeValue });
    }
  }
  for (const o of document.body.querySelectorAll("*"))
    for (const s of mN) {
      const attribute = o.getAttribute(s);
      if (attribute) {
        BE.push({ el: o, attr: s, es: attribute });
      }
    }
}
function pN() {
  if (!Yp) {
    hN();
  }
  for (const { node, es } of Yp) {
    const a = es.trim();
    node.nodeValue = es.replace(a, translate(a));
  }
  for (const { el, attr, es } of BE) el.setAttribute(attr, translate(es));
  document.documentElement.lang = settings.lang;
}
function tX() {
  let t = null;
  By((e) => {
    if (e.lang !== t) {
      t = e.lang;
      pN();
      window.dispatchEvent(new Event("ro-lang"));
    }
  });
}
const Fb = new WeakMap();
function Wn(t, e) {
  for (const a of e) {
    const o = t[a];
    if (typeof o == "string") {
      (Fb.get(t) ?? Fb.set(t, {}).get(t))[a] = o;
      Object.defineProperty(t, a, { get: () => translate(o), enumerable: true, configurable: true });
    }
  }
  return t;
}
function t1(t, e) {
  var a;
  return ((a = Fb.get(t)) == null ? undefined : a[e]) ?? String(t[e]);
}
function jE() {
  return settings.lang === "es" || settings.lang === "pt-BR";
}
function formatDecimal(t, e = 1) {
  const a = String(Math.round(t * 10 ** e) / 10 ** e);
  return jE() ? a.replace(".", ",") : a;
}
const IE = /\d+(?:,\d+)?/g;
function fN(t) {
  let e = 0;
  return t.replace(IE, () => `{${e++}}`);
}
function translateText(t) {
  const e = DE[settings.lang];
  if (!e) return FE(t);
  const a = sN[settings.lang];
  if (e[t]) return e[t];
  if (a != null && a[t]) return Cp(t);
  const match = t.match(IE) ?? [],
    s = fN(t),
    n = e[s] ?? (a != null && a[s] ? Cp(s) : undefined);
  return n
    ? jE()
      ? n.replace(/\{(\d+)\}/g, (r, i) => match[+i] ?? r)
      : n.replace(/\{(\d+)\}/g, (r, i) => (match[+i] ?? r).replace(",", "."))
    : Cp(t);
}

export { QY, Wn as Wn_2, ZY, aX, eX, formatDecimal, jE, t1 as t1_2, tX, translate, translateText };

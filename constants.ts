import { TarotCard } from './types';

export const MAJOR_ARCANA: Omit<TarotCard, 'isReversed'>[] = [
  { id: 0, name: "愚人 (The Fool)", imageKeyword: "tarot fool", meaningUpright: "新的开始，天真，自发性", meaningReversed: "鲁莽，冒险，错误的选择" },
  { id: 1, name: "魔术师 (The Magician)", imageKeyword: "tarot magician", meaningUpright: "显化，机智，力量", meaningReversed: "操纵，计划不周，潜能未发" },
  { id: 2, name: "女祭司 (The High Priestess)", imageKeyword: "tarot high priestess", meaningUpright: "直觉，神圣知识，神性阴性", meaningReversed: "秘密，与直觉断联，退缩" },
  { id: 3, name: "皇后 (The Empress)", imageKeyword: "tarot empress", meaningUpright: "女性魅力，美丽，自然，滋养", meaningReversed: "创造力受阻，依赖他人" },
  { id: 4, name: "皇帝 (The Emperor)", imageKeyword: "tarot emperor", meaningUpright: "权威，体制，结构", meaningReversed: "支配，过度控制，缺乏纪律" },
  { id: 5, name: "教皇 (The Hierophant)", imageKeyword: "tarot hierophant", meaningUpright: "精神智慧，宗教信仰，从众", meaningReversed: "个人信仰，自由，挑战现状" },
  { id: 6, name: "恋人 (The Lovers)", imageKeyword: "tarot lovers", meaningUpright: "爱，和谐，关系，价值观一致", meaningReversed: "自爱，不和谐，失衡，价值观错位" },
  { id: 7, name: "战车 (The Chariot)", imageKeyword: "tarot chariot", meaningUpright: "控制，意志力，成功，行动", meaningReversed: "缺乏自律，对立，缺乏方向" },
  { id: 8, name: "力量 (Strength)", imageKeyword: "tarot strength", meaningUpright: "力量，勇气，说服，影响", meaningReversed: "内在力量，自我怀疑，低能量" },
  { id: 9, name: "隐士 (The Hermit)", imageKeyword: "tarot hermit", meaningUpright: "反省，内省，独处，内在指引", meaningReversed: "孤立，寂寞，退缩" },
  { id: 10, name: "命运之轮 (Wheel of Fortune)", imageKeyword: "tarot wheel of fortune", meaningUpright: "好运，业力，生命周期，命运", meaningReversed: "厄运，抗拒改变，打破循环" },
  { id: 11, name: "正义 (Justice)", imageKeyword: "tarot justice", meaningUpright: "正义，公平，真理，因果", meaningReversed: "不公，缺乏责任感，不诚实" },
  { id: 12, name: "倒吊人 (The Hanged Man)", imageKeyword: "tarot hanged man", meaningUpright: "暂停，投降，放手，新视角", meaningReversed: "延误，抵抗，停滞，优柔寡断" },
  { id: 13, name: "死神 (Death)", imageKeyword: "tarot death", meaningUpright: "结束，改变，转变，过渡", meaningReversed: "抗拒改变，个人转变，内在净化" },
  { id: 14, name: "节制 (Temperance)", imageKeyword: "tarot temperance", meaningUpright: "平衡，适度，耐心，目的", meaningReversed: "失衡，过度，自我疗愈，重新调整" },
  { id: 15, name: "恶魔 (The Devil)", imageKeyword: "tarot devil", meaningUpright: "阴影自我，依恋，成瘾，限制", meaningReversed: "释放限制性信念，探索黑暗思想，超脱" },
  { id: 16, name: "高塔 (The Tower)", imageKeyword: "tarot tower", meaningUpright: "突变，剧变，混乱，启示", meaningReversed: "个人转变，恐惧改变，避免灾难" },
  { id: 17, name: "星星 (The Star)", imageKeyword: "tarot star", meaningUpright: "希望，信仰，目标，更新", meaningReversed: "缺乏信仰，绝望，自我信任缺失" },
  { id: 18, name: "月亮 (The Moon)", imageKeyword: "tarot moon", meaningUpright: "幻觉，恐惧，焦虑，潜意识", meaningReversed: "释放恐惧，压抑情绪，内心困惑" },
  { id: 19, name: "太阳 (The Sun)", imageKeyword: "tarot sun", meaningUpright: "积极，快乐，温暖，成功", meaningReversed: "内在小孩，情绪低落，过度乐观" },
  { id: 20, name: "审判 (Judgement)", imageKeyword: "tarot judgement", meaningUpright: "审判，重生，内在召唤，宽恕", meaningReversed: "自我怀疑，忽视召唤" },
  { id: 21, name: "世界 (The World)", imageKeyword: "tarot world", meaningUpright: "完成，整合，成就，旅行", meaningReversed: "寻求个人了结，捷径，延误" },
];

export const ZODIAC_SIGNS = [
  "白羊座 (Aries)", "金牛座 (Taurus)", "双子座 (Gemini)", "巨蟹座 (Cancer)", 
  "狮子座 (Leo)", "处女座 (Virgo)", "天秤座 (Libra)", "天蝎座 (Scorpio)", 
  "射手座 (Sagittarius)", "摩羯座 (Capricorn)", "水瓶座 (Aquarius)", "双鱼座 (Pisces)"
];

export const CHINESE_ZODIAC = [
  "鼠 (Rat)", "牛 (Ox)", "虎 (Tiger)", "兔 (Rabbit)", 
  "龙 (Dragon)", "蛇 (Snake)", "马 (Horse)", "羊 (Goat)", 
  "猴 (Monkey)", "鸡 (Rooster)", "狗 (Dog)", "猪 (Pig)"
];
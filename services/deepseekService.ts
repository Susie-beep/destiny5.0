import { PersonData, CompatibilityReport, TarotCard, Dimension } from '../types';

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || 'xsw@#EDCVFR$';
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';

const getClient = () => {
  if (!DEEPSEEK_API_KEY) {
    throw new Error("API Key is missing.");
  }
  return {
    apiKey: DEEPSEEK_API_KEY,
    baseUrl: DEEPSEEK_API_URL
  };
};

export const analyzeCompatibility = async (p1: PersonData, p2: PersonData, dimensions: Dimension[]): Promise<CompatibilityReport> => {
  const client = getClient();
  
  // Construct data string based on selected dimensions
  const buildPersonString = (p: PersonData) => {
    let s = `性别: ${p.gender}\n`;
    if (dimensions.includes('mbti')) s += `MBTI人格: ${p.mbti}\n`;
    if (dimensions.includes('zodiac')) s += `星座: ${p.zodiac}\n`;
    if (dimensions.includes('shengxiao')) s += `生肖: ${p.shengxiao}\n`;
    if (dimensions.includes('bloodType')) s += `血型: ${p.bloodType}\n`;
    if (dimensions.includes('bazi')) s += `出生日期: ${p.birthDate} 时间: ${p.birthTime} (用于八字分析)\n`;
    if (dimensions.includes('career')) s += `职业: ${p.career}\n`;
    return s;
  };

  const prompt = `
    请分析以下两个人的情感/恋爱契合度，请使用中文回答：
    
    甲方 (你):
    ${buildPersonString(p1)}

    乙方 (Ta):
    ${buildPersonString(p2)}

    请仅基于用户选择的以下维度进行深度分析：
    ${dimensions.join(', ')}

    要求：
    - 仅对上文提到的已选择维度提供评分（0-100）和详细描述。
    - 如果某个维度未被选择，请在返回的JSON中对应分数为 0。
    - 提供一个基于已选维度的总分 (0-100)。
    - 提供一个带有神秘感和洞察力的总结。
    - 提供对这段关系的建设性建议。
    - 返回严格的JSON格式， don't包含 any extra text.
    - Ensure the returned JSON contains all the following fields, even if some dimensions are not selected:
      {
        "overallScore": number,
        "summary": string,
        "breakdown": {
          "zodiac": {"score": number, "description": string},
          "mbti": {"score": number, "description": string},
          "bloodType": {"score": number, "description": string},
          "bazi": {"score": number, "description": string},
          "career": {"score": number, "description": string},
          "shengxiao": {"score": number, "description": string}
        },
        "advice": string
      }
  `;

  const response = await fetch(client.baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${client.apiKey}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: "你是一位精通中西方命理、占星学和心理学的大师。请根据用户提供的有限信息进行最大程度的推演。If某项数据未提供，则跳过该项分析。Please以严格的JSON格式 return result，don't include any extra texts. Ensure all required fields are returned, even if some dimensions are not selected."
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      response_format: { type: "json_object" }
    })
  });

  if (!response.ok) {
    throw new Error(`DeepSeek API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  
  if (!data.choices || !data.choices[0]?.message?.content) {
    throw new Error("神谕未至，请稍后再试。");
  }

  try {
    const result = JSON.parse(data.choices[0].message.content) as CompatibilityReport;
    return result;
  } catch (e) {
    console.error("Failed to parse DeepSeek response:", data.choices[0].message.content);
    throw new Error("解析响应失败，请稍后重试。");
  }
};

export const interpretTarotReading = async (cards: TarotCard[]): Promise<string> => {
  const client = getClient();
  
  const cardDescriptions = cards.map((c, i) => 
    `第 ${i + 1} 张牌: ${c.name} (${c.isReversed ? "逆位" : "正位"})`
  ).join('\n');

  const prompt = `
    用户在进行情感与缘分占卜时抽取了以下三张塔罗牌：
    ${cardDescriptions}
    
    请将这三张牌作为一个整体牌阵进行深度解读。
    
    请重点从以下两个角度进行分析：
    1. 【缘分运势】：两人之间的宿命感、连接深度或当下的能量状态。
    2. 【感情运势】：未来的发展趋势、可能遇到的挑战或机遇。

    请使用中文（简体）回答。
    语气要神秘、富有同理心，且带有传统塔罗师的智慧。
    不要使用星号(*)标记小标题，将小标题独立成行显示。
    Don't list each card's definition, but interpret their combined meaning.
  `;

  const response = await fetch(client.baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${client.apiKey}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: "你是一位拥有百年智慧的塔罗占卜师。你的解读直指人心，专注于爱情与宿命。请不要使用星号(*)标记小标题，将小标题独立成行显示。"
        },
        {
          role: 'user',
          content: prompt
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error(`DeepSeek API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  
  if (!data.choices || !data.choices[0]?.message?.content) {
    throw new Error("牌面沉默不语，请稍后再试。");
  }

  return data.choices[0].message.content;
};
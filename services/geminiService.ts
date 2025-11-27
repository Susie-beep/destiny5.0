import { GoogleGenAI, Type, Schema } from "@google/genai";
import { PersonData, CompatibilityReport, TarotCard, Dimension } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is available.");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeCompatibility = async (p1: PersonData, p2: PersonData, dimensions: Dimension[]): Promise<CompatibilityReport> => {
  const ai = getClient();
  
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
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      overallScore: { type: Type.NUMBER, description: "总体契合度分数 0-100" },
      summary: { type: Type.STRING, description: "一段富有神秘感和洞察力的中文总结，描述两人的缘分" },
      breakdown: {
        type: Type.OBJECT,
        properties: {
          zodiac: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              description: { type: Type.STRING, description: "星座维度的中文分析" }
            }
          },
          mbti: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              description: { type: Type.STRING, description: "MBTI人格维度的中文分析" }
            }
          },
          bloodType: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              description: { type: Type.STRING, description: "血型维度的中文分析" }
            }
          },
          bazi: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              description: { type: Type.STRING, description: "八字/五行维度的中文分析" }
            }
          },
          career: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              description: { type: Type.STRING, description: "职业与生活方式维度的中文分析" }
            }
          },
          shengxiao: {
             type: Type.OBJECT,
             properties: {
               score: { type: Type.NUMBER },
               description: { type: Type.STRING, description: "生肖维度的中文分析" }
             }
          }
        },
        required: ["zodiac", "mbti", "bloodType", "bazi", "career", "shengxiao"]
      },
      advice: { type: Type.STRING, description: "给这对情侣的建设性中文建议" }
    },
    required: ["overallScore", "summary", "breakdown", "advice"]
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema,
      systemInstruction: "你是一位精通中西方命理、占星学和心理学的大师。请根据用户提供的有限信息进行最大程度的推演。如果某项数据未提供，则跳过该项分析。",
    }
  });

  if (!response.text) {
    throw new Error("神谕未至，请稍后再试。");
  }

  return JSON.parse(response.text) as CompatibilityReport;
};

export const interpretTarotReading = async (cards: TarotCard[]): Promise<string> => {
  const ai = getClient();
  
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
    不要罗列每张牌的定义，而是综合解读它们组合在一起的意义。
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      systemInstruction: "你是一位拥有百年智慧的塔罗占卜师。你的解读直指人心，专注于爱情与宿命。",
    }
  });

  return response.text || "牌面沉默不语，请稍后再试。";
};

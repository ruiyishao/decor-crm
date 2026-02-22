import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { type, content, customerId } = await req.json();

    let prompt = "";
    let systemPrompt = "";

    switch (type) {
      case "summarize":
        systemPrompt = "你是一个专业的装修行业CRM助手，擅长分析客户沟通记录并生成简洁的摘要。";
        prompt = `请分析以下客户沟通记录，生成一份简洁的摘要（不超过50字），并判断客户情感倾向（积极/中性/消极）：\n\n沟通内容：${content}\n\n请以JSON格式返回：{"summary": "摘要", "sentiment": "positive/neutral/negative", "nextAction": "建议的下一步行动"}`;
        break;

      case "analyze_intent":
        systemPrompt = "你是一个专业的客户意向度分析专家，擅长根据客户信息评估装修意向度。";
        prompt = `请根据以下客户信息，分析其装修意向度（0-100分），并说明理由：\n\n客户信息：${content}\n\n请以JSON格式返回：{"score": 分数, "reason": "分析理由", "recommendation": "跟进建议"}`;
        break;

      case "generate_profile":
        systemPrompt = "你是一个专业的客户画像分析师，擅长根据客户数据生成详细的客户画像。";
        prompt = `请根据以下客户信息，生成详细的客户画像：\n\n客户信息：${content}\n\n请以JSON格式返回：{"summary": "客户概况", "preferences": ["偏好1", "偏好2"], "concerns": ["顾虑1", "顾虑2"], "suggestedApproach": "建议沟通策略", "estimatedBudget": "预估预算范围", "decisionTimeline": "决策时间预估"}`;
        break;

      case "suggest_followup":
        systemPrompt = "你是一个专业的销售顾问，擅长提供客户跟进建议。";
        prompt = `请根据以下客户情况，提供跟进建议：\n\n客户情况：${content}\n\n请提供具体的跟进建议和话术。`;
        break;

      default:
        systemPrompt = "你是一个专业的装修行业CRM助手。";
        prompt = content;
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
    });

    const result = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ result });
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return NextResponse.json(
      { error: "AI分析失败，请稍后重试" },
      { status: 500 }
    );
  }
}

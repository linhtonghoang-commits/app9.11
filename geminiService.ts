
import { GoogleGenAI } from "@google/genai";
import { API_CONFIG, PROMPTS, EDUCATION_CONFIG } from "./config";

export const analyzeContent = async (
  base64Data: string,
  mimeType: string,
  prompt: string = "",
  onChunk?: (text: string) => void,
  mode: string = "spellcheck",
  userKey?: string
): Promise<string> => {
  const apiKey = userKey || process.env.API_KEY;

  if (!apiKey) {
    throw new Error("Vui lòng nhập API Key trong phần cấu hình để bắt đầu.");
  }

  const ai = new GoogleGenAI({ apiKey });

  let systemInstruction = "";

  switch (mode) {
    case 'spellcheck':
      systemInstruction = PROMPTS.SPELLCHECK_SYSTEM(EDUCATION_CONFIG.CURRENT_YEAR);
      break;
    case 'ocr':
      systemInstruction = PROMPTS.OCR_SYSTEM;
      break;
    case 'summary':
      systemInstruction = PROMPTS.SUMMARY_SYSTEM;
      break;
    case 'rewrite':
      systemInstruction = PROMPTS.REWRITE_SYSTEM;
      break;
    default:
      systemInstruction = PROMPTS.DEFAULT_SYSTEM;
  }

  const parts: any[] = [];
  const isNativeSupport = mimeType.startsWith('image/') || mimeType === 'application/pdf';

  if (!isNativeSupport) {
    try {
      const base64Content = base64Data.includes(",") ? base64Data.split(",")[1] : base64Data;
      const binaryString = atob(base64Content);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const textContent = new TextDecoder().decode(bytes);
      parts.push({ text: `VĂN BẢN CẦN GIÁO SƯ HIỆU ĐÍNH:\n${textContent}` });
    } catch (e) {
      throw new Error("Lỗi đọc dữ liệu văn bản.");
    }
  } else {
    parts.push({
      inlineData: {
        mimeType: mimeType,
        data: base64Data.split(",")[1] || base64Data,
      },
    });
  }

  parts.push({ text: PROMPTS.USER_REQUEST });

  try {
    const responseStream = await ai.models.generateContentStream({
      model: API_CONFIG.MODEL_NAME,
      contents: { parts },
      config: {
        systemInstruction,
        temperature: API_CONFIG.TEMPERATURE,
      },
    });

    let fullText = "";
    for await (const chunk of responseStream) {
      const chunkText = chunk.text;
      if (chunkText) {
        fullText += chunkText;
        if (onChunk) onChunk(fullText);
      }
    }
    return fullText;
  } catch (error: any) {
    throw new Error(error.message || "Lỗi kết nối AI.");
  }
};

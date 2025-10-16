
import { GoogleGenAI, Type } from "@google/genai";
import { VerificationResult, VerificationCategory } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    claim: { type: Type.STRING },
    category: { type: Type.STRING },
    verdict: { type: Type.STRING, description: "Verdict on the claim (e.g., 'False/Misleading', 'Unsubstantiated', 'Accurate')." },
    confidence: { type: Type.NUMBER, description: "Confidence score for the verdict (e.g., 98.5)." },
    credibilityScore: { type: Type.NUMBER, description: "Credibility of the original claim (0-100, e.g., 2.3)." },
    riskLevel: { type: Type.STRING, description: "Potential harm risk level ('Low', 'Medium', 'High', 'Critical')." },
    keyFindings: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-4 bullet points supporting the verdict."
    },
    counterNarratives: {
      type: Type.OBJECT,
      properties: {
        general: { type: Type.STRING, description: "Counter-narrative for the general public." },
        youth: { type: Type.STRING, description: "Counter-narrative for a youth audience (18-25)." },
        technical: { type: Type.STRING, description: "Counter-narrative for a technical/academic audience." },
      },
    },
  },
  required: ['claim', 'category', 'verdict', 'confidence', 'credibilityScore', 'riskLevel', 'keyFindings', 'counterNarratives'],
};


export const verifyClaimAndGenerateNarratives = async (
  claim: string,
  category: VerificationCategory
): Promise<VerificationResult | null> => {
  const prompt = `
    You are TruthGuard AI, an advanced fact-checking and misinformation detection system. Your task is to analyze the following claim and provide a detailed, structured analysis in JSON format.

    Claim Category: "${category}"
    Claim to Verify: "${claim}"

    Based on your extensive knowledge and reasoning capabilities, please perform the following actions:
    1.  Assess the validity of the claim.
    2.  Determine a verdict (e.g., "False/Misleading", "Unsubstantiated", "Likely False", "Accurate").
    3.  Provide a confidence score for your verdict (as a percentage, e.g., 98.5).
    4.  Estimate a credibility score for the original claim itself (as a percentage from 0 to 100, where 0 is not credible at all, e.g., 2.3).
    5.  Assign a risk level for the misinformation's potential harm ("Low", "Medium", "High", "Critical").
    6.  Summarize the key findings that support your verdict in a list of 3-4 bullet points.
    7.  Generate three distinct counter-narratives to debunk the claim, each tailored to a specific audience:
        a.  General Public: Simple, direct, and easy to understand.
        b.  Youth (18-25): Relatable language, may use analogies, focuses on social media context.
        c.  Technical/Academic: Uses precise language, cites evidence concepts, and is formal.

    Return ONLY a single valid JSON object that adheres to the provided schema. Do not include any explanatory text before or after the JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    const result: VerificationResult = JSON.parse(jsonText);
    return result;

  } catch (error) {
    console.error("Error verifying claim with Gemini API:", error);
    return null;
  }
};

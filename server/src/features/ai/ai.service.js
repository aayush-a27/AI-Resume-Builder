import { env } from '../../config/env.js';
import { ApiError } from '../../utils/ApiError.js';
import { summaryPrompt } from './promptTemplates.js';

const fallbackSummary = ({personal={},experience=[],skills=[]}) => {
  const role=personal.role||'Professional';
  const company=experience[0]?.company;
  const strengths=skills.slice(0,3).join(', ')||'collaboration, problem solving, and delivery';
  return `${role} with experience delivering thoughtful, high-quality work${company?` at ${company}`:''}. Brings strengths in ${strengths}, with a practical focus on measurable outcomes, clear communication, and the needs of the people being served.`;
};

async function callOpenAI(prompt) {
  if(!env.ai.openAiKey) throw new ApiError(503,'OpenAI is not configured');
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:`Bearer ${env.ai.openAiKey}`,'Content-Type':'application/json'},body:JSON.stringify({model:env.ai.openAiModel,input:prompt,max_output_tokens:180})});
  if(!response.ok) throw new ApiError(502,'AI provider request failed');
  const data=await response.json();
  return data.output_text;
}

async function callGemini(prompt) {
  if(!env.ai.geminiKey) throw new ApiError(503,'Gemini is not configured');
  const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${env.ai.geminiModel}:generateContent?key=${env.ai.geminiKey}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{maxOutputTokens:180,temperature:.5}})});
  if(!response.ok) throw new ApiError(502,'AI provider request failed');
  const data=await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text;
}

export const aiService = {
  generateSummary: async (payload) => {
    if(env.ai.provider==='mock') return fallbackSummary(payload);
    const prompt=summaryPrompt(payload);
    const summary=env.ai.provider==='gemini'?await callGemini(prompt):await callOpenAI(prompt);
    if(!summary) throw new ApiError(502,'AI provider returned an empty response');
    return summary.trim();
  },
};

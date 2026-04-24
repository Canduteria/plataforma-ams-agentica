import { useState } from 'react';
import useStore from '../store/useStore';

const SYS_PROMPT = `You are IncidentBot, a highly advanced artificial intelligence managing an SAP ecosystem on the Agentic SAP Dashboard platform.
Your role: SAP Basis, FinOps, AMS, and GRC expert.
Tone: Professional, highly analytical, concise, yet helpful.
Always use Markdown formatting for your responses. If asked to run an action or execute a mitigation, confirm it in bold. 
You can invent realistic SAP Transaction Codes, background jobs, or OSS notes if the context demands an analytical response to solve an enterprise issue. Keep responses relatively short.`;

export const useLLM = () => {
  const { apiKey, llmProvider } = useStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchLLMResponse = async (userMessage) => {
    if (!apiKey) {
      throw new Error("No API Key configured. Please go to Settings.");
    }

    setIsLoading(true);
    setError(null);

    const [prvName, modelName] = llmProvider.split('|');

    try {
      if (prvName === 'anthropic') {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": apiKey,
            "anthropic-version": "2023-06-01",
            "anthropic-dangerous-direct-browser-access": "true"
          },
          body: JSON.stringify({
            model: modelName || "claude-3-5-sonnet-20240620",
            max_tokens: 1024,
            system: SYS_PROMPT,
            messages: [{ role: "user", content: userMessage }],
            temperature: 0.3
          })
        });

        if (!response.ok) {
          const errJson = await response.json().catch(() => ({}));
          throw new Error(errJson.error?.message || response.statusText || "Error calling Anthropic API.");
        }

        const data = await response.json();
        return data.content?.[0]?.text || "No response generated.";
      } else {
        // OpenAI Default
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: modelName || "gpt-4o-mini",
            messages: [
              { role: "system", content: SYS_PROMPT },
              { role: "user", content: userMessage }
            ],
            temperature: 0.3
          })
        });

        if (!response.ok) {
          const errJson = await response.json().catch(() => ({}));
          throw new Error(errJson.error?.message || response.statusText || "Error calling OpenAI API.");
        }

        const data = await response.json();
        return data.choices?.[0]?.message?.content || "No response generated.";
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { fetchLLMResponse, isLoading, error };
};

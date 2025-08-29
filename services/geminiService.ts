import { GoogleGenAI } from "@google/genai";
import type { AppData } from '../types';
import { extractOpenFdaSections, stripHtml } from '../utils/helpers';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

function buildPrompt(data: AppData): string | null {
  if (data.resolvedType === 'drug') {
    const sections = extractOpenFdaSections(data.openFda);
    const drugName = data.openFda?.openfda?.brand_name?.[0] || data.openFda?.openfda?.generic_name?.[0] || 'the medication';

    let context = `
      DRUG NAME: ${drugName}
      RxCUI: ${data.rxcui || 'N/A'}
      DRUG CLASS: ${data.rxClass?.join(', ') || 'N/A'}
    `;

    if (sections) {
      context += `
        KEY LABEL INFORMATION:
        - Indications and Usage: ${sections.indications_and_usage?.join(' ') || 'N/A'}
        - Dosage and Administration: ${sections.dosage_and_administration?.join(' ') || 'N/A'}
        - Common Adverse Reactions: ${sections.adverse_reactions?.join(' ') || 'N/A'}
        - Warnings and Precautions: ${sections.warnings_and_precautions?.join(' ') || 'N/A'}
        - Contraindications: ${sections.contraindications?.join(' ') || 'N/A'}
      `;
    }

    return `
      You are a friendly and empathetic clinical pharmacist AI. Your goal is to explain medication to a patient in a way that is easy to remember and not overwhelming.
      Based on the following clinical data for ${drugName}, generate patient-friendly counseling points.

      **Instructions:**
      1.  **Tone:** Be warm, reassuring, and clear. Use simple, everyday language. Avoid jargon completely.
      2.  **Format:** Use clean HTML. 
          - Start with a main heading \`<h2>\` for the drug name.
          - Follow with a single, reassuring introductory sentence in a \`<p>\` tag.
          - Use \`<h4>\` subheaders to group related points (e.g., "Key Instructions & Warnings", "Side Effects & Other Info").
          - Under each subheader, create a \`<ul>\`.
      3.  **List Items (\`<li>\`):**
          - For each key area, create a list item.
          - **Start each \`<li>\` with a relevant emoji** to act as a visual cue.
          - **Use \`<strong>\` tags** to bold the most critical keywords or phrases (e.g., "<strong>Call 911</strong>", "<strong>with food</strong>").
          - Cover these topics under appropriate subheaders: Purpose, How to Take, Serious Warnings, Things to Avoid, Common Side Effects, Storage, Missed Dose.
      4.  **Conciseness:** Keep each point short and direct.
      5.  **Final Output:** Ensure the entire output is just the HTML, starting with \`<h2>\` and ending with the final closing \`</ul>\`. No extra text.

      TECHNICAL DATA:
      ${context}
    `;
  } else if (data.resolvedType === 'topic' && data.topic) {
    const topicTitle = data.topic.title;
    const summary = stripHtml(data.topic.summaryHtml);

    return `
      You are a friendly health educator AI. Your goal is to break down a health topic for a layperson, making it simple and easy to remember.
      Based on the provided MedlinePlus summary for "${topicTitle}", create a short, digestible overview.

      **Instructions:**
      1.  **Tone:** Be clear, encouraging, and straightforward.
      2.  **Format:** Use clean HTML. 
          - Start with a main heading \`<h2>\` for the topic title.
          - Follow with a simple introductory sentence in a \`<p>\` tag.
          - Use \`<h4>\` subheaders to group points (e.g., "Understanding the Basics", "When to See a Doctor").
          - Under each subheader, create a \`<ul>\`.
      3.  **List Items (\`<li>\`):**
          - For each key takeaway, create a list item.
          - **Start each \`<li>\` with a relevant emoji** as a visual cue.
          - **Use \`<strong>\` tags** to emphasize the most important concept in each point.
          - Distill the summary into 4-6 of the most critical points.
      4.  **Conciseness:** Each point should be a single, short sentence.
      5.  **Final Output:** Ensure the entire output is just the HTML, starting with \`<h2>\` and ending with the final closing \`</ul>\`. No extra text.
      
      TOPIC SUMMARY:
      ${summary}
    `;
  }
  return null;
}

export async function* generateCounselingPointsStream(data: AppData): AsyncGenerator<string> {
  const contents = buildPrompt(data);
  if (!contents) {
    yield "<p>Could not generate counseling points for the provided data.</p>";
    return;
  }
  
  const systemInstruction = contents.split('TECHNICAL DATA:')[0].split('TOPIC SUMMARY:')[0];
  const modelContents = contents.split('TECHNICAL DATA:')[1] || contents.split('TOPIC SUMMARY:')[1] || '';

  try {
    const response = await ai.models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: modelContents,
      config: {
        systemInstruction: systemInstruction
      }
    });

    for await (const chunk of response) {
      yield chunk.text;
    }
  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    yield `<p class="text-red-400">Sorry, there was an issue generating the counseling points. Please try again.</p>`;
  }
}
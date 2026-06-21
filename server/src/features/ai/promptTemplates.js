export function summaryPrompt({ personal = {}, experience = [], skills = [] }) {
  const history = experience.slice(0, 4).map((item) => `${item.role} at ${item.company}: ${item.description}`).join('\n');
  return `Write a concise professional resume summary in 55-80 words.
Use third-person implied voice without pronouns, avoid clichés, and do not invent facts.
Target role: ${personal.role || 'Not specified'}
Experience:
${history || 'Not provided'}
Skills: ${skills.join(', ') || 'Not provided'}
Return only the summary text.`;
}

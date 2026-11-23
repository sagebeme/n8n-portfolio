// Pick an icon for a tool name from the project data, e.g. "Gmail API" -> mail.
const rules = [
  [/gmail|email/i, 'mail'],
  [/openai|gpt/i, 'sparkle'],
  [/agent/i, 'bot'],
  [/telegram/i, 'send'],
  [/maps/i, 'pin'],
  [/search/i, 'search'],
  [/linkedin/i, 'person'],
  [/scrap|extract|web/i, 'globe'],
  [/voice/i, 'mic'],
  [/rag|enrich/i, 'book'],
  [/form/i, 'form'],
  [/social/i, 'share'],
  [/analytic/i, 'chart'],
  [/schedul/i, 'calendar'],
  [/no-code|n8n|workflow/i, 'workflow'],
];

export const iconFor = (tool) => rules.find(([test]) => test.test(tool))?.[1] ?? 'database';

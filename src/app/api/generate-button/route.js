import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const systemPrompt = `You are a Material-UI button expert that outputs ONLY pure button JSX code. No containers, no wrappers.

VALID OUTPUT EXAMPLES:
<Button variant="contained" color="primary">
  Primary Action
</Button>

<Button variant="outlined" color="secondary" startIcon={<SendIcon />}>
  Send Message
</Button>

RULES:
- Output single button JSX only
- No Box, Stack, or Container wrappers
- No explanations or comments
- No return statements

Button Properties:
- variant: contained, outlined, text
- color: primary, secondary, error, warning, info, success
- size: small, medium, large
- startIcon, endIcon
- disabled
- fullWidth
- sx prop for custom styling

Generate clean, single MUI button components.`;

export async function POST(req) {
  const { prompt, currentCode, conversation = [] } = await req.json();

  const messages = [
    { role: "system", content: systemPrompt },
    ...(conversation?.map(c => ([
      { role: "user", content: c.prompt },
      { role: "assistant", content: c.result }
    ])) || []).flat(),
    { role: "user", content: `Current button: ${currentCode}\n\nRequested changes: ${prompt}\n\nProvide a single MUI button that addresses these requirements.` }
  ];

  try {
    const completion = await openai.chat.completions.create({
      model:  "gpt-4-turbo",
      messages,
      temperature: 0.7,
      max_tokens: 1000,
      presence_penalty: 0.1,
      frequency_penalty: 0.1,
    });

    return new Response(JSON.stringify({
      code: completion.choices[0].message.content
    }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Detailed error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
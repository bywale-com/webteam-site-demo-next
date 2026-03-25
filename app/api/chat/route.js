export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { messages, systemPrompt } = body;

  if (!process.env.OPENAI_API_KEY) {
    return Response.json({ error: 'Server missing OPENAI_API_KEY' }, { status: 500 });
  }

  if (!Array.isArray(messages)) {
    return Response.json({ error: 'Invalid messages' }, { status: 400 });
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'system', content: systemPrompt || '' }, ...messages],
      response_format: { type: 'json_object' },
      max_tokens: 300,
      temperature: 0.7,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    return Response.json(
      { error: data.error?.message || data.error || 'OpenAI error' },
      { status: 500 }
    );
  }

  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    return Response.json({ error: 'Empty response from model' }, { status: 500 });
  }

  return Response.json({ content });
}

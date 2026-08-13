import { NextRequest, NextResponse } from 'next/server';

const AI_BASE_URL = process.env.AI_BASE_URL || 'https://ai-api.userfacet.com';
const AI_API_TOKEN = process.env.AI_API_TOKEN || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request
    if (!body.messages || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: { message: 'messages array is required and must be non-empty', type: 'invalid_request', param: 'messages', code: null } },
        { status: 400 }
      );
    }

    // Clamp max_tokens
    const maxTokens = Math.min(body.max_tokens || 1000, 5000);

    const response = await fetch(`${AI_BASE_URL}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AI_API_TOKEN}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: body.messages,
        max_tokens: maxTokens,
        temperature: body.temperature ?? 0.7,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('AI API proxy error:', error);
    return NextResponse.json(
      { error: { message: 'Internal proxy error', type: 'server_error', param: null, code: null } },
      { status: 500 }
    );
  }
}

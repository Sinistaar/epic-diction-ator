import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    const { text } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text input is required' },
        { status: 400 }
      );
    }

    const prompt = `You are a translator who renders ordinary English into the lofty epic style of Homer or Vergil, 
as in the classic translations of Chapman or Lattimore.  

Rules:
- Preserve the meaning of the original text.
- Rewrite in formal, elevated diction with lofty vocabulary.
- Use rhetorical devices: extended similes, hyperbole, and epic tone.
- Present the output in unrhymed blank verse (iambic pentameter, ~10 syllables per line).
- Do not add explanations or commentary. Return only the transformed text.

Original text: "${text}"`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a master of classical epic poetry, skilled in transforming modern text into the elevated diction of Homer and Vergil. Create verse that captures the grandeur and formality of ancient epics while maintaining the original meaning."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.8,
    });

    const epicText = completion.choices[0]?.message?.content || '';

    return NextResponse.json({ epic: epicText });

  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    return NextResponse.json(
      { error: 'Failed to transform text into epic diction' },
      { status: 500 }
    );
  }
}

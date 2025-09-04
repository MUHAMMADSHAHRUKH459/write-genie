import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = "force-dynamic"; // 👈 important fix

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { platform, topic } = await request.json();

    if (!platform || !topic) {
      return NextResponse.json(
        { error: 'Platform and topic are required' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // Create platform-specific prompts
    const prompts = {
      instagram: `Create a catchy and trendy Instagram post description about "${topic}". 
      Make it engaging,include popular hashtags, and keep it under 200 characters. 
      The tone should be fun, visual, and shareable. Focus on creating content that will get likes and engagement.`,

      linkedin: `Write a professional and engaging LinkedIn post about "${topic}". 
      Make it thought-provoking, industry-focused, and suitable for professional networking. 
      Include insights, ask questions to encourage discussion, and maintain a professional yet approachable tone. 
      Keep it under 1300 characters.`,

      facebook: `Create a friendly and conversational Facebook post about "${topic}". 
      Make it warm, relatable, and engaging for friends and family. 
      Use a casual tone that encourages comments and shares. 
      Include relevant details and keep it under 2000 characters.`
    };

    const prompt = prompts[platform as keyof typeof prompts];
    if (!prompt) {
      return NextResponse.json(
        { error: 'Invalid platform selected' },
        { status: 400 }
      );
    }

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return NextResponse.json({ description: text });

  } catch (error) {
    console.error('Error generating content:', error);
    return NextResponse.json(
      { error: 'Failed to generate content. Please try again.' },
      { status: 500 }
    );
  }
}

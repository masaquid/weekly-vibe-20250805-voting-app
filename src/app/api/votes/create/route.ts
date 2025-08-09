import { NextRequest, NextResponse } from 'next/server';
import { VoteCreateRequest, VoteCreateResponse, VoteData } from '@/types/vote';
import { generateVoteId, generateChoiceId, hashPassword, getExpirationDate } from '@/lib/utils';
import { saveVoteData } from '@/lib/fileStorage';

const PASSWORD_SALT = process.env.PASSWORD_SALT || 'default-salt-for-dev';

export async function POST(request: NextRequest) {
  try {
    const body: VoteCreateRequest = await request.json();
    
    if (!body.question || !body.choices || body.choices.length < 2 || !body.password) {
      return NextResponse.json(
        { error: '質問、2つ以上の選択肢、パスワードが必要です' },
        { status: 400 }
      );
    }

    if (body.choices.length > 10) {
      return NextResponse.json(
        { error: '選択肢は10個以下にしてください' },
        { status: 400 }
      );
    }

    const voteId = generateVoteId();
    const passwordHash = hashPassword(body.password, PASSWORD_SALT);
    
    const voteData: VoteData = {
      id: voteId,
      question: body.question.trim(),
      choices: body.choices.map(choice => ({
        id: generateChoiceId(),
        text: choice.text.trim(),
        emoji: choice.emoji,
        votes: 0,
      })),
      passwordHash,
      createdAt: new Date().toISOString(),
      expiresAt: getExpirationDate(3),
    };

    await saveVoteData(voteData);

    const response: VoteCreateResponse = {
      voteId,
      url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/vote/${voteId}`,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Vote creation failed:', error);
    return NextResponse.json(
      { error: '投票の作成に失敗しました' },
      { status: 500 }
    );
  }
}
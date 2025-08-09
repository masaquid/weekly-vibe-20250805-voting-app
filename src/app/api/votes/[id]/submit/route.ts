import { NextRequest, NextResponse } from 'next/server';
import { VoteSubmission, VoteLog } from '@/types/vote';
import { hasVoted, updateVoteResults, saveVoteLog } from '@/lib/fileStorage';
import { jwtVerify } from 'jose';

const JWT_SECRET = process.env.VOTE_SECRET_KEY || 'default-jwt-secret-for-dev';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: voteId } = await params;
    const body: VoteSubmission = await request.json();

    if (!body.choice || !body.fingerprint) {
      return NextResponse.json(
        { error: '選択肢と指紋情報が必要です' },
        { status: 400 }
      );
    }

    // JWTトークンの検証
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: '認証が必要です' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    try {
      const { payload } = await jwtVerify(
        token,
        new TextEncoder().encode(JWT_SECRET)
      );
      
      if (payload.voteId !== voteId) {
        return NextResponse.json(
          { error: '無効なトークンです' },
          { status: 401 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: '無効なトークンです' },
        { status: 401 }
      );
    }

    // 重複投票チェック
    const alreadyVoted = await hasVoted(voteId, body.fingerprint);
    if (alreadyVoted) {
      return NextResponse.json(
        { error: '既に投票済みです' },
        { status: 409 }
      );
    }

    // 投票実行
    const updatedVoteData = await updateVoteResults(voteId, body.choice);
    if (!updatedVoteData) {
      return NextResponse.json(
        { error: '投票の更新に失敗しました' },
        { status: 500 }
      );
    }

    // ログ保存
    const voteLog: VoteLog = {
      voteId,
      choiceId: body.choice,
      fingerprint: body.fingerprint,
      timestamp: new Date().toISOString(),
    };
    await saveVoteLog(voteLog);

    // 結果を返却
    const results = {
      success: true,
      results: {
        question: updatedVoteData.question,
        choices: updatedVoteData.choices,
        totalVotes: updatedVoteData.choices.reduce((sum, choice) => sum + choice.votes, 0),
        createdAt: updatedVoteData.createdAt,
      },
    };

    return NextResponse.json(results);
  } catch (error) {
    console.error('Vote submission failed:', error);
    return NextResponse.json(
      { error: '投票の実行に失敗しました' },
      { status: 500 }
    );
  }
}
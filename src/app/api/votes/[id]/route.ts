import { NextRequest, NextResponse } from 'next/server';
import { loadVoteData } from '@/lib/fileStorage';
import { VoteResults } from '@/types/vote';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: voteId } = await params;
    const voteData = await loadVoteData(voteId);

    if (!voteData) {
      return NextResponse.json(
        { error: '投票が見つからないか、期限切れです' },
        { status: 404 }
      );
    }

    // パスワードハッシュを除いて返却
    const { passwordHash: _, ...publicVoteData } = voteData;
    
    const results: VoteResults = {
      question: publicVoteData.question,
      choices: publicVoteData.choices,
      totalVotes: publicVoteData.choices.reduce((sum, choice) => sum + choice.votes, 0),
      createdAt: publicVoteData.createdAt,
    };

    return NextResponse.json(results);
  } catch (error) {
    console.error('Failed to get vote data:', error);
    return NextResponse.json(
      { error: '投票データの取得に失敗しました' },
      { status: 500 }
    );
  }
}
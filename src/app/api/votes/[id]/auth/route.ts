import { NextRequest, NextResponse } from 'next/server';
import { AuthRequest, AuthResponse } from '@/types/vote';
import { loadVoteData } from '@/lib/fileStorage';
import { verifyPassword } from '@/lib/utils';
import { SignJWT } from 'jose';

const PASSWORD_SALT = process.env.PASSWORD_SALT || 'default-salt-for-dev';
const JWT_SECRET = process.env.VOTE_SECRET_KEY || 'default-jwt-secret-for-dev';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: voteId } = await params;
    const body: AuthRequest = await request.json();

    if (!body.password) {
      return NextResponse.json(
        { success: false, error: 'パスワードが必要です' },
        { status: 400 }
      );
    }

    const voteData = await loadVoteData(voteId);
    if (!voteData) {
      return NextResponse.json(
        { success: false, error: '投票が見つからないか、期限切れです' },
        { status: 404 }
      );
    }

    const isValid = verifyPassword(body.password, voteData.passwordHash, PASSWORD_SALT);
    if (!isValid) {
      return NextResponse.json(
        { success: false, error: 'パスワードが正しくありません' },
        { status: 401 }
      );
    }

    // JWTトークンを生成
    const token = await new SignJWT({ voteId })
      .setProtectedHeader({ alg: 'HS256' })
      .setExpirationTime('24h')
      .setIssuedAt()
      .sign(new TextEncoder().encode(JWT_SECRET));

    const response: AuthResponse = {
      success: true,
      token,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Authentication failed:', error);
    return NextResponse.json(
      { success: false, error: '認証処理に失敗しました' },
      { status: 500 }
    );
  }
}
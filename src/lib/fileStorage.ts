import { promises as fs } from 'fs';
import path from 'path';
import { VoteData, VoteLog } from '@/types/vote';
import { isExpired } from './utils';

const VOTES_DIR = path.join(process.cwd(), 'data', 'votes');
const LOGS_DIR = path.join(process.cwd(), 'data', 'logs');

async function ensureDirectoryExists(dirPath: string): Promise<void> {
  try {
    await fs.access(dirPath);
  } catch {
    await fs.mkdir(dirPath, { recursive: true });
  }
}

export async function saveVoteData(voteData: VoteData): Promise<void> {
  await ensureDirectoryExists(VOTES_DIR);
  const filePath = path.join(VOTES_DIR, `${voteData.id}.json`);
  await fs.writeFile(filePath, JSON.stringify(voteData, null, 2));
}

export async function loadVoteData(voteId: string): Promise<VoteData | null> {
  try {
    const filePath = path.join(VOTES_DIR, `${voteId}.json`);
    const data = await fs.readFile(filePath, 'utf-8');
    const voteData: VoteData = JSON.parse(data);
    
    // 期限切れチェック
    if (isExpired(voteData.expiresAt)) {
      await deleteVoteData(voteId);
      return null;
    }
    
    return voteData;
  } catch (error) {
    console.error(`Failed to load vote data for ${voteId}:`, error);
    return null;
  }
}

export async function deleteVoteData(voteId: string): Promise<void> {
  try {
    const filePath = path.join(VOTES_DIR, `${voteId}.json`);
    await fs.unlink(filePath);
  } catch (error) {
    console.error(`Failed to delete vote data for ${voteId}:`, error);
  }
}

export async function saveVoteLog(voteLog: VoteLog): Promise<void> {
  await ensureDirectoryExists(LOGS_DIR);
  
  // 日付ベースのファイル名
  const date = new Date().toISOString().split('T')[0];
  const logFileName = `votes_${date}.jsonl`;
  const logFilePath = path.join(LOGS_DIR, logFileName);
  
  const logEntry = JSON.stringify(voteLog) + '\n';
  
  try {
    await fs.appendFile(logFilePath, logEntry);
  } catch (error) {
    console.error('Failed to save vote log:', error);
    throw error;
  }
}

export async function getVoteLogs(voteId: string): Promise<VoteLog[]> {
  try {
    // 過去3日分のログファイルをチェック
    const logs: VoteLog[] = [];
    const today = new Date();
    
    for (let i = 0; i < 3; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = checkDate.toISOString().split('T')[0];
      const logFileName = `votes_${dateStr}.jsonl`;
      const logFilePath = path.join(LOGS_DIR, logFileName);
      
      try {
        const data = await fs.readFile(logFilePath, 'utf-8');
        const lines = data.trim().split('\n').filter(line => line);
        
        for (const line of lines) {
          const log: VoteLog = JSON.parse(line);
          if (log.voteId === voteId) {
            logs.push(log);
          }
        }
      } catch {
        // ファイルが存在しない場合は無視
        continue;
      }
    }
    
    return logs;
  } catch (error) {
    console.error(`Failed to get vote logs for ${voteId}:`, error);
    return [];
  }
}

export async function hasVoted(voteId: string, fingerprint: string): Promise<boolean> {
  const logs = await getVoteLogs(voteId);
  return logs.some(log => log.fingerprint === fingerprint);
}

export async function updateVoteResults(voteId: string, choiceId: string): Promise<VoteData | null> {
  const voteData = await loadVoteData(voteId);
  if (!voteData) return null;
  
  const choice = voteData.choices.find(c => c.id === choiceId);
  if (!choice) return null;
  
  choice.votes += 1;
  await saveVoteData(voteData);
  
  return voteData;
}

// 期限切れファイルをクリーンアップする関数（定期実行用）
export async function cleanupExpiredVotes(): Promise<void> {
  try {
    await ensureDirectoryExists(VOTES_DIR);
    const files = await fs.readdir(VOTES_DIR);
    
    for (const file of files) {
      if (file.endsWith('.json')) {
        const voteId = file.replace('.json', '');
        const voteData = await loadVoteData(voteId);
        
        // loadVoteDataが期限切れのデータを自動削除する
        if (!voteData) {
          console.log(`Cleaned up expired vote: ${voteId}`);
        }
      }
    }
  } catch (error) {
    console.error('Failed to cleanup expired votes:', error);
  }
}
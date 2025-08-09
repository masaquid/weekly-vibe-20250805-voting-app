export interface Choice {
  id: string;
  text: string;
  emoji?: string;
  votes: number;
}

export interface VoteData {
  id: string;
  question: string;
  choices: Choice[];
  passwordHash: string;
  createdAt: string;
  expiresAt: string; // 3日後
}

export interface VoteLog {
  voteId: string;
  choiceId: string;
  fingerprint: string;
  timestamp: string;
}

export interface VoteSubmission {
  choice: string;
  fingerprint: string;
}

export interface AuthRequest {
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  error?: string;
}

export interface VoteCreateRequest {
  question: string;
  choices: Omit<Choice, 'id' | 'votes'>[];
  password: string;
}

export interface VoteCreateResponse {
  voteId: string;
  url: string;
}

export interface VoteResults {
  question: string;
  choices: Choice[];
  totalVotes: number;
  createdAt: string;
}
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { VoteResults, VoteSubmission } from '@/types/vote';
import { getBrowserFingerprint } from '@/lib/fingerprint';
import { formatDate } from '@/lib/utils';

interface VotingFormProps {
  voteId: string;
  token: string;
  onVoteSubmitted: (results: VoteResults) => void;
}

export default function VotingForm({ voteId, token, onVoteSubmitted }: VotingFormProps) {
  const [voteData, setVoteData] = useState<VoteResults | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [fingerprint, setFingerprint] = useState<string>('');

  useEffect(() => {
    const loadVoteData = async () => {
      try {
        const response = await fetch(`/api/votes/${voteId}`);
        if (!response.ok) {
          throw new Error('投票データの取得に失敗しました');
        }
        const data: VoteResults = await response.json();
        setVoteData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : '予期しないエラーが発生しました');
      } finally {
        setIsLoading(false);
      }
    };

    const initFingerprint = async () => {
      try {
        const fp = await getBrowserFingerprint();
        setFingerprint(fp);
      } catch (err) {
        console.error('Fingerprint generation failed:', err);
        setError('ブラウザ識別情報の取得に失敗しました');
      }
    };

    loadVoteData();
    initFingerprint();
  }, [voteId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChoice || !fingerprint) return;

    setIsSubmitting(true);
    setError('');

    try {
      const requestData: VoteSubmission = {
        choice: selectedChoice,
        fingerprint,
      };

      const response = await fetch(`/api/votes/${voteId}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(requestData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '投票の実行に失敗しました');
      }

      if (data.success && data.results) {
        onVoteSubmitted(data.results);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '予期しないエラーが発生しました');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full max-w-lg mx-auto bg-white/10 backdrop-blur-lg border-2 border-blue-400/50 shadow-2xl rounded-2xl">
          <CardContent className="p-8">
            <div className="text-center text-cyan-200 text-lg font-medium flex items-center justify-center gap-3">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="text-2xl"
              >
                ⏳
              </motion.span>
              投票を読み込み中...
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  if (!voteData) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full max-w-lg mx-auto bg-red-500/20 border-2 border-red-400/50 shadow-2xl rounded-2xl">
          <CardContent className="p-8">
            <div className="text-center text-red-300 text-lg font-medium flex items-center justify-center gap-3">
              ❌ 投票が見つかりませんでした
            </div>
            <p className="text-center text-red-200 text-sm mt-2">
              投票IDが正しいか、または投票が期限切れでないか確認してください
            </p>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: "spring" }}
    >
      <Card className="w-full max-w-3xl mx-auto bg-white/10 backdrop-blur-lg border-2 border-cyan-400/50 shadow-2xl rounded-2xl">
        <CardHeader className="text-center pb-6">
          <motion.div
            animate={{ scale: [1, 1.01, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <CardTitle className="text-2xl md:text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold mb-3">
              {voteData.question}
            </CardTitle>
          </motion.div>
          <motion.p 
            className="text-sm text-white font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            作成日: {formatDate(voteData.createdAt)}
          </motion.p>
        </CardHeader>
        <CardContent className="pt-0">
          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">選択肢を選んでください</h3>
              <AnimatePresence>
                {voteData.choices.map((choice, index) => (
                  <motion.label
                    key={choice.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ 
                      scale: 1.01,
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)"
                    }}
                    whileTap={{ scale: 0.99 }}
                    className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      selectedChoice === choice.id 
                        ? 'border-cyan-400 bg-cyan-500/20 shadow-md shadow-cyan-500/30' 
                        : 'border-white/30 bg-white/10 hover:border-white/50 hover:bg-white/20'
                    }`}
                  >
                    <motion.input
                      type="radio"
                      name="choice"
                      value={choice.id}
                      checked={selectedChoice === choice.id}
                      onChange={(e) => setSelectedChoice(e.target.value)}
                      className="mr-4 w-5 h-5 text-blue-600 focus:ring-blue-500"
                      whileHover={{ scale: 1.05 }}
                    />
                    <span className="flex items-center gap-3 text-white font-medium text-base">
                      {choice.emoji && (
                        <motion.span 
                          className="text-2xl"
                          animate={selectedChoice === choice.id ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ duration: 0.3 }}
                        >
                          {choice.emoji}
                        </motion.span>
                      )}
                      <span>{choice.text}</span>
                    </span>
                  </motion.label>
                ))}
              </AnimatePresence>
            </motion.div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="text-red-300 text-sm p-3 bg-red-500/20 rounded-xl border border-red-400/50 font-medium space-y-3"
                >
                  <div>❌ {error}</div>
                  {error === '既に投票済みです' && (
                    <div className="pt-2 border-t border-red-400/30">
                      <p className="text-red-200 text-xs mb-2">投票結果を確認できます：</p>
                      <Button
                        onClick={() => window.open(`/results/${voteId}`, '_blank')}
                        className="w-full h-10 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-sm rounded-lg shadow-md transition-all duration-200"
                      >
                        📊 投票結果を見る
                      </Button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                type="submit"
                disabled={!selectedChoice || isSubmitting || !fingerprint}
                className="w-full h-16 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold text-lg rounded-xl shadow-lg transition-all duration-200"
              >
                <span className="flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="text-lg"
                      >
                        ⏳
                      </motion.span>
                      投票を送信中...
                    </>
                  ) : (
                    <>
                      🗳️ 投票する
                    </>
                  )}
                </span>
              </Button>
            </motion.div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
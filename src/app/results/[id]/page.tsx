'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { VoteResults } from '@/types/vote';

const ResultsChart = dynamic(() => import('@/components/vote/ResultsChart'), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-4xl mx-auto">
      <Card className="bg-white/95 backdrop-blur-lg border border-gray-200 shadow-xl rounded-2xl">
        <CardContent className="p-8">
          <div className="text-center text-gray-700 text-lg font-medium flex items-center justify-center gap-3">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="text-2xl"
            >
              ⏳
            </motion.span>
            グラフを読み込み中...
          </div>
        </CardContent>
      </Card>
    </div>
  )
});

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const voteId = params.id as string;
  
  const [voteResults, setVoteResults] = useState<VoteResults | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadResults = async () => {
      try {
        const response = await fetch(`/api/votes/${voteId}`);
        if (!response.ok) {
          throw new Error('投票結果の取得に失敗しました');
        }
        const data: VoteResults = await response.json();
        setVoteResults(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : '予期しないエラーが発生しました');
      } finally {
        setIsLoading(false);
      }
    };

    if (voteId) {
      loadResults();
    }
  }, [voteId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-blue-500/20 to-purple-500/20 animate-pulse"></div>
        
        <div className="relative z-10 container mx-auto py-8 px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="w-full max-w-lg mx-auto bg-white/95 backdrop-blur-lg border border-gray-200 shadow-xl rounded-2xl">
              <CardContent className="p-8">
                <div className="text-center text-gray-700 text-lg font-medium flex items-center justify-center gap-3">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="text-2xl"
                  >
                    ⏳
                  </motion.span>
                  結果を読み込み中...
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  if (error || !voteResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-blue-500/20 to-purple-500/20 animate-pulse"></div>
        
        <div className="relative z-10 container mx-auto py-8 px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="w-full max-w-lg mx-auto bg-red-50 border border-red-200 shadow-xl rounded-2xl">
              <CardContent className="p-8">
                <div className="text-center text-red-700 text-lg font-medium flex items-center justify-center gap-3 mb-4">
                  ❌ 投票結果が見つかりませんでした
                </div>
                <p className="text-center text-red-600 text-sm mb-6">
                  投票IDが正しいか、または投票が期限切れでないか確認してください
                </p>
                <div className="flex gap-4 justify-center">
                  <Button 
                    onClick={() => router.push('/')}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl"
                  >
                    🏠 トップページに戻る
                  </Button>
                  <Button 
                    onClick={() => router.back()}
                    variant="outline"
                    className="border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-6 py-3 rounded-xl"
                  >
                    ← 戻る
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 relative">
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-blue-500/20 to-purple-500/20 animate-pulse"></div>
      
      {/* 背景装飾 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-cyan-400/30 to-purple-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 0.5, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto py-4 px-4 max-w-4xl">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-3xl md:text-4xl font-black mb-3 text-white"
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <motion.span 
              className="inline-block mr-3"
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              📊
            </motion.span>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              投票結果
            </span>
            <motion.span 
              className="inline-block ml-3"
              animate={{ 
                rotate: [0, -10, 10, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              ✨
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-sm md:text-base text-cyan-200 font-medium"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            ID: {voteId}
          </motion.p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ResultsChart results={voteResults} voteId={voteId} />
        </motion.div>

        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              onClick={() => router.push(`/vote/${voteId}`)}
              className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold px-8 py-4 text-lg rounded-xl shadow-lg transition-all duration-200"
            >
              🗳️ この投票に参加する
            </Button>
            <Button 
              onClick={() => router.push('/')}
              variant="outline"
              className="bg-white/90 border-white/50 text-gray-700 hover:bg-white hover:text-gray-800 font-semibold px-8 py-4 text-lg rounded-xl shadow-lg transition-all duration-200"
            >
              🏠 トップページに戻る
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
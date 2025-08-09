'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import VoteAuth from '@/components/vote/VoteAuth';
import VotingForm from '@/components/vote/VotingForm';
import ResultsChart from '@/components/vote/ResultsChart';
import { VoteResults } from '@/types/vote';

export default function VotePage() {
  const params = useParams();
  const voteId = params.id as string;
  
  const [authToken, setAuthToken] = useState<string>('');
  const [voteResults, setVoteResults] = useState<VoteResults | null>(null);

  const handleAuthSuccess = (token: string) => {
    setAuthToken(token);
  };

  const handleVoteSubmitted = (results: VoteResults) => {
    setVoteResults(results);
  };

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* 魔法の背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-blue-500/20 to-purple-500/20 animate-pulse"></div>
      </div>
      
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
            className="text-3xl md:text-4xl font-black mb-3"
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
              🗳️
            </motion.span>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              投票に参加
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
            <span className="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
              ID: {voteId}
            </span>
          </motion.p>
        </motion.div>
        
        <AnimatePresence mode="wait">
          {voteResults ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
              transition={{ duration: 0.8, type: "spring" }}
            >
              <ResultsChart results={voteResults} voteId={voteId} />
            </motion.div>
          ) : authToken ? (
            <motion.div
              key="voting"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6 }}
            >
              <VotingForm 
                voteId={voteId} 
                token={authToken} 
                onVoteSubmitted={handleVoteSubmitted}
              />
            </motion.div>
          ) : (
            <motion.div
              key="auth"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              transition={{ duration: 0.6 }}
            >
              <VoteAuth voteId={voteId} onAuthSuccess={handleAuthSuccess} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AuthRequest, AuthResponse } from '@/types/vote';

interface VoteAuthProps {
  voteId: string;
  onAuthSuccess: (token: string) => void;
}

export default function VoteAuth({ voteId, onAuthSuccess }: VoteAuthProps) {
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const requestData: AuthRequest = {
        password: password.trim(),
      };

      const response = await fetch(`/api/votes/${voteId}/auth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      const data: AuthResponse = await response.json();

      if (!data.success) {
        throw new Error(data.error || '認証に失敗しました');
      }

      if (data.token) {
        onAuthSuccess(data.token);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '予期しないエラーが発生しました');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, type: "spring" }}
    >
      <Card className="w-full max-w-lg mx-auto bg-white/10 backdrop-blur-lg border-2 border-yellow-400/50 shadow-2xl rounded-2xl">
        <CardHeader className="text-center pb-4">
          <motion.div
            animate={{ 
              scale: [1, 1.02, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <CardTitle className="text-2xl md:text-3xl text-white font-bold">
              🔐 パスワード認証
            </CardTitle>
            <p className="text-yellow-200 text-sm mt-2 font-medium">
              投票に参加するためにパスワードを入力してください
            </p>
          </motion.div>
        </CardHeader>
        <CardContent className="pt-0">
          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Label htmlFor="password" className="text-yellow-200 font-semibold text-base mb-2 block">
                パスワード
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="パスワードを入力してください"
                required
                className="h-12 bg-white/10 border-2 border-yellow-400/50 focus:border-yellow-300 text-white placeholder-yellow-200/60 text-base font-medium rounded-xl transition-colors"
              />
            </motion.div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="text-red-300 text-sm p-3 bg-red-500/20 rounded-xl border border-red-400/50 font-medium"
                >
                  ❌ {error}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Button 
                type="submit" 
                disabled={isLoading || !password.trim()} 
                className="w-full h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold text-lg rounded-xl shadow-lg transition-all duration-200"
              >
                <span className="flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="text-lg"
                      >
                        ⏳
                      </motion.span>
                      認証中...
                    </>
                  ) : (
                    <>
                      🚀 投票に参加する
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
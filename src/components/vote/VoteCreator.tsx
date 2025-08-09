'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import EmojiSelect from '@/components/ui/emoji-select';
import { VoteCreateRequest, VoteCreateResponse } from '@/types/vote';
import { generateChoiceId } from '@/lib/utils';
import Confetti from 'react-confetti';

interface ChoiceInput {
  id: string;
  text: string;
  emoji?: string;
}

export default function VoteCreator() {
  const [question, setQuestion] = useState('');
  const [password, setPassword] = useState('');
  const [choices, setChoices] = useState<ChoiceInput[]>([
    { id: generateChoiceId(), text: '', emoji: '' },
    { id: generateChoiceId(), text: '', emoji: '' },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<VoteCreateResponse | null>(null);
  const [error, setError] = useState('');

  const addChoice = () => {
    if (choices.length < 10) {
      setChoices([...choices, { id: generateChoiceId(), text: '', emoji: '' }]);
    }
  };

  const removeChoice = (id: string) => {
    if (choices.length > 2) {
      setChoices(choices.filter(choice => choice.id !== id));
    }
  };

  const updateChoice = (id: string, field: keyof ChoiceInput, value: string) => {
    setChoices(choices.map(choice => 
      choice.id === id ? { ...choice, [field]: value } : choice
    ));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const validChoices = choices.filter(choice => choice.text.trim());
      
      if (validChoices.length < 2) {
        throw new Error('2つ以上の選択肢が必要です');
      }

      const requestData: VoteCreateRequest = {
        question: question.trim(),
        choices: validChoices.map(choice => ({
          text: choice.text.trim(),
          emoji: choice.emoji?.trim() || undefined,
        })),
        password: password.trim(),
      };

      const response = await fetch('/api/votes/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '投票の作成に失敗しました');
      }

      const data: VoteCreateResponse = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '予期しないエラーが発生しました');
    } finally {
      setIsLoading(false);
    }
  };

  if (result) {
    return (
      <div className="relative">
        <Confetti
          width={typeof window !== 'undefined' ? window.innerWidth : 300}
          height={typeof window !== 'undefined' ? window.innerHeight : 200}
          recycle={false}
          numberOfPieces={200}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <Card className="w-full max-w-2xl mx-auto bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 backdrop-blur-lg border-2 border-emerald-400/50 shadow-2xl">
            <CardHeader>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <CardTitle className="text-4xl bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent font-black text-center">
                  🎉✨ 投票が作成されました！ ✨🎉
                </CardTitle>
              </motion.div>
            </CardHeader>
            <CardContent className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Label className="text-cyan-200 font-bold text-lg">🆔 投票ID</Label>
                <Input 
                  value={result.voteId} 
                  readOnly 
                  className="bg-white/10 border-cyan-400/50 text-white font-mono text-lg"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Label className="text-cyan-200 font-bold text-lg">🌐 投票URL</Label>
                <Input 
                  value={result.url} 
                  readOnly 
                  className="bg-white/10 border-cyan-400/50 text-white font-mono text-lg"
                />
              </motion.div>
              <motion.div 
                className="flex gap-4 justify-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    onClick={() => {
                      navigator.clipboard.writeText(result.url);
                      // TODO: トースト通知を追加
                    }}
                    className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-bold px-10 py-6 text-xl h-16 rounded-xl"
                  >
                    📋 URLをコピー
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setResult(null);
                      setQuestion('');
                      setPassword('');
                      setChoices([
                        { id: generateChoiceId(), text: '', emoji: '' },
                        { id: generateChoiceId(), text: '', emoji: '' },
                      ]);
                    }}
                    className="border-purple-500 text-purple-700 bg-white/90 hover:bg-purple-500 hover:text-white font-bold px-10 py-6 text-xl h-16 rounded-xl transition-all duration-200"
                  >
                    ✨ 新しい投票を作成
                  </Button>
                </motion.div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="w-full max-w-2xl mx-auto bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg border-2 border-purple-400/50 shadow-2xl">
        <CardHeader>
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <CardTitle className="text-3xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-black text-center">
              🎨✨ 投票を作成しよう ✨🎨
            </CardTitle>
          </motion.div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Label htmlFor="question" className="text-purple-200 font-bold text-lg flex items-center gap-2">
                🤔 質問 *
              </Label>
              <Input
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="みんなに聞きたい質問を入力..."
                required
                className="mt-2 bg-white/10 border-purple-400/50 text-white placeholder-purple-200/60 text-lg font-medium"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Label htmlFor="password" className="text-purple-200 font-bold text-lg flex items-center gap-2">
                🔐 パスワード *
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="投票にアクセスするためのパスワード..."
                required
                className="mt-2 bg-white/10 border-purple-400/50 text-white placeholder-purple-200/60 text-lg font-medium"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Label className="text-purple-200 font-bold text-lg flex items-center gap-2 mb-4">
                🎯 選択肢 (2〜10個)
              </Label>
              <AnimatePresence>
                <div className="space-y-3">
                  {choices.map((choice, index) => (
                    <motion.div
                      key={choice.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-3"
                    >
                      <EmojiSelect
                        value={choice.emoji}
                        onChange={(emoji) => updateChoice(choice.id, 'emoji', emoji)}
                        placeholder="絵文字"
                      />
                      <Input
                        placeholder={`選択肢 ${index + 1}`}
                        value={choice.text}
                        onChange={(e) => updateChoice(choice.id, 'text', e.target.value)}
                        className="flex-1 bg-white/10 border-pink-400/50 text-white placeholder-pink-200/60 text-lg font-medium"
                        required={index < 2}
                      />
                      {choices.length > 2 && (
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeChoice(choice.id)}
                            className="border-red-400/50 text-red-300 hover:bg-red-400/20"
                          >
                            🗑️
                          </Button>
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </AnimatePresence>
              {choices.length < 10 && (
                <motion.div 
                  className="mt-4"
                  whileHover={{ scale: 1.02 }} 
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addChoice}
                    className="border-purple-500 text-purple-700 bg-white/90 hover:bg-purple-500 hover:text-white font-bold h-14 px-8 text-lg rounded-xl transition-all duration-200"
                  >
                    ➕ 選択肢を追加
                  </Button>
                </motion.div>
              )}
            </motion.div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-red-300 text-lg p-4 bg-red-500/20 rounded-lg border border-red-400/50 font-bold"
                >
                  ⚠️ {error}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button 
                type="submit" 
                disabled={isLoading} 
                className="w-full h-20 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 hover:from-purple-600 hover:via-pink-600 hover:to-cyan-600 text-white font-black text-2xl py-8 shadow-2xl shadow-purple-500/50 relative overflow-hidden group rounded-2xl"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-400 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></span>
                <span className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        ⚡
                      </motion.span>
                      作成中...
                    </>
                  ) : (
                    <>
                      ✨ 投票を作成！ ✨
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
'use client';

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const router = useRouter();
  const [voteId, setVoteId] = useState('');
  const [error, setError] = useState('');

  const handleVoteIdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedId = voteId.trim();
    if (!trimmedId) {
      setError('投票IDを入力してください');
      return;
    }
    setError('');
    router.push(`/vote/${trimmedId}`);
  };

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* 動的グラデーション背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 via-yellow-500/20 to-cyan-500/20 animate-pulse"></div>
      </div>
      
      {/* 浮遊する装飾要素 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 sm:py-12">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent leading-tight"
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <motion.span 
              className="inline-block mr-2 sm:mr-3 md:mr-4"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              🎭
            </motion.span>
            みんなで投票！
            <motion.span 
              className="inline-block ml-2 sm:ml-3 md:ml-4"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              🎪
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-cyan-200 mb-8 sm:mb-12 font-bold px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            🌟 楽しくてわかりやすい投票アプリ 🌟
          </motion.p>
          
          <div className="flex flex-col lg:flex-row gap-6 justify-center items-center px-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <Link href="/create">
                <Button 
                  size="lg" 
                  className="text-lg sm:text-xl md:text-2xl px-8 sm:px-12 py-8 sm:py-12 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 border-0 shadow-2xl shadow-purple-500/50 rounded-2xl font-black text-white relative overflow-hidden group min-w-[250px] sm:min-w-[280px]"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-400 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></span>
                  <span className="relative">✨ 投票を作成する ✨</span>
                </Button>
              </Link>
            </motion.div>
            
            <motion.div
              className="text-lg sm:text-xl font-bold text-cyan-200 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              または
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="w-full sm:w-auto"
            >
              <Card className="bg-white/95 backdrop-blur-lg border border-gray-200 shadow-xl rounded-2xl w-full sm:max-w-[350px] sm:min-w-[320px] mx-auto">
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold">
                    🔍 投票に参加
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <form onSubmit={handleVoteIdSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="vote-id" className="text-gray-700 font-semibold text-base mb-2 block">
                        投票ID
                      </Label>
                      <Input
                        id="vote-id"
                        type="text"
                        value={voteId}
                        onChange={(e) => setVoteId(e.target.value)}
                        placeholder="vote_123456789_abc123"
                        className="h-12 bg-white border-2 border-gray-300 focus:border-blue-500 text-gray-800 placeholder-gray-500 text-base font-medium rounded-xl transition-colors"
                      />
                    </div>
                    {error && (
                      <div className="text-red-700 text-sm p-3 bg-red-50 rounded-xl border border-red-200 font-medium">
                        ❌ {error}
                      </div>
                    )}
                    <Button 
                      type="submit"
                      className="w-full h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-lg rounded-xl shadow-lg transition-all duration-200"
                    >
                      🚀 投票に参加する
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {[
            { icon: "🚀", title: "簡単作成", desc: "質問と選択肢を入力するだけで投票が完成！", color: "from-red-500 to-yellow-500" },
            { icon: "🌈", title: "URL共有", desc: "リンクを共有してどこでも誰でも参加可能！", color: "from-green-500 to-blue-500" },
            { icon: "🎨", title: "結果表示", desc: "美しいグラフで結果をわかりやすく表示", color: "from-purple-500 to-pink-500" }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 10,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
              }}
              initial={{ opacity: 0, rotateX: -30 }}
              animate={{ opacity: 1, rotateX: 0 }}
              transition={{ delay: 1.2 + i * 0.2, duration: 0.6 }}
            >
              <Card className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border-2 border-white/20 shadow-2xl h-full">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-3 text-2xl font-black text-center">
                    <motion.span 
                      className="text-4xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {item.icon}
                    </motion.span>
                    <span className={`bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                      {item.title}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-cyan-100 text-lg font-medium">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <Card className="max-w-4xl mx-auto bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 backdrop-blur-lg border-2 border-emerald-400/30 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-4xl bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent font-black">
                🛡️ セキュリティ機能 🛡️
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { icon: "🔮", title: "重複防止", desc: "1人1票の制限で公正な投票を実現" },
                  { icon: "🗝️", title: "パスワード保護", desc: "投票へのアクセスを制限して安全性を確保" },
                  { icon: "⏰", title: "自動削除", desc: "3日後にデータを自動削除してプライバシー保護\n(未実装)" },
                  { icon: "💎", title: "完全無料", desc: "データベース不要で永続的に無料" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="p-4 rounded-lg bg-gradient-to-r from-white/10 to-white/5 border border-white/20"
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2 + i * 0.1, duration: 0.6 }}
                  >
                    <h4 className="font-black text-emerald-300 text-xl flex items-center justify-center gap-2 mb-2 text-center">
                      <span className="text-2xl">{item.icon}</span>
                      {item.title}
                    </h4>
                    <p className="text-cyan-200 font-medium text-center whitespace-pre-line">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* 結果閲覧セクション */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-lg border-2 border-indigo-400/30 shadow-2xl">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent font-black">
                📊 投票結果を見る 📊
              </CardTitle>
              <p className="text-indigo-200 text-lg font-medium mt-2">
                投票に参加していなくても結果を確認できます
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const resultVoteId = (formData.get('resultVoteId') as string)?.trim();
                if (!resultVoteId) {
                  alert('投票IDを入力してください');
                  return;
                }
                router.push(`/results/${resultVoteId}`);
              }} className="space-y-4">
                <div>
                  <Label htmlFor="result-vote-id" className="text-indigo-200 font-semibold text-base mb-2 block">
                    結果を見たい投票のID
                  </Label>
                  <Input
                    id="result-vote-id"
                    name="resultVoteId"
                    type="text"
                    placeholder="vote_123456789_abc123"
                    className="h-12 bg-white/10 border-2 border-indigo-400/50 focus:border-indigo-300 text-white placeholder-indigo-200/60 text-base font-medium rounded-xl transition-colors"
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full h-16 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-lg rounded-xl shadow-lg transition-all duration-200"
                >
                  📊 結果を確認する
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        <motion.footer 
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          <motion.p 
            className="text-xl text-purple-200 font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent"
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ✨ © 2025 みんなで投票！- 楽しい投票アプリ ✨
          </motion.p>
        </motion.footer>
      </div>
    </div>
  );
}

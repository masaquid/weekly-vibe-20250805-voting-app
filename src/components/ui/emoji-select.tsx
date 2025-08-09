'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface EmojiSelectProps {
  value?: string;
  onChange: (emoji: string) => void;
  placeholder?: string;
}

const commonEmojis = [
  { category: 'スマイリー', emojis: ['😀', '😃', '😄', '😁', '😊', '😂', '🤣', '😍', '🥰', '😎', '🤔', '😅'] },
  { category: 'ハート', emojis: ['❤️', '🧡', '💛', '💚', '🩵', '💙', '💜', '🤍', '🖤', '🩶', '🤎', '💕'] },
  { category: '手のジェスチャー', emojis: ['👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '👏', '🙌', '🤝', '👋', '🤚'] },
  { category: '食べ物', emojis: ['🍎', '🍌', '🍓', '🍕', '🍔', '🍟', '🌭', '🍿', '🍰', '🎂', '🍪', '🍩'] },
  { category: '飲み物', emojis: ['☕', '🍵', '🥤', '🧃', '🍺', '🍷', '🥂', '🍸', '🍹', '🧊', '💧', '🫖'] },
  { category: '動物', emojis: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐸', '🐯', '🦁', '🐮'] },
  { category: 'スポーツ', emojis: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏓', '🏸', '🥅', '⛳', '🏹', '🎣'] },
  { category: '乗り物', emojis: ['🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒', '🚐', '🛻', '🚚'] },
  { category: '自然', emojis: ['🌞', '🌙', '⭐', '🌟', '☀️', '⛅', '⛈️', '🌈', '🔥', '💧', '🌸', '🌺'] },
  { category: 'オブジェクト', emojis: ['🎵', '🎶', '🎤', '🎧', '📱', '💻', '⌚', '📷', '🎮', '🕹️', '🎯', '🎲'] }
];

export default function EmojiSelect({ value, onChange }: EmojiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(0);

  const handleEmojiSelect = (emoji: string) => {
    onChange(emoji);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Button
        type="button"
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-10 bg-white/10 border-pink-400/50 text-white hover:bg-white/20 flex items-center justify-center text-lg"
      >
        {value || '✨'}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-12 left-0 z-50 bg-gradient-to-br from-purple-900/95 to-blue-900/95 backdrop-blur-lg border-2 border-purple-400/50 rounded-lg shadow-2xl w-80 max-h-96 overflow-hidden"
          >
            {/* カテゴリタブ */}
            <div className="flex overflow-x-auto scrollbar-thin scrollbar-thumb-purple-400 scrollbar-track-transparent">
              {commonEmojis.map((category, index) => (
                <button
                  key={category.category}
                  onClick={() => setSelectedCategory(index)}
                  className={`px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === index
                      ? 'bg-purple-500/50 text-white'
                      : 'text-purple-200 hover:text-white hover:bg-purple-500/30'
                  }`}
                >
                  {category.category}
                </button>
              ))}
            </div>

            {/* 絵文字グリッド */}
            <div className="p-3">
              <div className="grid grid-cols-6 gap-2 max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-400 scrollbar-track-transparent">
                {commonEmojis[selectedCategory].emojis.map((emoji, index) => (
                  <motion.button
                    key={emoji}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.02 }}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleEmojiSelect(emoji)}
                    className="w-10 h-10 flex items-center justify-center text-xl hover:bg-purple-500/30 rounded-lg transition-colors"
                  >
                    {emoji}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* クリアボタン */}
            <div className="p-3 border-t border-purple-400/30">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleEmojiSelect('')}
                className="w-full border-red-400/50 text-red-300 hover:bg-red-400/20"
              >
                絵文字をクリア
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* オーバーレイ */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
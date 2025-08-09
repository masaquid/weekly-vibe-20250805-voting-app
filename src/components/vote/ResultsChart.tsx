'use client';

import { useRef } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { VoteResults } from '@/types/vote';
import { formatDate } from '@/lib/utils';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

interface ResultsChartProps {
  results: VoteResults;
  voteId: string;
}

export default function ResultsChart({ results, voteId }: ResultsChartProps) {
  const chartRef = useRef<ChartJS<'doughnut'> | null>(null);

  const generateColors = (count: number) => {
    const colors = [
      '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
      '#06B6D4', '#F97316', '#84CC16', '#EC4899', '#6B7280'
    ];
    return colors.slice(0, count);
  };

  const chartData = {
    labels: results.choices.map(choice => {
      const emoji = choice.emoji ? `${choice.emoji} ` : '';
      return `${emoji}${choice.text}`;
    }),
    datasets: [
      {
        data: results.choices.map(choice => choice.votes),
        backgroundColor: generateColors(results.choices.length),
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: '#ffffff',
          font: {
            size: 14,
            weight: 'bold' as const
          },
          padding: 20
        }
      },
      tooltip: {
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderWidth: 1,
        callbacks: {
          label: function(context: { label?: string; parsed: number }) {
            const label = context.label || '';
            const value = context.parsed;
            const percentage = results.totalVotes > 0 
              ? Math.round((value / results.totalVotes) * 100) 
              : 0;
            return `${label}: ${value}票 (${percentage}%)`;
          }
        }
      }
    },
  };

  const barData = {
    labels: results.choices.map(choice => {
      const emoji = choice.emoji ? `${choice.emoji} ` : '';
      return `${emoji}${choice.text}`;
    }),
    datasets: [
      {
        label: '得票数',
        data: results.choices.map(choice => choice.votes),
        backgroundColor: generateColors(results.choices.length),
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        borderColor: 'rgba(255, 255, 255, 0.3)',
        borderWidth: 1,
      }
    },
    scales: {
      x: {
        ticks: {
          color: '#ffffff',
          font: {
            weight: 'bold' as const
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      },
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          color: '#ffffff',
          font: {
            weight: 'bold' as const
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      },
    },
  };

  const generateSNSText = () => {
    const sortedChoices = [...results.choices].sort((a, b) => b.votes - a.votes);
    
    let text = `📊 投票結果: ${results.question}\n\n`;
    
    sortedChoices.forEach((choice, index) => {
      const rank = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`;
      const emoji = choice.emoji ? `${choice.emoji} ` : '';
      const percentage = results.totalVotes > 0 
        ? Math.round((choice.votes / results.totalVotes) * 100) 
        : 0;
      text += `${rank} ${emoji}${choice.text}: ${choice.votes}票 (${percentage}%)\n`;
    });
    
    text += `\n総投票数: ${results.totalVotes}票\n`;
    text += `#みんなで投票 #投票結果`;
    
    return text;
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('クリップボードにコピーしました！');
    } catch (err) {
      console.error('Failed to copy:', err);
      alert('コピーに失敗しました');
    }
  };

  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/vote/${voteId}`;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* 結果概要 */}
      <Card className="bg-white/10 backdrop-blur-lg border-2 border-cyan-400/30 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-green-300 font-bold">✅ 投票完了！</CardTitle>
          <p className="text-xl font-bold text-white">{results.question}</p>
          <p className="text-sm text-cyan-200 font-medium">
            作成日: {formatDate(results.createdAt)} | 総投票数: {results.totalVotes}票
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 円グラフ */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4">割合表示</h3>
              <Doughnut ref={chartRef} data={chartData} options={chartOptions} />
            </div>
            
            {/* 棒グラフ */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4">得票数表示</h3>
              <Bar data={barData} options={barOptions} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 詳細結果 */}
      <Card className="bg-white/10 backdrop-blur-lg border-2 border-purple-400/30 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-white font-bold">📊 詳細結果</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {results.choices
              .sort((a, b) => b.votes - a.votes)
              .map((choice, index) => {
                const percentage = results.totalVotes > 0 
                  ? Math.round((choice.votes / results.totalVotes) * 100) 
                  : 0;
                const rank = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`;
                
                return (
                  <div key={choice.id} className="flex items-center justify-between p-4 bg-white/10 border border-white/20 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{rank}</span>
                      {choice.emoji && <span className="text-xl">{choice.emoji}</span>}
                      <span className="font-bold text-white">{choice.text}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-white text-lg">{choice.votes}票</div>
                      <div className="text-sm text-cyan-200 font-medium">{percentage}%</div>
                    </div>
                  </div>
                );
              })}
          </div>
        </CardContent>
      </Card>

      {/* SNS共有 */}
      <Card className="bg-white/10 backdrop-blur-lg border-2 border-indigo-400/30 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-white font-bold">📱 結果を共有</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-bold text-white mb-3">SNS投稿用テキスト</h4>
            <textarea
              className="w-full p-4 border-2 border-white/30 bg-white/10 text-white placeholder-white/60 rounded-xl resize-none backdrop-blur-sm font-medium"
              rows={8}
              value={generateSNSText()}
              readOnly
            />
          </div>
          
          <div className="flex gap-4 flex-wrap">
            <Button 
              onClick={() => copyToClipboard(generateSNSText())}
              className="h-14 px-6 text-base font-semibold rounded-xl bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white shadow-lg transition-all duration-200"
            >
              📋 テキストをコピー
            </Button>
            <Button 
              onClick={() => copyToClipboard(shareUrl)} 
              variant="outline"
              className="h-14 px-6 text-base font-semibold rounded-xl bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 hover:border-white/50 shadow-lg transition-all duration-200"
            >
              🔗 投票URLをコピー
            </Button>
            <Button 
              onClick={() => copyToClipboard(`${typeof window !== 'undefined' ? window.location.origin : ''}/results/${voteId}`)} 
              variant="outline"
              className="h-14 px-6 text-base font-semibold rounded-xl bg-purple-500/20 border-2 border-purple-400/50 text-white hover:bg-purple-500/30 hover:border-purple-400/70 shadow-lg transition-all duration-200"
            >
              📊 結果URLをコピー
            </Button>
            <Button 
              variant="outline"
              onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(generateSNSText())}`, '_blank')}
              className="h-14 px-6 text-base font-semibold rounded-xl bg-blue-500/20 border-2 border-blue-400/50 text-white hover:bg-blue-500/30 hover:border-blue-400/70 shadow-lg transition-all duration-200"
            >
              🐦 Twitterで共有
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
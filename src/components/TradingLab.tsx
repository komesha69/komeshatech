import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { downloadManager } from '@/utils/downloadManager';

const TradingLab = () => {
  const strategyMetrics = [
    { label: 'Win Rate', value: '73.2%', trend: 'up' },
    { label: 'Avg. Return', value: '2.4%', trend: 'up' },
    { label: 'Max Drawdown', value: '8.1%', trend: 'down' },
    { label: 'Sharpe Ratio', value: '1.86', trend: 'up' },
  ];

  const timeframes = [
    { name: '15M', color: 'cyber-aqua', active: true },
    { name: '1H', color: 'neon-pink', active: true },
    { name: '4H', color: 'electric-yellow', active: false },
    { name: '1D', color: 'text-light', active: false },
  ];

  const handleCVDownload = async () => {
    await downloadManager.initiateDownload(
      'https://drive.google.com/file/d/1CZIur6ujvKKybbO8ST7DlYgql8PkPAj6/view?usp=sharing'
    );
  };

  return (
    <section id="trading" className="py-20 px-6 bg-gradient-to-br from-slate-900 to-space-blue">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-cyber-aqua neon-text mb-4">
            K50 Trading Lab
          </h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">
            Advanced algorithmic trading system with multi-timeframe analysis and adaptive EMA strategies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Strategy Overview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="glass-panel p-6 rounded-lg">
              <h3 className="text-2xl font-orbitron text-electric-yellow mb-6">
                Strategy Logic
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-cyber-aqua rounded-full animate-pulse" />
                  <span className="text-text-light">Multi-timeframe confluence (15M/1H)</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-neon-pink rounded-full animate-pulse" />
                  <span className="text-text-light">Adaptive EMA crossover signals</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-electric-yellow rounded-full animate-pulse" />
                  <span className="text-text-light">Dynamic risk management</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-cyber-aqua rounded-full animate-pulse" />
                  <span className="text-text-light">Real-time market adaptation</span>
                </div>
              </div>
            </div>

            {/* Timeframes */}
            <div className="glass-panel p-6 rounded-lg">
              <h4 className="text-xl font-orbitron text-neon-pink mb-4">
                Active Timeframes
              </h4>
              <div className="grid grid-cols-4 gap-4">
                {timeframes.map((tf) => (
                  <div
                    key={tf.name}
                    className={`p-3 rounded-lg text-center transition-all duration-300 ${
                      tf.active 
                        ? `bg-${tf.color}/20 text-${tf.color} border border-${tf.color}/50` 
                        : 'bg-gray-700/50 text-gray-400'
                    }`}
                  >
                    <div className="font-jetbrains font-bold">{tf.name}</div>
                    <div className="text-xs mt-1">
                      {tf.active ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Download Section */}
            <motion.div
              className="glass-panel p-6 rounded-lg text-center"
              whileHover={{ scale: 1.02 }}
            >
              <h4 className="text-xl font-orbitron text-electric-yellow mb-4">
                Documentation & CV
              </h4>
              <div className="space-y-3">
                <button className="w-full cyber-button text-space-blue font-semibold py-3 rounded-lg transition-all duration-300 hover:scale-105">
                  Download Trading Strategy Guide
                </button>
                <button 
                  onClick={handleCVDownload}
                  className="w-full glass-panel text-cyber-aqua font-semibold py-3 rounded-lg border border-cyber-aqua/50 hover:bg-cyber-aqua/10 transition-all duration-300"
                >
                  Download CV & Portfolio
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Performance Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
              {strategyMetrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  className="glass-panel p-4 rounded-lg text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    {metric.trend === 'up' ? (
                      <ArrowUp className="w-4 h-4 text-cyber-aqua" />
                    ) : (
                      <ArrowDown className="w-4 h-4 text-neon-pink" />
                    )}
                    <span className="text-2xl font-orbitron font-bold text-electric-yellow">
                      {metric.value}
                    </span>
                  </div>
                  <div className="text-text-light text-sm">{metric.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Simulated Chart */}
            <div className="glass-panel p-6 rounded-lg">
              <h4 className="text-xl font-orbitron text-cyber-aqua mb-4">
                Backtest Results
              </h4>
              <div className="h-64 relative overflow-hidden rounded-lg bg-space-blue/50">
                {/* Simulated chart lines */}
                <svg className="w-full h-full">
                  <defs>
                    <linearGradient id="profitGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#00fff0" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#00fff0" stopOpacity="0.1"/>
                    </linearGradient>
                  </defs>
                  <path
                    d="M 20 200 Q 100 150, 180 120 T 340 80 T 500 60"
                    stroke="#00fff0"
                    strokeWidth="3"
                    fill="none"
                    className="animate-pulse"
                  />
                  <path
                    d="M 20 200 Q 100 150, 180 120 T 340 80 T 500 60 L 500 240 L 20 240 Z"
                    fill="url(#profitGradient)"
                    opacity="0.3"
                  />
                </svg>
                
                {/* Chart overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-orbitron font-bold text-cyber-aqua mb-2">
                      +124.7%
                    </div>
                    <div className="text-text-light text-sm">
                      Total Return (12 months)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="glass-panel p-6 rounded-lg">
              <h4 className="text-xl font-orbitron text-neon-pink mb-4">
                Technology Stack
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {['Python', 'MT5 API', 'PostgreSQL', 'Docker', 'Redis', 'Jupyter'].map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center space-x-2 p-2 bg-neon-pink/10 rounded"
                  >
                    <div className="w-2 h-2 bg-neon-pink rounded-full" />
                    <span className="text-text-light font-jetbrains text-sm">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TradingLab;

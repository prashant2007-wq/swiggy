import { motion } from 'framer-motion';
import {
  Bot,
  Cpu,
  RefreshCw,
  Send,
  ShoppingBag,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BudgetMeter } from '../components/BudgetMeter';
import { ChatBubble } from '../components/ChatBubble';
import { FoodImage } from '../components/FoodImage';
import { generateBudgetBhaiPlan } from '../services/swiggyMcp';
import { useAppStore } from '../store/useAppStore';
import type { BudgetBhaiPlan } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'bhai';
  text: string;
  plan?: BudgetBhaiPlan;
}

const QUICK_PROMPTS = [
  '₹150, veg, 2 people',
  'Late night cravings under ₹200',
  'Cheap protein meal',
  'Birthday treat for 5 under ₹500',
];

export const BudgetBhaiPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useAppStore((s) => s.location);
  const mcpMode = useAppStore((s) => s.mcpMode);
  const toggleMcpMode = useAppStore((s) => s.toggleMcpMode);
  const activePoolId = useAppStore((s) => s.activePoolId);
  const addItemToPool = useAppStore((s) => s.addItemToPool);
  const addToast = useAppStore((s) => s.addToast);

  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [activeThinkingStep, setActiveThinkingStep] = useState(0);
  const [lastPrompt, setLastPrompt] = useState('₹150, veg, 2 people');
  const [swapSeed, setSwapSeed] = useState(0);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'bhai',
      text: 'Kya haal hai, dost! Tell me your budget, mood, or how many hostel mates are eating — I will scan live Swiggy MCP menus & build your optimal pool cart.',
    },
  ]);

  const thinkingLabels = [
    `Searching restaurants near ${location}...`,
    'Checking live menus & student offers...',
    'Optimising cart under budget + ₹0 pool delivery...',
  ];

  useEffect(() => {
    if (!isThinking) return;
    const t1 = setTimeout(() => setActiveThinkingStep(1), 450);
    const t2 = setTimeout(() => setActiveThinkingStep(2), 950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isThinking]);

  const runPrompt = async (
    promptText: string,
    opts?: { makeCheaper?: boolean; nextSeed?: number }
  ) => {
    const trimmed = promptText.trim();
    if (!trimmed || isThinking) return;

    setLastPrompt(trimmed);
    setInput('');
    setActiveThinkingStep(0);
    setIsThinking(true);

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
    ]);

    await new Promise((r) => setTimeout(r, 1350));
    const plan = await generateBudgetBhaiPlan(trimmed, location, mcpMode, {
      makeCheaper: opts?.makeCheaper,
      swapSeed: opts?.nextSeed ?? swapSeed,
    });

    setIsThinking(false);
    setMessages((prev) => [
      ...prev,
      {
        id: `b-${Date.now()}`,
        sender: 'bhai',
        text: plan.summary,
        plan,
      },
    ]);
  };

  const handleAddPlanToPool = (plan: BudgetBhaiPlan) => {
    plan.items.forEach((item) => {
      for (let i = 0; i < item.quantity; i++) {
        addItemToPool(activePoolId, item.menuItem, 'u1');
      }
    });
    addToast({
      message: `Added ${plan.items.length} Budget Bhai items to Pool Cart!`,
      subtext: `Saved ₹${plan.savings} via Swiggy Pool`,
      type: 'success',
    });
    navigate(`/pool/${activePoolId}`);
  };

  return (
    <div className="py-6 max-w-4xl mx-auto space-y-5">
      {/* Header with Swiggy MCP Badge & Dev Toggle */}
      <div className="glass-panel-strong rounded-[24px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 rounded-2xl swiggy-gradient flex items-center justify-center text-white shadow-lg shadow-orange-500/25">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#282C3F] dark:text-white">
                Budget Bhai AI
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E8] dark:bg-[#FC8019]/20 border border-[#FC8019]/30 px-2.5 py-0.5 text-[10px] font-extrabold text-[#FC8019]">
                <Cpu className="h-3 w-3" />
                Powered by Swiggy MCP
              </span>
            </div>
            <p className="text-xs text-[#686B78] dark:text-slate-400">
              Builds hostel-friendly carts from your exact budget &amp; craving
            </p>
          </div>
        </div>

        {/* Dev Toggle: Live MCP / Mock */}
        <button
          type="button"
          onClick={toggleMcpMode}
          className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full glass-panel px-3.5 py-1.5 text-xs font-bold text-[#282C3F] dark:text-white"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              mcpMode === 'live' ? 'bg-[#60B246]' : 'bg-[#FC8019]'
            }`}
          />
          <span>MCP Mode: {mcpMode === 'live' ? 'Live Endpoint' : 'Mock (Demo Safe)'}</span>
        </button>
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((qp) => (
          <motion.button
            key={qp}
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => runPrompt(qp)}
            className="glass-panel rounded-full px-3.5 py-1.5 text-xs font-bold text-[#282C3F] dark:text-slate-200 hover:border-[#FC8019] hover:text-[#FC8019] transition-colors inline-flex items-center gap-1.5"
          >
            <Sparkles className="h-3 w-3 text-[#FC8019]" />
            <span>{qp}</span>
          </motion.button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="glass-panel rounded-[26px] p-4 sm:p-6 space-y-4 min-h-[260px] sm:min-h-[380px] flex flex-col justify-between">
        <div className="space-y-4 max-h-[540px] overflow-y-auto pr-1">
          {messages.map((msg) => (
            <ChatBubble
              key={msg.id}
              sender={msg.sender}
              text={msg.text}
              thinkingSteps={msg.plan?.thinkingSteps}
              usedMcpTools={msg.plan?.usedMcpTools}
            >
              {msg.plan && (
                <div className="space-y-3 mt-2">
                  <BudgetMeter
                    spent={msg.plan.totalCost}
                    budget={msg.plan.budget}
                  />

                  {/* Cascading Cart Items */}
                  <div className="space-y-2">
                    {msg.plan.items.map((item, idx) => (
                      <motion.div
                        key={`${item.menuItem.id}-${idx}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center justify-between gap-3 rounded-xl bg-white/75 dark:bg-white/5 p-2.5 border border-black/5 dark:border-white/10"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl">
                            <FoodImage
                              src={item.menuItem.image}
                              alt={item.menuItem.name}
                              className="h-full w-full"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-xs font-bold text-[#282C3F] dark:text-white">
                              {item.menuItem.name}
                            </div>
                            <div className="text-[11px] text-[#686B78] dark:text-slate-400">
                              {item.restaurantName} • {item.menuItem.isVeg ? 'Veg' : 'Non-Veg'}
                            </div>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-[#282C3F] dark:text-white shrink-0">
                          ₹{item.menuItem.price}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleAddPlanToPool(msg.plan!)}
                      className="swiggy-gradient rounded-xl px-4 py-2 text-xs font-bold text-white shadow-md inline-flex items-center gap-1.5"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Add to Pool (₹{msg.plan.totalCost})</span>
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => {
                        const next = swapSeed + 1;
                        setSwapSeed(next);
                        runPrompt(lastPrompt, { nextSeed: next });
                      }}
                      className="rounded-xl bg-white/80 dark:bg-white/10 px-3 py-2 text-xs font-bold text-[#282C3F] dark:text-white hover:border-[#FC8019] border border-black/5 dark:border-white/10 inline-flex items-center gap-1.5"
                    >
                      <RefreshCw className="h-3.5 w-3.5 text-[#FC8019]" />
                      <span>Swap item</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => runPrompt(lastPrompt, { makeCheaper: true })}
                      className="rounded-xl bg-white/80 dark:bg-white/10 px-3 py-2 text-xs font-bold text-[#60B246] dark:text-[#48C479] border border-black/5 dark:border-white/10 inline-flex items-center gap-1.5"
                    >
                      <TrendingDown className="h-3.5 w-3.5" />
                      <span>Make it cheaper</span>
                    </button>
                  </div>
                </div>
              )}
            </ChatBubble>
          ))}

          {/* Typing / Thinking Indicator */}
          {isThinking && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-start gap-3"
            >
              <div className="h-9 w-9 shrink-0 rounded-2xl swiggy-gradient flex items-center justify-center text-white">
                <Bot className="h-5 w-5 animate-pulse" />
              </div>
              <div className="glass-panel-strong rounded-2xl rounded-tl-sm px-4 py-3 space-y-1.5">
                {thinkingLabels.slice(0, activeThinkingStep + 1).map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 text-xs font-semibold text-[#FC8019]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FC8019] animate-ping" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runPrompt(input);
          }}
          className="mt-4 flex items-center gap-2 rounded-2xl bg-white/85 dark:bg-[#1A1C26] border border-black/10 dark:border-white/15 px-4 py-2.5 focus-within:ring-2 focus-within:ring-[#FC8019]"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. ₹180, veg, 2 people near Gate 2..."
            aria-label="Ask Budget Bhai"
            className="w-full bg-transparent text-sm font-medium text-[#282C3F] dark:text-white placeholder:text-[#93959F] focus:outline-none"
          />
          <motion.button
            type="submit"
            whileTap={{ scale: 0.94 }}
            disabled={!input.trim() || isThinking}
            className="swiggy-gradient rounded-xl p-2.5 text-white disabled:opacity-40"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </motion.button>
        </form>
      </div>
    </div>
  );
};

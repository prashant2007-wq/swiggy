import { motion } from 'framer-motion';
import { Bot, CheckCircle2 } from 'lucide-react';
import React from 'react';

interface ChatBubbleProps {
  sender: 'user' | 'bhai';
  text: string;
  thinkingSteps?: string[];
  usedMcpTools?: string[];
  children?: React.ReactNode;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  sender,
  text,
  thinkingSteps,
  usedMcpTools,
  children,
}) => {
  const isUser = sender === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="h-9 w-9 shrink-0 rounded-2xl swiggy-gradient flex items-center justify-center text-white shadow-md">
          <Bot className="h-5 w-5" />
        </div>
      )}

      <div
        className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm ${
          isUser
            ? 'swiggy-gradient text-white rounded-tr-sm shadow-md'
            : 'glass-panel-strong text-[#282C3F] dark:text-white rounded-tl-sm'
        }`}
      >
        {thinkingSteps && thinkingSteps.length > 0 && (
          <div className="mb-3 space-y-1.5 border-b border-black/5 dark:border-white/10 pb-2.5">
            {thinkingSteps.map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-2 text-[11px] font-semibold text-[#60B246] dark:text-[#48C479]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span>{step}</span>
              </motion.div>
            ))}
          </div>
        )}

        <p className="font-medium leading-relaxed">{text}</p>

        {usedMcpTools && usedMcpTools.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {usedMcpTools.map((tool) => (
              <span
                key={tool}
                className="rounded-md bg-[#FC8019]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#FC8019]"
              >
                mcp:{tool}()
              </span>
            ))}
          </div>
        )}

        {children && <div className="mt-3">{children}</div>}
      </div>
    </motion.div>
  );
};

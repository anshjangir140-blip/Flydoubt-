import { motion } from 'framer-motion';
import { BrainCircuit, User } from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';
import { cn, parseContextMessage } from '@/lib/utils';

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  imageUrl?: string;
}

export function MessageBubble({ role, content, imageUrl }: MessageBubbleProps) {
  const isUser = role === 'user';
  const displayContent = isUser ? parseContextMessage(content).content : content;
  const context = isUser ? parseContextMessage(content) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "flex gap-3 w-full max-w-3xl mx-auto py-5 px-4 md:px-6",
        !isUser && "bg-white/[0.02] border-y border-white/5"
      )}
    >
      {/* Avatar */}
      <div className="flex-shrink-0 pt-0.5">
        {isUser ? (
          <div className="w-7 h-7 rounded-full bg-white/8 border border-white/12 flex items-center justify-center">
            <User className="w-4 h-4 text-white/50" />
          </div>
        ) : (
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-md shadow-primary/20">
            <BrainCircuit className="w-4 h-4 text-white" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-white/60 tracking-wide">
            {isUser ? 'You' : 'Flydoubt AI'}
          </span>
          {isUser && context?.exam && context?.subject && (
            <>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-semibold tracking-wider uppercase">
                {context.exam}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20 font-semibold tracking-wider uppercase">
                {context.subject}
              </span>
            </>
          )}
        </div>

        {/* Uploaded image */}
        {imageUrl && (
          <div className="mb-3">
            <img
              src={imageUrl}
              alt="Uploaded"
              className="max-h-64 max-w-full w-auto rounded-xl border border-white/10 shadow-lg object-contain"
            />
          </div>
        )}

        {isUser ? (
          <p className="text-white/85 text-sm leading-relaxed whitespace-pre-wrap">
            {displayContent}
          </p>
        ) : (
          <MarkdownRenderer content={displayContent} />
        )}
      </div>
    </motion.div>
  );
}

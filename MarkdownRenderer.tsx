import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { cn } from '@/lib/utils';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
  return (
    <div className={cn("prose prose-invert max-w-none break-words", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          a: ({ node, ...props }) => (
            <a target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors" {...props} />
          ),
          code: ({ node, inline, className, children, ...props }: any) => {
            const match = /language-(\w+)/.exec(className || '');
            return !inline ? (
              <div className="relative group rounded-xl overflow-hidden my-4 border border-border/50">
                <div className="absolute top-0 left-0 right-0 px-4 py-1.5 bg-secondary/80 border-b border-border/50 text-xs text-muted-foreground flex justify-between items-center">
                  <span>{match?.[1] || 'code'}</span>
                </div>
                <pre className="!mt-0 !mb-0 !rounded-none !bg-secondary/30 pt-10 pb-4 px-4 overflow-x-auto">
                  <code className={className} {...props}>
                    {children}
                  </code>
                </pre>
              </div>
            ) : (
              <code className="bg-secondary/50 px-1.5 py-0.5 rounded-md text-sm font-medium text-primary-foreground" {...props}>
                {children}
              </code>
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

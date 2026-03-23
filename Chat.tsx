import { useState, useRef, useEffect } from 'react';
import { useRoute, useLocation } from 'wouter';
import { useQueryClient } from '@tanstack/react-query';
import { Sidebar, MobileHeader } from '@/components/Sidebar';
import { WelcomeScreen } from '@/components/WelcomeScreen';
import { MessageBubble } from '@/components/MessageBubble';
import { ChatInput } from '@/components/ChatInput';
import { useChatStream } from '@/hooks/use-chat-stream';
import { 
  useListOpenaiMessages, 
  useCreateOpenaiConversation,
  getListOpenaiConversationsQueryKey 
} from '@workspace/api-client-react';
import { formatContextMessage } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export default function Chat() {
  const [match, params] = useRoute('/c/:id');
  const [location, setLocation] = useLocation();
  const queryClient = useQueryClient();
  
  const conversationId = match ? parseInt(params.id) : null;
  const isNewChat = !conversationId;

  const [examMode, setExamMode] = useState<'NEET' | 'JEE'>('NEET');
  
  const { data: historicalMessages, isLoading: isMessagesLoading } = useListOpenaiMessages(conversationId || 0, {
    query: { enabled: !!conversationId }
  });
  
  const createMutation = useCreateOpenaiConversation();
  const { sendMessage, streamedContent, isStreaming } = useChatStream();
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const [optimisticUserMsg, setOptimisticUserMsg] = useState<string | null>(null);
  const [optimisticImageUrl, setOptimisticImageUrl] = useState<string | null>(null);

  // Scroll to bottom on new messages (only when there are messages to show)
  useEffect(() => {
    const hasContent = optimisticUserMsg || streamedContent || (historicalMessages && historicalMessages.length > 0);
    if (scrollRef.current && hasContent) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [historicalMessages, streamedContent, optimisticUserMsg]);

  const handleSend = async (
    rawContent: string,
    exam: string,
    subject: string,
    imageBase64?: string,
    imageMediaType?: string
  ) => {
    const formattedContent = formatContextMessage(exam, subject, rawContent);
    
    // Store image data URL for optimistic display
    const imageDataUrl = imageBase64
      ? `data:${imageMediaType || 'image/jpeg'};base64,${imageBase64}`
      : null;

    if (isNewChat) {
      const title = rawContent.length > 40 ? rawContent.substring(0, 40) + '...' : rawContent;
      setOptimisticUserMsg(formattedContent);
      setOptimisticImageUrl(imageDataUrl);
      
      try {
        const newConv = await createMutation.mutateAsync({ data: { title } });
        queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
        setLocation(`/c/${newConv.id}`);
        await sendMessage(newConv.id, formattedContent, imageBase64, imageMediaType);
      } catch (e) {
        console.error("Failed to create chat", e);
        setOptimisticUserMsg(null);
        setOptimisticImageUrl(null);
      }
    } else {
      setOptimisticUserMsg(formattedContent);
      setOptimisticImageUrl(imageDataUrl);
      await sendMessage(conversationId, formattedContent, imageBase64, imageMediaType);
      setOptimisticUserMsg(null);
      setOptimisticImageUrl(null);
    }
  };

  const displayMessages = [...(historicalMessages || [])].sort((a, b) => 
    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 relative overflow-hidden">
        <MobileHeader />
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto scroll-smooth"
        >
          {isNewChat && !optimisticUserMsg ? (
            <WelcomeScreen 
              examMode={examMode} 
              onSelectSuggestion={(text) => handleSend(text, examMode, examMode === 'NEET' ? 'Physics' : 'Mathematics')} 
            />
          ) : (
            <div className="flex flex-col pb-8 pt-4">
              {isMessagesLoading && !optimisticUserMsg && (
                <div className="flex items-center justify-center p-12">
                  <Loader2 className="w-8 h-8 animate-spin text-primary/50" />
                </div>
              )}
              
              {displayMessages.map((msg) => (
                <MessageBubble key={msg.id} role={msg.role as any} content={msg.content} />
              ))}
              
              {optimisticUserMsg && !historicalMessages?.some(m => m.content === optimisticUserMsg) && (
                <MessageBubble
                  role="user"
                  content={optimisticUserMsg}
                  imageUrl={optimisticImageUrl ?? undefined}
                />
              )}
              
              {isStreaming && (
                <MessageBubble 
                  role="assistant" 
                  content={streamedContent || "✦ Thinking..."} 
                />
              )}
            </div>
          )}
        </div>

        <div className="flex-shrink-0 bg-gradient-to-t from-background via-background to-transparent pt-4">
          <ChatInput 
            onSend={handleSend} 
            isStreaming={isStreaming || createMutation.isPending} 
            examMode={examMode}
            setExamMode={setExamMode}
          />
        </div>
      </main>
    </div>
  );
}

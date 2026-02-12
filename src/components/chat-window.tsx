'use client';

import { useState } from 'react';
import type { Message } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface ChatWindowProps {
  initialMessages: Message[];
}

export function ChatWindow({ initialMessages }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  
  const avatarPlaceholders = PlaceHolderImages.filter((p) => p.id.startsWith('avatar'));
  const getAvatar = (avatarId: string) => {
    return avatarPlaceholders.find(p => p.id === avatarId);
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const message: Message = {
        id: `m${messages.length + 1}`,
        author: 'You',
        text: newMessage.trim(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        avatarId: 'avatar-2',
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  return (
    <div className="flex flex-col h-[500px]">
      <ScrollArea className="flex-1 p-4 pr-6">
        <div className="space-y-6">
          {messages.map((message) => {
            const isYou = message.author === 'You';
            const avatar = getAvatar(message.avatarId);
            return (
              <div
                key={message.id}
                className={cn('flex items-end gap-3', isYou && 'flex-row-reverse')}
              >
                <Avatar className="h-8 w-8">
                  {avatar && <AvatarImage src={avatar.imageUrl} alt={message.author} data-ai-hint={avatar.imageHint} />}
                  <AvatarFallback>{message.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    'max-w-xs md:max-w-md rounded-2xl p-3 shadow',
                    isYou
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-secondary text-secondary-foreground rounded-bl-none'
                  )}
                >
                  <p className="text-sm">{message.text}</p>
                   <p className={cn('text-xs mt-1', isYou ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
                     {message.author} at {message.timestamp}
                    </p>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            autoComplete="off"
          />
          <Button type="submit" size="icon" disabled={!newMessage.trim()}>
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  );
}

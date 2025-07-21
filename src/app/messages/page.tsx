"use client";

import { Header } from '@/components/header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuth } from '@/context/auth-context';
import { cn } from '@/lib/utils';
import { SendHorizonal } from 'lucide-react';
import { useState } from 'react';

type Message = {
  id: number;
  sender: 'patient' | 'doctor' | 'caretaker';
  text: string;
  timestamp: string;
  medication?: string;
};

const initialMessages: Message[] = [
    { id: 1, sender: 'doctor', text: "Good morning! I've reviewed your latest ECG readings. Everything looks stable. How are you feeling with the new medication?", timestamp: '9:05 AM', medication: 'Lisinopril 10mg' },
    { id: 2, sender: 'patient', text: "I'm feeling much better, thank you doctor. No side effects so far.", timestamp: '9:10 AM' },
    { id: 3, sender: 'doctor', text: "That's great to hear. Remember to take it at the same time every day. Let's check in again in a week.", timestamp: '9:12 AM', medication: 'Lisinopril 10mg' },
    { id: 4, sender: 'patient', text: "Will do. Thanks for checking in!", timestamp: '9:15 AM' },
];

export default function MessagesPage() {
    const { user } = useAuth();
    const [messages, setMessages] = useState(initialMessages);
    const [newMessage, setNewMessage] = useState('');

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !user) return;

        const message: Message = {
            id: messages.length + 1,
            sender: user.role as 'patient' | 'doctor' | 'caretaker',
            text: newMessage,
            timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        };

        setMessages([...messages, message]);
        setNewMessage('');
    };

    const getChatParticipant = () => {
        if (!user) return "";
        switch(user.role) {
            case 'doctor':
                return "Chat with Patient John Doe";
            case 'patient':
                return "Chat with Dr. Smith";
            case 'caretaker':
                return "Chat with Patient John Doe & Dr. Smith";
            default:
                return "Chat";
        }
    }

  return (
    <div className="flex h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col p-4 md:p-6">
        <div className="flex h-full flex-col rounded-lg border">
          <div className="border-b p-4">
            <h1 className="text-xl font-semibold">{getChatParticipant()}</h1>
          </div>
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'flex items-end gap-2',
                    msg.sender === user?.role ? 'justify-end' : 'justify-start'
                  )}
                >
                    {msg.sender !== user?.role && (
                         <Avatar className="h-8 w-8">
                            <AvatarImage src={`https://placehold.co/40x40.png`} data-ai-hint={msg.sender === 'doctor' ? "professional doctor" : "generic person"} />
                            <AvatarFallback>{msg.sender.substring(0,2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                    )}
                  <div
                    className={cn(
                      'max-w-xs rounded-lg p-3 lg:max-w-md',
                      msg.sender === user?.role
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    <p className="text-sm">{msg.text}</p>
                    {msg.medication && (
                        <p className="mt-2 text-xs font-semibold opacity-80">
                            Regarding: {msg.medication}
                        </p>
                    )}
                    <p className={cn("text-xs mt-1", msg.sender === user?.role ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
                      {msg.timestamp}
                    </p>
                  </div>
                   {msg.sender === user?.role && (
                         <Avatar className="h-8 w-8">
                            <AvatarImage src={`https://placehold.co/40x40.png`} data-ai-hint={user.role === 'doctor' ? "professional doctor" : "generic person"}/>
                            <AvatarFallback>{user.role.substring(0,2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                    )}
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="border-t p-4">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button type="submit" size="icon">
                <SendHorizonal className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

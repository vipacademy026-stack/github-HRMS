'use client';

import { useState, useRef, useEffect } from 'react';
import { aiService, AIMessage } from '@/lib/ai-service';
import { AIConfigDialog } from '@/components/ai-config-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Bot, Send, Mic, Paperclip, Sparkles, 
  User, MessageSquare, Lightbulb, Zap, Settings,
  FileText, Calendar, Users, TrendingUp
} from 'lucide-react';

interface AIAssistantProps {
  userRole: 'employee' | 'manager' | 'hr';
  className?: string;
}

export function AIAssistant({ userRole, className = '' }: AIAssistantProps) {
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: aiService.isConfigured() 
        ? `Hi! I'm your AI HR assistant. I can help you with performance reviews, goal setting, leave requests, policy questions, and more. What can I help you with today?`
        : `Welcome! To get started, please configure your AI assistant by clicking the settings button above.`,
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const suggestedActions = {
    employee: [
      { icon: Calendar, text: 'Request time off', action: 'leave-request' },
      { icon: TrendingUp, text: 'Update goal progress', action: 'goal-update' },
      { icon: FileText, text: 'Generate performance summary', action: 'performance-summary' },
      { icon: Users, text: 'Find team schedule', action: 'team-schedule' }
    ],
    manager: [
      { icon: Users, text: 'Team performance overview', action: 'team-performance' },
      { icon: Calendar, text: 'Schedule team meeting', action: 'schedule-meeting' },
      { icon: FileText, text: 'Generate team report', action: 'team-report' },
      { icon: TrendingUp, text: 'Review pending approvals', action: 'pending-approvals' }
    ],
    hr: [
      { icon: Users, text: 'Analyze attrition trends', action: 'attrition-analysis' },
      { icon: FileText, text: 'Generate job description', action: 'job-description' },
      { icon: TrendingUp, text: 'Workforce analytics', action: 'workforce-analytics' },
      { icon: Lightbulb, text: 'Policy recommendations', action: 'policy-recommendations' }
    ]
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim() && !content) return;

    if (!aiService.isConfigured()) {
      toast.error('Please configure your AI assistant first');
      setShowConfig(true);
      return;
    }

    const userMessage: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: content,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponse = await aiService.sendMessage(content, userRole);
      const assistantMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I'm sorry, I encountered an error: ${error instanceof Error ? error.message : 'Unknown error'}. Please check your AI configuration.`,
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, errorMessage]);
      toast.error('AI assistant error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (action: string) => {
    const suggestionTexts: Record<string, string> = {
      'leave-request': 'Help me request time off for next week',
      'goal-update': 'Show me my current goals and help me update progress',
      'performance-summary': 'Generate a summary of my performance this quarter',
      'team-schedule': 'What does my team schedule look like this week?',
      'team-performance': 'Give me an overview of my team\'s performance metrics',
      'schedule-meeting': 'Help me schedule a team standup meeting',
      'team-report': 'Generate a comprehensive team performance report',
      'pending-approvals': 'Show me all pending approvals that need my attention',
      'attrition-analysis': 'Analyze current attrition trends and provide insights',
      'job-description': 'Help me create a job description for a new role',
      'workforce-analytics': 'Show me key workforce analytics and trends',
      'policy-recommendations': 'Suggest policy updates based on current trends'
    };

    handleSendMessage(suggestionTexts[action] || action);
  };

  const handleConfigureAI = () => {
    setShowConfig(true);
  };

  return (
    <>
      <Card className={`flex flex-col h-96 ${className}`}>
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center justify-between text-lg">
            <div className="flex items-center">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full mr-3">
                <Bot className="w-5 h-5 text-white" />
              </div>
              AI HR Assistant
              <Badge variant="secondary" className="ml-2">
                <Sparkles className="w-3 h-3 mr-1" />
                {aiService.isConfigured() ? 'AI-Powered' : 'Not Configured'}
              </Badge>
            </div>
            <Button variant="ghost" size="sm" onClick={handleConfigureAI}>
              <Settings className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
      
        <CardContent className="flex-1 flex flex-col space-y-4 p-4">
          {/* Configuration Alert */}
          {!aiService.isConfigured() && (
            <Alert>
              <Settings className="h-4 w-4" />
              <AlertDescription>
                Configure your AI assistant to start using intelligent HR features.
                <Button variant="link" className="p-0 h-auto ml-1" onClick={handleConfigureAI}>
                  Set up now
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {/* Messages */}
          <ScrollArea ref={scrollAreaRef} className="flex-1 pr-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.role === 'assistant' && (
                        <Bot className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      )}
                      {message.role === 'user' && (
                        <User className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      )}
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <Bot className="w-4 h-4" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Suggested Actions */}
          {messages.length === 1 && aiService.isConfigured() && (
            <div className="space-y-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">Suggested actions:</p>
              <div className="grid grid-cols-2 gap-2">
                {suggestedActions[userRole].map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="justify-start h-auto p-2 text-xs"
                    onClick={() => handleSuggestionClick(suggestion.action)}
                  >
                    <suggestion.icon className="w-3 h-3 mr-1" />
                    {suggestion.text}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={aiService.isConfigured() ? "Ask me anything about HR..." : "Configure AI to start chatting..."}
                className="pr-20"
                disabled={!aiService.isConfigured()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(input);
                  }
                }}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
                <Button variant="ghost" size="sm" className="p-1 h-6 w-6">
                  <Paperclip className="w-3 h-3" />
                </Button>
                <Button variant="ghost" size="sm" className="p-1 h-6 w-6">
                  <Mic className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <Button 
              onClick={() => handleSendMessage(input)}
              disabled={!input.trim() || isLoading || !aiService.isConfigured()}
              size="sm"
              className="bg-gradient-to-r from-blue-600 to-teal-600"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <AIConfigDialog open={showConfig} onOpenChange={setShowConfig} />
    </>
  );
}
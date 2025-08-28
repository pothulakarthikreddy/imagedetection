import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Loader2, Brain, MessageCircle, Send, Lightbulb, HelpCircle, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DetectionResult {
  status: "original" | "forgery";
  histogramSimilarity: number;
  hashComparison: number;
  confidence?: number;
}

interface AIExplanationProps {
  result: DetectionResult;
  imageNames?: string[];
}

interface ConversationMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIExplanation({ result, imageNames = [] }: AIExplanationProps) {
  const [explanation, setExplanation] = useState<string>("");
  const [isLoadingExplanation, setIsLoadingExplanation] = useState(false);
  const [isLoadingResponse, setIsLoadingResponse] = useState(false);
  const [conversation, setConversation] = useState<ConversationMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [showChat, setShowChat] = useState(false);
  const { toast } = useToast();

  const confidence = result.confidence || (result.status === "original" ? result.histogramSimilarity : 100 - result.hashComparison);

  useEffect(() => {
    generateInitialExplanation();
  }, [result]);

  const generateInitialExplanation = async () => {
    setIsLoadingExplanation(true);
    try {
      const response = await fetch('/api/ai-explanation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          analysisResult: {
            ...result,
            confidence,
            imageNames
          }
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate explanation');
      }

      const data = await response.json();
      setExplanation(data.explanation);
    } catch (error) {
      console.error('Error generating explanation:', error);
      toast({
        title: "AI Explanation Error",
        description: "Failed to generate AI explanation. Please try again.",
        variant: "destructive",
      });
      setExplanation("Unable to generate AI explanation at this time. The analysis shows " + 
        (result.status === "original" ? "the image appears to be authentic" : "potential signs of forgery") +
        ` with ${confidence.toFixed(1)}% confidence.`);
    } finally {
      setIsLoadingExplanation(false);
    }
  };

  const askQuestion = async () => {
    if (!question.trim()) return;

    const userMessage: ConversationMessage = {
      role: 'user',
      content: question.trim(),
      timestamp: new Date()
    };

    setConversation(prev => [...prev, userMessage]);
    setQuestion("");
    setIsLoadingResponse(true);

    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: userMessage.content,
          analysisResult: {
            ...result,
            confidence,
            imageNames
          },
          conversationHistory: conversation
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      
      const assistantMessage: ConversationMessage = {
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      };

      setConversation(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      toast({
        title: "AI Chat Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
      
      const errorMessage: ConversationMessage = {
        role: 'assistant',
        content: "I apologize, but I'm unable to respond right now. Please try asking your question again.",
        timestamp: new Date()
      };
      setConversation(prev => [...prev, errorMessage]);
    } finally {
      setIsLoadingResponse(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  };

  const suggestedQuestions = [
    "What specific techniques were used to detect potential forgery?",
    "How reliable are these results?",
    "What should I look for when examining the images myself?",
    "Could these results be false positives?",
    "What are the most common types of image manipulation?",
    "How can I improve the accuracy of future analyses?",
    "What do the confidence levels mean?",
    "Are there any limitations I should be aware of?"
  ];

  const clearConversation = () => {
    setConversation([]);
    toast({
      title: "Conversation Cleared",
      description: "Chat history has been reset",
    });
  };

  return (
    <Card className="p-6 mb-8 fade-in" data-testid="ai-explanation">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Brain className="w-6 h-6 text-primary" />
          <h3 className="text-2xl font-bold text-foreground">AI Analysis Explanation</h3>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowChat(!showChat)}
            data-testid="button-toggle-chat"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            {showChat ? "Hide Chat" : "Ask Questions"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={generateInitialExplanation}
            disabled={isLoadingExplanation}
            data-testid="button-refresh-explanation"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoadingExplanation ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Main AI Explanation */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <Lightbulb className="w-5 h-5 text-yellow-500" />
          <h4 className="text-lg font-semibold text-foreground">Analysis Explanation</h4>
        </div>
        
        <div className="bg-muted rounded-lg p-4">
          {isLoadingExplanation ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin mr-2" />
              <span className="text-muted-foreground">Generating AI explanation...</span>
            </div>
          ) : (
            <div className="prose prose-sm max-w-none text-foreground">
              <p className="whitespace-pre-wrap" data-testid="ai-explanation-content">
                {explanation}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Chat Section */}
      {showChat && (
        <div className="border-t border-border pt-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-foreground flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Ask Questions
            </h4>
            {conversation.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearConversation}
                data-testid="button-clear-chat"
              >
                Clear Chat
              </Button>
            )}
          </div>

          {/* Suggested Questions */}
          {conversation.length === 0 && (
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-3">Suggested questions:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((suggestedQ, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => setQuestion(suggestedQ)}
                    className="text-xs h-8"
                    data-testid={`suggested-question-${index}`}
                  >
                    <HelpCircle className="w-3 h-3 mr-1" />
                    {suggestedQ}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Conversation History */}
          {conversation.length > 0 && (
            <ScrollArea className="h-64 mb-4 border border-border rounded-lg p-4">
              <div className="space-y-4">
                {conversation.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    data-testid={`message-${message.role}-${index}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge variant={message.role === 'user' ? 'secondary' : 'outline'}>
                          {message.role === 'user' ? 'You' : 'AI Expert'}
                        </Badge>
                        <span className="text-xs opacity-70">
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                ))}
                {isLoadingResponse && (
                  <div className="flex justify-start">
                    <div className="bg-muted text-foreground rounded-lg p-3">
                      <div className="flex items-center space-x-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm">AI is thinking...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          )}

          {/* Question Input */}
          <div className="flex space-x-2">
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask a question about the analysis results..."
              disabled={isLoadingResponse}
              data-testid="input-question"
            />
            <Button
              onClick={askQuestion}
              disabled={!question.trim() || isLoadingResponse}
              data-testid="button-send-question"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
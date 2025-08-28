import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trash2, Download, Clock, AlertCircle, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface HistoryEntry {
  id: string;
  timestamp: Date;
  imageAName?: string;
  imageBName?: string;
  result: {
    status: "original" | "forgery";
    histogramSimilarity: number;
    hashComparison: number;
    confidence: number;
  };
}

interface AnalysisHistoryProps {
  onRestoreEntry?: (entry: HistoryEntry) => void;
}

export default function AnalysisHistory({ onRestoreEntry }: AnalysisHistoryProps) {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Load history from localStorage on component mount
    const savedHistory = localStorage.getItem('forgery-analysis-history');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory).map((entry: any) => ({
          ...entry,
          timestamp: new Date(entry.timestamp)
        }));
        setHistory(parsed);
      } catch (error) {
        console.error('Failed to load analysis history:', error);
      }
    }
  }, []);

  const saveHistory = (newHistory: HistoryEntry[]) => {
    setHistory(newHistory);
    localStorage.setItem('forgery-analysis-history', JSON.stringify(newHistory));
  };

  const addEntry = (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
    const newEntry: HistoryEntry = {
      ...entry,
      id: crypto.randomUUID(),
      timestamp: new Date()
    };
    const newHistory = [newEntry, ...history].slice(0, 20); // Keep only last 20 entries
    saveHistory(newHistory);
    
    toast({
      title: "Analysis Saved",
      description: "Results added to analysis history",
    });
  };

  const removeEntry = (id: string) => {
    const newHistory = history.filter(entry => entry.id !== id);
    saveHistory(newHistory);
    
    toast({
      title: "Entry Removed",
      description: "Analysis removed from history",
    });
  };

  const clearHistory = () => {
    saveHistory([]);
    toast({
      title: "History Cleared",
      description: "All analysis history has been removed",
    });
  };

  const exportEntry = (entry: HistoryEntry) => {
    const exportData = {
      timestamp: entry.timestamp.toISOString(),
      images: {
        imageA: entry.imageAName || "Unknown",
        imageB: entry.imageBName || "Unknown"
      },
      analysis: entry.result,
      verdict: entry.result.status === "original" ? "AUTHENTIC" : "POTENTIAL FORGERY DETECTED"
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { 
      type: 'application/json' 
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analysis-${entry.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Analysis Exported",
      description: "Historical analysis saved to file",
    });
  };

  // Expose addEntry function to parent component
  useEffect(() => {
    (window as any).addAnalysisEntry = addEntry;
    return () => {
      delete (window as any).addAnalysisEntry;
    };
  }, [history]);

  if (history.length === 0) {
    return (
      <Card className="p-6 mb-8 fade-in" data-testid="analysis-history">
        <h3 className="text-2xl font-bold text-foreground mb-4">Analysis History</h3>
        <div className="text-center py-8">
          <Clock className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">No analysis history yet</p>
          <p className="text-sm text-muted-foreground mt-2">
            Previous analyses will appear here for easy reference
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 mb-8 fade-in" data-testid="analysis-history">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h3 className="text-2xl font-bold text-foreground mb-4 sm:mb-0">
          Analysis History ({history.length})
        </h3>
        <Button
          variant="outline"
          size="sm"
          onClick={clearHistory}
          data-testid="button-clear-history"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Clear All
        </Button>
      </div>

      <ScrollArea className="h-[400px] pr-4">
        <div className="space-y-4">
          {history.map((entry) => (
            <div
              key={entry.id}
              className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
              data-testid={`history-entry-${entry.id}`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                  {entry.result.status === "original" ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  )}
                  <Badge 
                    variant={entry.result.status === "original" ? "secondary" : "destructive"}
                    className={entry.result.status === "original" ? "bg-green-100 text-green-800 hover:bg-green-100" : ""}
                  >
                    {entry.result.status === "original" ? "Original" : "Forgery"}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {entry.timestamp.toLocaleDateString()} at {entry.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => exportEntry(entry)}
                    data-testid={`button-export-${entry.id}`}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeEntry(entry.id)}
                    data-testid={`button-remove-${entry.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Histogram</p>
                  <p className="font-medium">{entry.result.histogramSimilarity.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Hash Match</p>
                  <p className="font-medium">{entry.result.hashComparison.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Confidence</p>
                  <p className="font-medium">{entry.result.confidence.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Images</p>
                  <p className="font-medium truncate">
                    {entry.imageAName && entry.imageBName 
                      ? "A vs B" 
                      : entry.imageAName || entry.imageBName || "Unknown"
                    }
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
}
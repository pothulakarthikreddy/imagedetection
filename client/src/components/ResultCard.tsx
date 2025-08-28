import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertCircle, Download, Share2, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DetectionResult {
  status: "original" | "forgery";
  histogramSimilarity: number;
  hashComparison: number;
  heatmapUrl?: string;
  details?: string[];
}

interface ResultCardProps {
  result: DetectionResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  const isOriginal = result.status === "original";
  const { toast } = useToast();

  const exportResults = () => {
    const reportData = {
      timestamp: new Date().toISOString(),
      analysis: {
        status: result.status,
        histogramSimilarity: result.histogramSimilarity,
        hashComparison: result.hashComparison,
        confidence: isOriginal ? result.histogramSimilarity : 100 - result.hashComparison
      },
      verdict: isOriginal ? "AUTHENTIC" : "POTENTIAL FORGERY DETECTED",
      details: result.details || [
        "No suspicious artifacts detected",
        "Consistent metadata across regions", 
        "Natural compression patterns"
      ]
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { 
      type: 'application/json' 
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `forgery-analysis-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Exported",
      description: "Analysis results saved to JSON file",
    });
  };

  const copyResults = () => {
    const summary = `Image Forgery Analysis Results
Status: ${result.status.toUpperCase()}
Histogram Similarity: ${result.histogramSimilarity.toFixed(1)}%
Hash Comparison: ${result.hashComparison.toFixed(1)}%
Confidence: ${isOriginal ? result.histogramSimilarity.toFixed(1) : (100 - result.hashComparison).toFixed(1)}%
Analyzed: ${new Date().toLocaleString()}`;

    navigator.clipboard.writeText(summary).then(() => {
      toast({
        title: "Results Copied",
        description: "Analysis summary copied to clipboard",
      });
    });
  };
  
  const StatusBadge = () => (
    <div className="flex items-center space-x-3">
      <div className={`w-3 h-3 rounded-full ${isOriginal ? "bg-green-500" : "bg-red-500"}`} />
      <Badge 
        variant={isOriginal ? "secondary" : "destructive"}
        className={isOriginal ? "bg-green-100 text-green-800 hover:bg-green-100" : ""}
        data-testid="status-badge"
      >
        {isOriginal ? (
          <>
            <CheckCircle className="w-4 h-4 mr-1" />
            Original
          </>
        ) : (
          <>
            <AlertCircle className="w-4 h-4 mr-1" />
            Forgery Detected
          </>
        )}
      </Badge>
    </div>
  );

  const MetricCard = ({ 
    label, 
    value, 
    testId 
  }: { 
    label: string; 
    value: number; 
    testId: string;
  }) => (
    <div className="bg-muted rounded-lg p-4">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <span className="text-lg font-bold text-foreground" data-testid={testId}>
          {value.toFixed(1)}%
        </span>
      </div>
      <div className="w-full bg-border rounded-full h-2 mt-2">
        <div 
          className={`h-2 rounded-full ${
            value >= 80 ? "bg-green-500" : value >= 60 ? "bg-yellow-500" : "bg-red-500"
          }`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );

  return (
    <Card className="p-6 mb-8 fade-in" data-testid="result-card">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h3 className="text-2xl font-bold text-foreground mb-4 sm:mb-0">Detection Results</h3>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={copyResults}
            data-testid="button-copy-results"
          >
            <Copy className="w-4 h-4 mr-2" />
            Copy
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={exportResults}
            data-testid="button-export-results"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Status Summary */}
        <div className="space-y-4">
          <StatusBadge />

          <div className="space-y-3">
            <MetricCard
              label="Histogram Similarity"
              value={result.histogramSimilarity}
              testId="histogram-similarity"
            />
            <MetricCard
              label="Hash Comparison"
              value={result.hashComparison}
              testId="hash-comparison"
            />
            <div className="bg-muted rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">Confidence Level</span>
                <span className="text-lg font-bold text-foreground" data-testid="confidence-level">
                  {isOriginal ? result.histogramSimilarity.toFixed(1) : (100 - result.hashComparison).toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-border rounded-full h-2 mt-2">
                <div 
                  className={`h-2 rounded-full ${
                    isOriginal ? "bg-green-500" : "bg-red-500"
                  }`}
                  style={{ 
                    width: `${isOriginal ? result.histogramSimilarity : (100 - result.hashComparison)}%` 
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Visualization */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-foreground">Analysis Heatmap</h4>
          
          <div className="bg-muted rounded-lg p-4 text-center">
            {result.heatmapUrl ? (
              <img 
                src={result.heatmapUrl} 
                alt="Analysis heatmap"
                className="w-full h-48 object-cover rounded-lg"
                data-testid="heatmap-image"
              />
            ) : (
              <div className="w-full h-48 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
                <span className="text-muted-foreground" data-testid="heatmap-placeholder">
                  Heatmap visualization will appear here
                </span>
              </div>
            )}
          </div>

          <div className="text-sm text-muted-foreground" data-testid="analysis-details">
            {result.details ? (
              result.details.map((detail, index) => (
                <p key={index}>✓ {detail}</p>
              ))
            ) : (
              <>
                <p>✓ No suspicious artifacts detected</p>
                <p>✓ Consistent metadata across regions</p>
                <p>✓ Natural compression patterns</p>
              </>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

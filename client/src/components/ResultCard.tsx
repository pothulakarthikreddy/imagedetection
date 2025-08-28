import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertCircle } from "lucide-react";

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
      <h3 className="text-2xl font-bold text-foreground mb-6">Detection Results</h3>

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

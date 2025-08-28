import { Loader2, Zap, Eye, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";

interface LoadingOverlayProps {
  isVisible: boolean;
  stage?: "uploading" | "analyzing" | "processing" | "finalizing";
  progress?: number;
}

export default function LoadingOverlay({ isVisible, stage = "analyzing", progress }: LoadingOverlayProps) {
  const [currentProgress, setCurrentProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(0);

  const stages = [
    { name: "Uploading Images", icon: Loader2, description: "Preparing files for analysis" },
    { name: "Analyzing Structure", icon: Eye, description: "Examining image composition and metadata" },
    { name: "Deep Analysis", icon: Zap, description: "Running forgery detection algorithms" },
    { name: "Generating Report", icon: Shield, description: "Compiling results and confidence metrics" }
  ];

  useEffect(() => {
    if (!isVisible) {
      setCurrentProgress(0);
      setCurrentStage(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentProgress(prev => {
        if (prev >= 100) {
          setCurrentStage(stage => Math.min(stage + 1, stages.length - 1));
          return 0;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 800);

    return () => clearInterval(interval);
  }, [isVisible, stages.length]);

  if (!isVisible) return null;

  const currentStageData = stages[currentStage];
  const CurrentIcon = currentStageData.icon;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <CurrentIcon className="w-8 h-8 text-primary animate-spin" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">
            {currentStageData.name}
          </h3>
          <p className="text-muted-foreground text-sm">
            {currentStageData.description}
          </p>
        </div>

        <div className="space-y-4">
          <Progress 
            value={progress !== undefined ? progress : currentProgress} 
            className="w-full"
          />
          
          <div className="grid grid-cols-4 gap-2">
            {stages.map((stage, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-colors duration-300 ${
                  index <= currentStage ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 text-xs text-muted-foreground">
          <p>This may take a few moments depending on image size and complexity</p>
        </div>
      </Card>
    </div>
  );
}
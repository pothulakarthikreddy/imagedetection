import { useState } from "react";
import UploadArea from "@/components/UploadArea";
import ResultCard from "@/components/ResultCard";
import SamplesGrid from "@/components/SamplesGrid";
import ImageComparison from "@/components/ImageComparison";
import AnalysisHistory from "@/components/AnalysisHistory";
import AdvancedSettings from "@/components/AdvancedSettings";
import LoadingOverlay from "@/components/LoadingOverlay";
import AIExplanation from "@/components/AIExplanation";
import InteractiveVisualization from "@/components/InteractiveVisualization";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

interface DetectionResult {
  status: "original" | "forgery";
  histogramSimilarity: number;
  hashComparison: number;
  heatmapUrl?: string;
  details?: string[];
}

export default function Home() {
  const [imageA, setImageA] = useState<File | null>(null);
  const [imageB, setImageB] = useState<File | null>(null);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [analysisSettings, setAnalysisSettings] = useState<any>(null);
  const { toast } = useToast();

  const detectForgery = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      if (imageA) formData.append("image1", imageA);
      if (imageB) formData.append("image2", imageB);

      const response = await fetch("/detect-forgery", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Detection failed");
      }

      return response.json();
    },
    onSuccess: (data) => {
      setResult(data);
      
      // Add to history
      const addToHistory = (window as any).addAnalysisEntry;
      if (addToHistory) {
        addToHistory({
          imageAName: imageA?.name,
          imageBName: imageB?.name,
          result: {
            status: data.status,
            histogramSimilarity: data.histogramSimilarity,
            hashComparison: data.hashComparison,
            confidence: data.status === "original" ? data.histogramSimilarity : 100 - data.hashComparison
          }
        });
      }
      
      toast({
        title: "Detection Complete",
        description: "Analysis results are ready",
      });
    },
    onError: (error) => {
      toast({
        title: "Detection Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleDetectForgery = () => {
    if (!imageA && !imageB) {
      toast({
        title: "No Images Selected",
        description: "Please upload at least one image for analysis",
        variant: "destructive",
      });
      return;
    }
    detectForgery.mutate();
  };

  const handleSampleSelect = (imageUrl: string, slot: "A" | "B") => {
    // Convert URL to File object for demo purposes
    fetch(imageUrl)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], `sample-image-${slot.toLowerCase()}.jpg`, { type: blob.type });
        if (slot === "A") {
          setImageA(file);
        } else {
          setImageB(file);
        }
      });
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <LoadingOverlay isVisible={detectForgery.isPending} />
      
      {/* Header */}
      <header className="gradient-bg shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Image Forgery Detection</h1>
            <p className="text-blue-100 text-lg">Advanced AI-powered authenticity verification</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Upload Area */}
        <UploadArea
          imageA={imageA}
          imageB={imageB}
          onImageAChange={setImageA}
          onImageBChange={setImageB}
          onDetectForgery={handleDetectForgery}
          isLoading={detectForgery.isPending}
          disabled={!imageA && !imageB}
        />

        {/* Image Comparison */}
        {(imageA || imageB) && <ImageComparison imageA={imageA} imageB={imageB} />}

        {/* Results */}
        {result && <ResultCard result={result} />}

        {/* Interactive Visualization */}
        {result && (
          <InteractiveVisualization 
            result={result} 
            imageNames={[imageA?.name, imageB?.name].filter(Boolean) as string[]}
          />
        )}

        {/* AI Explanation */}
        {result && (
          <AIExplanation 
            result={result} 
            imageNames={[imageA?.name, imageB?.name].filter(Boolean) as string[]}
          />
        )}

        {/* Advanced Settings */}
        <AdvancedSettings onSettingsChange={setAnalysisSettings} />

        {/* Analysis History */}
        <AnalysisHistory />

        {/* Samples Grid */}
        <SamplesGrid onSampleSelect={handleSampleSelect} />
      </main>

      {/* Footer */}
      <footer className="bg-muted mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">© 2024 Image Forgery Detection System. Advanced AI-powered verification technology.</p>
        </div>
      </footer>
    </div>
  );
}

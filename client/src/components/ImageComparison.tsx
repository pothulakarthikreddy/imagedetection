import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, RotateCw, ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";

interface ImageComparisonProps {
  imageA: File | null;
  imageB: File | null;
}

export default function ImageComparison({ imageA, imageB }: ImageComparisonProps) {
  const [showOverlay, setShowOverlay] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [currentView, setCurrentView] = useState<"split" | "overlay" | "side-by-side">("side-by-side");

  if (!imageA && !imageB) {
    return null;
  }

  const adjustZoom = (direction: "in" | "out") => {
    setZoom(prev => {
      if (direction === "in") {
        return Math.min(prev + 25, 200);
      } else {
        return Math.max(prev - 25, 50);
      }
    });
  };

  const resetZoom = () => setZoom(100);

  return (
    <Card className="p-6 mb-8 fade-in" data-testid="image-comparison">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h3 className="text-2xl font-bold text-foreground mb-4 sm:mb-0">Image Comparison</h3>
        
        <div className="flex gap-2 flex-wrap">
          <div className="flex gap-1">
            <Button
              variant={currentView === "side-by-side" ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentView("side-by-side")}
              data-testid="button-side-by-side"
            >
              Side by Side
            </Button>
            {imageA && imageB && (
              <Button
                variant={currentView === "overlay" ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentView("overlay")}
                data-testid="button-overlay"
              >
                Overlay
              </Button>
            )}
          </div>
          
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => adjustZoom("out")}
              disabled={zoom <= 50}
              data-testid="button-zoom-out"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button
              variant="outline" 
              size="sm"
              onClick={resetZoom}
              data-testid="button-reset-zoom"
            >
              {zoom}%
            </Button>
            <Button
              variant="outline"
              size="sm" 
              onClick={() => adjustZoom("in")}
              disabled={zoom >= 200}
              data-testid="button-zoom-in"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {currentView === "side-by-side" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image A */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" data-testid="label-image-a">Image A</Badge>
              {imageA && (
                <span className="text-sm text-muted-foreground">
                  {imageA.name}
                </span>
              )}
            </div>
            <div className="bg-muted rounded-lg p-4 min-h-[300px] flex items-center justify-center overflow-hidden">
              {imageA ? (
                <img
                  src={URL.createObjectURL(imageA)}
                  alt="Image A for comparison"
                  className="max-w-full max-h-full object-contain transition-transform"
                  style={{ transform: `scale(${zoom / 100})` }}
                  data-testid="comparison-image-a"
                />
              ) : (
                <div className="text-muted-foreground text-center">
                  <Eye className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No image A uploaded</p>
                </div>
              )}
            </div>
          </div>

          {/* Image B */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" data-testid="label-image-b">Image B</Badge>
              {imageB && (
                <span className="text-sm text-muted-foreground">
                  {imageB.name}
                </span>
              )}
            </div>
            <div className="bg-muted rounded-lg p-4 min-h-[300px] flex items-center justify-center overflow-hidden">
              {imageB ? (
                <img
                  src={URL.createObjectURL(imageB)}
                  alt="Image B for comparison"
                  className="max-w-full max-h-full object-contain transition-transform"
                  style={{ transform: `scale(${zoom / 100})` }}
                  data-testid="comparison-image-b"
                />
              ) : (
                <div className="text-muted-foreground text-center">
                  <EyeOff className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No image B uploaded</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {currentView === "overlay" && imageA && imageB && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant="secondary">Overlay Comparison</Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowOverlay(!showOverlay)}
              data-testid="button-toggle-overlay"
            >
              <Eye className="w-4 h-4 mr-2" />
              {showOverlay ? "Hide" : "Show"} Overlay
            </Button>
          </div>
          
          <div className="bg-muted rounded-lg p-4 min-h-[400px] flex items-center justify-center overflow-hidden relative">
            <div className="relative">
              <img
                src={URL.createObjectURL(imageA)}
                alt="Base image for overlay comparison"
                className="max-w-full max-h-full object-contain transition-transform"
                style={{ transform: `scale(${zoom / 100})` }}
                data-testid="overlay-base-image"
              />
              {showOverlay && (
                <img
                  src={URL.createObjectURL(imageB)}
                  alt="Overlay image for comparison"
                  className="absolute top-0 left-0 max-w-full max-h-full object-contain transition-all opacity-50 mix-blend-difference"
                  style={{ transform: `scale(${zoom / 100})` }}
                  data-testid="overlay-comparison-image"
                />
              )}
            </div>
          </div>
          
          <div className="text-center text-sm text-muted-foreground">
            <p>Toggle overlay to see differences between images. Differences will appear highlighted.</p>
          </div>
        </div>
      )}

      {imageA && imageB && (
        <div className="mt-6 pt-6 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Image A Size</p>
              <p className="text-lg font-bold text-foreground" data-testid="size-image-a">
                {(imageA.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Image B Size</p>
              <p className="text-lg font-bold text-foreground" data-testid="size-image-b">
                {(imageB.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Size Difference</p>
              <p className="text-lg font-bold text-foreground" data-testid="size-difference">
                {Math.abs(imageA.size - imageB.size) > 0 
                  ? `${Math.abs((imageA.size - imageB.size) / 1024 / 1024).toFixed(2)} MB`
                  : "Same"
                }
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Format Match</p>
              <p className="text-lg font-bold text-foreground" data-testid="format-match">
                {imageA.type === imageB.type ? "✓ Same" : "✗ Different"}
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
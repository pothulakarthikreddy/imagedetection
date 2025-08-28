import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Settings, Zap, Shield, Eye, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface AdvancedSettingsProps {
  onSettingsChange?: (settings: AnalysisSettings) => void;
}

interface AnalysisSettings {
  sensitivity: number;
  algorithm: "standard" | "enhanced" | "deep";
  includeMetadata: boolean;
  histogramWeight: number;
  hashWeight: number;
  enableHeatmap: boolean;
  compressionTolerance: number;
  noiseReduction: boolean;
}

const defaultSettings: AnalysisSettings = {
  sensitivity: 75,
  algorithm: "standard",
  includeMetadata: true,
  histogramWeight: 60,
  hashWeight: 40,
  enableHeatmap: true,
  compressionTolerance: 15,
  noiseReduction: false
};

export default function AdvancedSettings({ onSettingsChange }: AdvancedSettingsProps) {
  const [settings, setSettings] = useState<AnalysisSettings>(defaultSettings);
  const [isExpanded, setIsExpanded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('forgery-analysis-settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings({ ...defaultSettings, ...parsed });
      } catch (error) {
        console.error('Failed to load settings:', error);
      }
    }
  }, []);

  useEffect(() => {
    // Save settings to localStorage and notify parent
    localStorage.setItem('forgery-analysis-settings', JSON.stringify(settings));
    onSettingsChange?.(settings);
  }, [settings, onSettingsChange]);

  const updateSetting = <K extends keyof AnalysisSettings>(
    key: K, 
    value: AnalysisSettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    toast({
      title: "Settings Reset",
      description: "All analysis settings restored to defaults",
    });
  };

  const getAlgorithmDescription = (algorithm: string) => {
    switch (algorithm) {
      case "standard": return "Balanced speed and accuracy";
      case "enhanced": return "Improved detection with slower processing";
      case "deep": return "Maximum accuracy with longest processing time";
      default: return "";
    }
  };

  const getSensitivityDescription = (sensitivity: number) => {
    if (sensitivity < 30) return "Low - May miss subtle forgeries";
    if (sensitivity < 70) return "Medium - Balanced detection";
    return "High - Strict analysis, may flag authentic variations";
  };

  return (
    <Card className="p-6 mb-8 fade-in" data-testid="advanced-settings">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Settings className="w-6 h-6 text-primary" />
          <h3 className="text-2xl font-bold text-foreground">Advanced Settings</h3>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={resetSettings}
            data-testid="button-reset-settings"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            data-testid="button-toggle-settings"
          >
            {isExpanded ? "Collapse" : "Expand"}
          </Button>
        </div>
      </div>

      {/* Quick Settings Preview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <Badge variant="outline" className="mb-2">Algorithm</Badge>
          <p className="text-sm font-medium capitalize">{settings.algorithm}</p>
        </div>
        <div className="text-center">
          <Badge variant="outline" className="mb-2">Sensitivity</Badge>
          <p className="text-sm font-medium">{settings.sensitivity}%</p>
        </div>
        <div className="text-center">
          <Badge variant="outline" className="mb-2">Weights</Badge>
          <p className="text-sm font-medium">{settings.histogramWeight}:{settings.hashWeight}</p>
        </div>
        <div className="text-center">
          <Badge variant="outline" className="mb-2">Features</Badge>
          <p className="text-sm font-medium">
            {[settings.includeMetadata, settings.enableHeatmap, settings.noiseReduction]
              .filter(Boolean).length}/3
          </p>
        </div>
      </div>

      {isExpanded && (
        <div className="space-y-8 border-t border-border pt-6">
          {/* Core Analysis Settings */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-foreground flex items-center">
              <Zap className="w-5 h-5 mr-2 text-primary" />
              Core Analysis
            </h4>

            {/* Algorithm Selection */}
            <div className="space-y-3">
              <Label htmlFor="algorithm">Detection Algorithm</Label>
              <Select 
                value={settings.algorithm} 
                onValueChange={(value) => updateSetting('algorithm', value as any)}
              >
                <SelectTrigger data-testid="select-algorithm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="enhanced">Enhanced</SelectItem>
                  <SelectItem value="deep">Deep Analysis</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                {getAlgorithmDescription(settings.algorithm)}
              </p>
            </div>

            {/* Sensitivity */}
            <div className="space-y-3">
              <Label htmlFor="sensitivity">Detection Sensitivity: {settings.sensitivity}%</Label>
              <Slider
                value={[settings.sensitivity]}
                onValueChange={([value]) => updateSetting('sensitivity', value)}
                max={100}
                min={10}
                step={5}
                className="w-full"
                data-testid="slider-sensitivity"
              />
              <p className="text-sm text-muted-foreground">
                {getSensitivityDescription(settings.sensitivity)}
              </p>
            </div>

            {/* Weight Distribution */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="histogram-weight">Histogram Weight: {settings.histogramWeight}%</Label>
                <Slider
                  value={[settings.histogramWeight]}
                  onValueChange={([value]) => {
                    updateSetting('histogramWeight', value);
                    updateSetting('hashWeight', 100 - value);
                  }}
                  max={90}
                  min={10}
                  step={5}
                  data-testid="slider-histogram-weight"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="hash-weight">Hash Weight: {settings.hashWeight}%</Label>
                <Slider
                  value={[settings.hashWeight]}
                  onValueChange={([value]) => {
                    updateSetting('hashWeight', value);
                    updateSetting('histogramWeight', 100 - value);
                  }}
                  max={90}
                  min={10}
                  step={5}
                  data-testid="slider-hash-weight"
                />
              </div>
            </div>
          </div>

          {/* Advanced Features */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-foreground flex items-center">
              <Shield className="w-5 h-5 mr-2 text-primary" />
              Advanced Features
            </h4>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="metadata">Include Metadata Analysis</Label>
                  <Switch
                    id="metadata"
                    checked={settings.includeMetadata}
                    onCheckedChange={(checked) => updateSetting('includeMetadata', checked)}
                    data-testid="switch-metadata"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Analyze EXIF data and file metadata for inconsistencies
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="heatmap">Generate Heatmap</Label>
                  <Switch
                    id="heatmap"
                    checked={settings.enableHeatmap}
                    onCheckedChange={(checked) => updateSetting('enableHeatmap', checked)}
                    data-testid="switch-heatmap"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Create visual heatmap showing suspicious regions
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="noise-reduction">Noise Reduction</Label>
                  <Switch
                    id="noise-reduction"
                    checked={settings.noiseReduction}
                    onCheckedChange={(checked) => updateSetting('noiseReduction', checked)}
                    data-testid="switch-noise-reduction"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Apply preprocessing to reduce false positives from compression
                </p>
              </div>

              <div className="space-y-3">
                <Label htmlFor="compression-tolerance">
                  Compression Tolerance: {settings.compressionTolerance}%
                </Label>
                <Slider
                  value={[settings.compressionTolerance]}
                  onValueChange={([value]) => updateSetting('compressionTolerance', value)}
                  max={50}
                  min={0}
                  step={5}
                  data-testid="slider-compression-tolerance"
                />
                <p className="text-sm text-muted-foreground">
                  Tolerance for natural compression artifacts
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, X, Loader2, RotateCcw, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface UploadAreaProps {
  imageA: File | null;
  imageB: File | null;
  onImageAChange: (file: File | null) => void;
  onImageBChange: (file: File | null) => void;
  onDetectForgery: () => void;
  isLoading: boolean;
  disabled: boolean;
}

export default function UploadArea({
  imageA,
  imageB,
  onImageAChange,
  onImageBChange,
  onDetectForgery,
  isLoading,
  disabled,
}: UploadAreaProps) {
  const fileInputARef = useRef<HTMLInputElement>(null);
  const fileInputBRef = useRef<HTMLInputElement>(null);
  const [dragOverSlot, setDragOverSlot] = useState<"A" | "B" | null>(null);
  const { toast } = useToast();

  const validateFile = (file: File): string | null => {
    if (!file.type.startsWith("image/")) {
      return "Only image files are allowed";
    }
    if (file.size > 10 * 1024 * 1024) {
      return "File size must be less than 10MB";
    }
    return null;
  };

  const handleDrop = (e: React.DragEvent, slot: "A" | "B") => {
    e.preventDefault();
    setDragOverSlot(null);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      const error = validateFile(file);
      
      if (error) {
        toast({
          title: "Invalid File",
          description: error,
          variant: "destructive",
        });
        return;
      }
      
      if (slot === "A") {
        onImageAChange(file);
      } else {
        onImageBChange(file);
      }
      
      toast({
        title: "Image Uploaded",
        description: `${file.name} added to Image ${slot}`,
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, slot: "A" | "B") => {
    const file = e.target.files?.[0];
    if (file) {
      const error = validateFile(file);
      
      if (error) {
        toast({
          title: "Invalid File",
          description: error,
          variant: "destructive",
        });
        return;
      }
      
      if (slot === "A") {
        onImageAChange(file);
      } else {
        onImageBChange(file);
      }
      
      toast({
        title: "Image Uploaded",
        description: `${file.name} added to Image ${slot}`,
      });
    }
  };

  const removeImage = (slot: "A" | "B") => {
    if (slot === "A") {
      onImageAChange(null);
      if (fileInputARef.current) fileInputARef.current.value = "";
    } else {
      onImageBChange(null);
      if (fileInputBRef.current) fileInputBRef.current.value = "";
    }
    toast({
      title: "Image Removed",
      description: `Image ${slot} has been cleared`,
    });
  };

  const clearAllImages = () => {
    onImageAChange(null);
    onImageBChange(null);
    if (fileInputARef.current) fileInputARef.current.value = "";
    if (fileInputBRef.current) fileInputBRef.current.value = "";
    toast({
      title: "All Images Cleared",
      description: "Both images have been removed",
    });
  };

  const ImageUploadZone = ({ 
    slot, 
    image, 
    inputRef 
  }: { 
    slot: "A" | "B"; 
    image: File | null; 
    inputRef: React.RefObject<HTMLInputElement>;
  }) => (
    <div className="upload-zone">
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 cursor-pointer ${
          dragOverSlot === slot 
            ? "border-primary bg-primary/10 scale-105" 
            : "border-border bg-muted/50 hover:bg-muted/70"
        }`}
        onDrop={(e) => handleDrop(e, slot)}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOverSlot(slot);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragOverSlot(null);
        }}
        onClick={() => inputRef.current?.click()}
        data-testid={`upload-zone-${slot.toLowerCase()}`}
      >
        <div className="space-y-4">
          <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center transition-all ${
            dragOverSlot === slot ? "bg-primary/20" : "bg-primary/10"
          }`}>
            <Upload className={`w-8 h-8 transition-all ${
              dragOverSlot === slot ? "text-primary scale-110" : "text-primary"
            }`} />
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">Image {slot}</p>
            <p className="text-muted-foreground">
              {dragOverSlot === slot ? "Drop image here!" : "Drag & drop or click to upload"}
            </p>
            <p className="text-sm text-muted-foreground">PNG, JPG up to 10MB</p>
          </div>
        </div>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={(e) => handleFileSelect(e, slot)}
          data-testid={`file-input-${slot.toLowerCase()}`}
        />
      </div>

      {image && (
        <div className="mt-4 fade-in">
          <div className="relative bg-card border border-border rounded-lg p-4">
            <img
              src={URL.createObjectURL(image)}
              alt={`Uploaded image ${slot} preview`}
              className="w-full h-48 object-cover rounded-md"
              data-testid={`image-preview-${slot.toLowerCase()}`}
            />
            <div className="absolute top-2 right-2">
              <Button
                size="sm"
                variant="destructive"
                className="p-1 h-8 w-8"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(slot);
                }}
                aria-label={`Remove image ${slot}`}
                data-testid={`button-remove-${slot.toLowerCase()}`}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="mt-2 space-y-1">
              <p className="text-sm font-medium text-foreground truncate" data-testid={`filename-${slot.toLowerCase()}`}>
                {image.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {(image.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <Card className="p-6 mb-8 fade-in">
      <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
        Upload Images for Analysis
      </h2>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <ImageUploadZone slot="A" image={imageA} inputRef={fileInputARef} />
        <ImageUploadZone slot="B" image={imageB} inputRef={fileInputBRef} />
      </div>

      <div className="text-center space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={onDetectForgery}
            disabled={disabled || isLoading}
            className="px-8 py-4 text-lg min-w-[200px]"
            data-testid="button-detect-forgery"
          >
            {isLoading && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
            {isLoading ? "Analyzing..." : "Detect Forgery"}
          </Button>
          
          {(imageA || imageB) && !isLoading && (
            <Button
              variant="outline"
              size="lg"
              onClick={clearAllImages}
              className="px-6 py-4 text-lg"
              data-testid="button-clear-all"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Clear All
            </Button>
          )}
        </div>
        
        {disabled && !isLoading && (
          <div className="flex items-center justify-center text-muted-foreground">
            <AlertCircle className="w-4 h-4 mr-2" />
            <span className="text-sm">Upload at least one image to begin analysis</span>
          </div>
        )}
      </div>
    </Card>
  );
}

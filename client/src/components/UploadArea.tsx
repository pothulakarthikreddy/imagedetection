import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, X, Loader2 } from "lucide-react";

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

  const handleDrop = (e: React.DragEvent, slot: "A" | "B") => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0 && files[0].type.startsWith("image/")) {
      if (slot === "A") {
        onImageAChange(files[0]);
      } else {
        onImageBChange(files[0]);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, slot: "A" | "B") => {
    const file = e.target.files?.[0];
    if (file) {
      if (slot === "A") {
        onImageAChange(file);
      } else {
        onImageBChange(file);
      }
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
        className="border-2 border-dashed border-border rounded-lg p-8 text-center bg-muted/50 hover:bg-muted/70 transition-colors cursor-pointer"
        onDrop={(e) => handleDrop(e, slot)}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        data-testid={`upload-zone-${slot.toLowerCase()}`}
      >
        <div className="space-y-4">
          <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
            <Upload className="w-8 h-8 text-primary" />
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">Image {slot}</p>
            <p className="text-muted-foreground">Drag & drop or click to upload</p>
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
            <p className="text-sm text-muted-foreground mt-2" data-testid={`filename-${slot.toLowerCase()}`}>
              {image.name}
            </p>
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

      <div className="text-center">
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
      </div>
    </Card>
  );
}

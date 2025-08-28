import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface SampleImage {
  id: string;
  url: string;
  title: string;
  status: "authentic" | "forgery" | "suspicious";
}

interface SamplesGridProps {
  onSampleSelect: (imageUrl: string, slot: "A" | "B") => void;
}

const sampleImages: SampleImage[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    title: "Original Photo",
    status: "authentic",
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    title: "Edited Forest",
    status: "forgery",
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    title: "Portrait",
    status: "authentic",
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    title: "City View",
    status: "suspicious",
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    title: "Mountain Lake",
    status: "authentic",
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    title: "Composite",
    status: "forgery",
  },
];

export default function SamplesGrid({ onSampleSelect }: SamplesGridProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "authentic":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            Authentic
          </Badge>
        );
      case "forgery":
        return (
          <Badge variant="destructive">
            Forgery
          </Badge>
        );
      case "suspicious":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            Suspicious
          </Badge>
        );
      default:
        return null;
    }
  };

  const handleImageClick = (imageUrl: string) => {
    // For demo purposes, prompt user to select which slot
    const slot = window.confirm("Select Image A? (Cancel for Image B)") ? "A" : "B";
    onSampleSelect(imageUrl, slot);
  };

  return (
    <Card className="p-6 fade-in">
      <h3 className="text-2xl font-bold text-foreground mb-6">Sample Test Images</h3>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {sampleImages.map((image) => (
          <div
            key={image.id}
            className="sample-card bg-muted rounded-lg overflow-hidden cursor-pointer transition-transform duration-200 hover:shadow-lg hover:scale-105"
            onClick={() => handleImageClick(image.url)}
            data-testid={`sample-image-${image.id}`}
          >
            <img
              src={image.url}
              alt={`Sample ${image.title.toLowerCase()} photo`}
              className="w-full h-32 object-cover"
            />
            <div className="p-3">
              <p className="text-sm font-medium text-foreground" data-testid={`sample-title-${image.id}`}>
                {image.title}
              </p>
              <div className="mt-1" data-testid={`sample-status-${image.id}`}>
                {getStatusBadge(image.status)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-muted-foreground text-sm">
          Click any sample image to use it as a test case
        </p>
      </div>
    </Card>
  );
}

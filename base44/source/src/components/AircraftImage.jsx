import { useState } from "react";
import { Image } from "@/components/ui/image";
import { Plane } from "lucide-react";

export default function AircraftImage({ src, alt, className = "", fittingType = "fit" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <Plane className="h-9 w-9 text-white/20" strokeWidth={1.25} aria-hidden="true" />
        <span className="sr-only">Visuel indisponible</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fittingType={fittingType}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}
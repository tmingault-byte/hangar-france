import { useEffect, useState } from "react";
import { Image } from "@/components/ui/image";
import { base44 } from "@/api/base44Client";

export default function PrivatePhoto({ fileUri, alt, className = "" }) {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    let active = true;
    if (!fileUri) {
      setUrl(null);
      return () => {};
    }
    base44.integrations.Core.CreateFileSignedUrl({ file_uri: fileUri })
      .then((result) => {
        if (active) setUrl(result?.signed_url ?? null);
      })
      .catch(() => {
        if (active) setUrl(null);
      });
    return () => {
      active = false;
    };
  }, [fileUri]);

  if (!url) return <div className={className} aria-hidden="true" />;

  return <Image src={url} alt={alt} fittingType="fill" className={className} />;
}
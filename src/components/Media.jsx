import React, { useEffect, useState } from "react";
import { asset } from "../nav.js";

/** Shows an image from /public; renders `fallback` if it is missing or fails to load. */
export default function Media({ src, alt = "", className = "", fallback = null, ...rest }) {
  const [ok, setOk] = useState(Boolean(src));
  useEffect(() => setOk(Boolean(src)), [src]);
  if (!ok) return fallback;
  return <img src={asset(src)} alt={alt} className={className} loading="lazy" onError={() => setOk(false)} {...rest} />;
}

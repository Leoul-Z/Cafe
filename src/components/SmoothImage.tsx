import { ImgHTMLAttributes, useEffect, useRef, useState } from "react";

interface SmoothImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
}

export function SmoothImage({
  className = "",
  wrapperClassName,
  onLoad,
  onError,
  ...props
}: SmoothImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  const imgEl = (
    <img
      ref={imgRef}
      {...props}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setLoaded(true);
        onError?.(e);
      }}
      className={`transition-[filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        loaded ? "blur-0" : "blur-[1px]"
      } ${className}`}
    />
  );

  if (wrapperClassName !== undefined) {
    return <div className={wrapperClassName}>{imgEl}</div>;
  }

  return imgEl;
}

interface XleoLogoProps {
  variant?: "light" | "dark";
  layout?: "horizontal" | "stacked";
  size?: "sm" | "lg";
  showWordmark?: boolean;
  className?: string;
}

export function XleoLogo({
  variant = "light",
  layout = "horizontal",
  size = "sm",
  showWordmark = true,
  className = "",
}: XleoLogoProps) {
  const inkColor = variant === "light" ? "#161615" : "#ffffff";
  const steamColor = variant === "light" ? "#2342ff" : "#c9d3f7";

  const iconSize =
    layout === "stacked" ? (size === "lg" ? 96 : 44) : 32;

  const icon = (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Wavy cobalt steam */}
      <path
        className="animate-steam"
        d="M12.5 9.5C11.5 7.5 13.5 5.5 12.5 3.5"
        stroke={steamColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        className="animate-steam-delayed"
        d="M18.5 9.5C17.5 7.5 19.5 5.5 18.5 3.5"
        stroke={steamColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Solid mug body */}
      <path
        d="M6 12H24V20C24 23.866 20.866 27 17 27H13C9.13401 27 6 23.866 6 20V12Z"
        fill={inkColor}
      />

      {/* Mug handle */}
      <path
        d="M24 14.5H27.25C29.0449 14.5 30.5 15.9551 30.5 17.75C30.5 19.5449 29.0449 21 27.25 21H24"
        stroke={inkColor}
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Rounded saucer */}
      <rect x="4" y="30" width="22" height="2.6" rx="1.3" fill={inkColor} />
    </svg>
  );

  if (layout === "stacked") {
    const isLg = size === "lg";
    return (
      <span
        className={`inline-flex flex-col items-center ${
          isLg ? "gap-3" : "gap-1.5"
        } ${className}`}
      >
        {icon}
        {showWordmark && (
          <span className="flex flex-col items-center leading-none">
            <span
              className={`font-['Archivo'] font-[900] tracking-[-0.04em] ${
                isLg
                  ? "text-[56px] leading-[52px]"
                  : "text-[28px] leading-[28px]"
              } ${variant === "light" ? "text-ink" : "text-[#ffffff]"}`}
            >
              XLEO
            </span>
            <span
              className={`font-mono font-[600] ${
                isLg
                  ? "text-[14px] tracking-[0.42em] mt-2.5"
                  : "text-[9px] tracking-[0.35em] mt-1"
              } ${variant === "light" ? "text-ink" : "text-[#ffffff]"}`}
            >
              CAFE
            </span>
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {icon}
      {showWordmark && (
        <span
          className={`font-['Archivo'] text-[28px] font-[900] leading-[28px] tracking-[-0.04em] ${
            variant === "light" ? "text-ink" : "text-[#ffffff]"
          }`}
        >
          XLEO
        </span>
      )}
    </span>
  );
}

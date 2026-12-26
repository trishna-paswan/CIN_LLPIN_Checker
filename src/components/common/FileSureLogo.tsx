interface FileSureLogoProps {
  size?: number;
  className?: string;
}

export function FileSureLogo({ size = 30, className = "" }: FileSureLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="FileSure"
      className={`shrink-0 ${className}`}
    >
      <rect width="32" height="32" rx="8" fill="#0B1F3A" />
      <path
        d="M9.5 10.5C9.5 9.94772 9.94772 9.5 10.5 9.5H21.5C22.0523 9.5 22.5 9.94772 22.5 10.5V12.5H12.5V15H19.5V18H12.5V22.5H9.5V10.5Z"
        fill="#FFFFFF"
      />
      <circle cx="21" cy="20.5" r="3" fill="#2563EB" />
    </svg>
  );
}

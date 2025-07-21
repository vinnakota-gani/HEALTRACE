import type { SVGProps } from "react";

export function BloodPressureIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 8V4H8" />
      <path d="M12 6h2.7a2 2 0 0 1 2 2v1" />
      <path d="M12 16v4h4" />
      <path d="M12 18h-2.7a2 2 0 0 1-2-2v-1" />
      <path d="M12 8a2.8 2.8 0 0 0-2.82 2.82A2.8 2.8 0 0 0 12 13.6a2.8 2.8 0 0 0 2.82-2.82A2.8 2.8 0 0 0 12 8z" />
    </svg>
  );
}

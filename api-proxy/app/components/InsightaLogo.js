import { useId } from "react";

export default function InsightaLogo({ size = 24, className = "" }) {
  const uid = useId();
  const bgId = `${uid}-bg`;
  const borderId = `${uid}-border`;
  const stemId = `${uid}-stem`;
  const dotId = `${uid}-dot`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={bgId}
          x1="2"
          y1="2"
          x2="22"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient
          id={borderId}
          x1="2"
          y1="2"
          x2="22"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient
          id={dotId}
          x1="10"
          y1="5"
          x2="14"
          y2="9.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
        <linearGradient
          id={stemId}
          x1="10"
          y1="10"
          x2="14.5"
          y2="19"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#a5b4fc" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>

      {/* Squircle emblem */}
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        rx="6"
        fill={`url(#${bgId})`}
        stroke={`url(#${borderId})`}
        strokeWidth="1.25"
      />
      {/* Insighta 'i' tittle */}
      <circle cx="12" cy="7.2" r="2.1" fill={`url(#${dotId})`} />
      {/* Sculpted 'i' monogram stem */}
      <path
        d="M9.85 12C9.85 11.42 10.24 10.91 10.8 10.77L13.05 10.2C13.68 10.04 14.28 10.52 14.28 11.17V17.4C14.28 18.06 13.74 18.6 13.08 18.6H11.05C10.39 18.6 9.85 18.06 9.85 17.4V12Z"
        fill={`url(#${stemId})`}
      />
    </svg>
  );
}

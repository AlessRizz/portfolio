import { useId } from "react";

export function HtmlIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-9 h-9" aria-hidden="true">
      <path fill="#E44D26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z" />
      <path fill="#F16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z" />
      <path
        fill="#EBEBEB"
        d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z"
      />
      <path
        fill="#FFFFFF"
        d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z"
      />
    </svg>
  );
}

export function CssIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-9 h-9" aria-hidden="true">
      <path fill="#1572B6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543z" />
      <path fill="#33A9DC" d="M64.001 117.062l36.559-10.136 8.601-96.354h-45.16z" />
      <path
        fill="#FFFFFF"
        d="M64 51.429h18.302l1.264-14.163H64V23.435h34.682l-.332 3.711-3.4 38.114H64z"
      />
      <path
        fill="#EBEBEB"
        d="M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018z"
      />
      <path
        fill="#FFFFFF"
        d="M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881z"
      />
      <path
        fill="#EBEBEB"
        d="M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711zm-.048 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711z"
      />
    </svg>
  );
}

export function JavaScriptIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-9 h-9" aria-hidden="true">
      <rect width="128" height="128" rx="16" fill="#F7DF1E" />
      <path
        fill="#000000"
        d="M84.33 98.71c2.42 3.96 5.58 6.86 11.15 6.86 4.68 0 7.67-2.34 7.67-5.58 0-3.88-3.08-5.26-8.24-7.5l-2.83-1.21c-8.16-3.48-13.58-7.84-13.58-17.05 0-8.48 6.47-14.95 16.57-14.95 7.19 0 12.36 2.5 16.08 9.05l-8.8 5.66c-1.94-3.48-4.03-4.85-7.28-4.85-3.31 0-5.41 2.1-5.41 4.85 0 3.39 2.1 4.77 6.95 6.86l2.83 1.21c9.61 4.12 15.03 8.32 15.03 17.77 0 10.18-8 15.76-18.74 15.76-10.5 0-17.29-5-20.6-11.55zm-39.98.97c1.77 3.15 3.39 5.82 7.27 5.82 3.72 0 6.06-1.45 6.06-7.11V59.95h11.31v38.58c0 11.71-6.86 17.05-16.88 17.05-9.05 0-14.3-4.68-16.96-10.34z"
      />
    </svg>
  );
}

export function ReactIcon() {
  return (
    <svg
      viewBox="-11.5 -10.23174 23 20.46348"
      className="w-9 h-9 text-[#087EA4] dark:text-[#61DAFB]"
      aria-hidden="true"
    >
      <circle cx="0" cy="0" r="2.05" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

export function NextJsIcon() {
  const id = useId();
  const maskId = `${id}-mask`;
  const paint0Id = `${id}-paint0`;
  const paint1Id = `${id}-paint1`;

  return (
    <svg viewBox="0 0 180 180" className="w-9 h-9 text-zinc-950 dark:text-white" aria-hidden="true">
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="180"
        height="180"
      >
        <circle cx="90" cy="90" r="90" fill="#FFFFFF" />
      </mask>
      <g mask={`url(#${maskId})`}>
        <circle cx="90" cy="90" r="90" fill="currentColor" />
        <path
          fill={`url(#${paint0Id})`}
          d="M149.508 157.52L69.142 54H54v71.97h12.114V69.384l73.885 95.461a90.304 90.304 0 0 0 9.509-7.325z"
        />
        <rect x="115" y="54" width="12" height="72" fill={`url(#${paint1Id})`} />
      </g>
      <defs>
        <linearGradient
          id={paint0Id}
          x1="109"
          y1="116.5"
          x2="144.5"
          y2="160.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop className="[stop-color:#FFFFFF] dark:[stop-color:#09090B]" />
          <stop offset="1" className="[stop-color:#FFFFFF] dark:[stop-color:#09090B]" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={paint1Id}
          x1="121"
          y1="54"
          x2="120.799"
          y2="106.875"
          gradientUnits="userSpaceOnUse"
        >
          <stop className="[stop-color:#FFFFFF] dark:[stop-color:#09090B]" />
          <stop offset="1" className="[stop-color:#FFFFFF] dark:[stop-color:#09090B]" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AngularIcon() {
  const id = useId();
  const grad0Id = `${id}-grad0`;
  const grad1Id = `${id}-grad1`;

  return (
    <svg viewBox="0 0 223 236" className="w-9 h-9" aria-hidden="true">
      <defs>
        <linearGradient id={grad0Id} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E40035" />
          <stop offset="24%" stopColor="#F60A48" />
          <stop offset="35%" stopColor="#F20755" />
          <stop offset="49%" stopColor="#DC087D" />
          <stop offset="75%" stopColor="#9717E7" />
          <stop offset="100%" stopColor="#6C00F5" />
        </linearGradient>
        <linearGradient id={grad1Id} x1="20%" y1="10%" x2="70%" y2="90%">
          <stop offset="0%" stopColor="#FF31D9" />
          <stop offset="100%" stopColor="#FF5BE1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${grad0Id})`}
        d="M222.077 39.192l-8.019 125.923L137.387 0l84.69 39.192zm-53.105 162.825l-57.933 33.056-57.934-33.056 11.783-28.556h92.301l11.783 28.556zM111.039 62.675l30.357 73.803H80.681l30.358-73.803zM7.937 165.115L0 39.192 84.69 0 7.937 165.115z"
      />
      <path
        fill={`url(#${grad1Id})`}
        d="M222.077 39.192l-8.019 125.923L137.387 0l84.69 39.192zm-53.105 162.825l-57.933 33.056-57.934-33.056 11.783-28.556h92.301l11.783 28.556zM111.039 62.675l30.357 73.803H80.681l30.358-73.803zM7.937 165.115L0 39.192 84.69 0 7.937 165.115z"
      />
    </svg>
  );
}

export function NodeJsIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-9 h-9" aria-hidden="true">
      <path
        fill="#5FA04E"
        d="M64 119.5c-1.5 0-3-.4-4.3-1.1l-13.6-8.1c-2-1.1-1-1.5-.4-1.8 2.7-.9 3.3-1.1 6.2-2.8.3-.2.7-.1 1 .1l10.4 6.2c.4.2.9.2 1.3 0l40.7-23.5c.4-.2.6-.6.6-1.1V40.5c0-.5-.2-.9-.6-1.1L64.6 15.9c-.4-.2-.9-.2-1.3 0L22.6 39.4c-.4.2-.6.7-.6 1.1v47c0 .4.2.9.6 1.1l11.2 6.4c6 3 9.7-.5 9.7-4.1V44.6c0-.7.5-1.2 1.2-1.2h5.1c.6 0 1.2.5 1.2 1.2v46.3c0 8.1-4.4 12.7-12.1 12.7-2.4 0-4.2 0-9.4-2.6l-10.7-6.1c-2.7-1.5-4.3-4.4-4.3-7.5v-47c0-3.1 1.7-6 4.3-7.5l40.7-23.5c2.6-1.5 6.1-1.5 8.7 0l40.7 23.5c2.7 1.5 4.3 4.4 4.3 7.5v47c0 3.1-1.7 6-4.3 7.5l-40.7 23.5c-1.4.8-2.9 1.1-4.4 1.1zm12.6-32.3c-17.8 0-21.5-8.2-21.5-15 0-.7.5-1.2 1.2-1.2h5.2c.6 0 1.1.4 1.2 1 .8 5.2 3.1 7.9 13.9 7.9 8.6 0 12.2-1.9 12.2-6.5 0-2.6-1-4.6-14.3-5.9-11.1-1.1-18-3.6-18-12.5 0-8.2 7-13.2 18.6-13.2 13.1 0 19.6 4.5 20.4 14.3.1.3-.1.6-.3.9-.2.2-.5.4-.8.4h-5.2c-.6 0-1.1-.4-1.2-.9-1.3-5.6-4.3-7.4-12.9-7.4-9.5 0-10.6 3.3-10.6 5.8 0 3 1.3 3.9 13.9 5.5 12.4 1.6 18.4 4 18.4 12.8 0 9-7.5 14-20.2 14z"
      />
    </svg>
  );
}

export function PhpIcon() {
  return (
    <svg viewBox="0 0 128 128" className="w-10 h-10" aria-hidden="true">
      <ellipse cx="64" cy="64" rx="60" ry="32" fill="#777BB4" />
      <path
        fill="#FFFFFF"
        d="M32.4 72.8h-5.8l4.5-23.3h10.4c4.8 0 7.7 2.4 6.9 6.9-.9 4.9-4.7 8.1-10.1 8.1h-4.4l-1.5 8.3zm2.3-12.7h3.2c2.8 0 4.5-1.2 4.9-3.6.4-2-.7-3-3.4-3h-3.4l-1.3 6.6zm19.9 12.7h-5.7l4.5-23.3h5.7l-1.2 6.2h5.5c4.6 0 6.8 2.2 6.1 6.1l-2.1 11h-5.8l2-10c.4-1.9-.2-2.7-2.2-2.7h-4.4l-2.4 12.7zm22.4 0h-5.8l4.5-23.3h10.4c4.8 0 7.7 2.4 6.9 6.9-.9 4.9-4.7 8.1-10.1 8.1h-4.4l-1.5 8.3zm2.3-12.7h3.2c2.8 0 4.5-1.2 4.9-3.6.4-2-.7-3-3.4-3h-3.4l-1.3 6.6z"
      />
    </svg>
  );
}

export function PythonIcon() {
  const id = useId();
  const blueId = `${id}-blue`;
  const yellowId = `${id}-yellow`;

  return (
    <svg viewBox="0 0 128 128" className="w-9 h-9" aria-hidden="true">
      <defs>
        <linearGradient id={blueId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#387EB8" />
          <stop offset="100%" stopColor="#366994" />
        </linearGradient>
        <linearGradient id={yellowId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE052" />
          <stop offset="100%" stopColor="#FFC331" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${blueId})`}
        d="M63.4 9.5c-27.1 0-25.4 11.7-25.4 11.7l.1 12.2h25.9v3.7H27.7S10.2 35 10.2 62.6c0 27.6 15.2 26.6 15.2 26.6h9.1V76.3s-.5-15.2 15-15.2h25.7s14.5.2 14.5-14V23.7S91.9 9.5 63.4 9.5zM49 17.8c2.6 0 4.7 2.1 4.7 4.7s-2.1 4.7-4.7 4.7-4.7-2.1-4.7-4.7 2.1-4.7 4.7-4.7z"
      />
      <path
        fill={`url(#${yellowId})`}
        d="M64.6 118.5c27.1 0 25.4-11.7 25.4-11.7l-.1-12.2H64v-3.7h36.3s17.5 2.1 17.5-25.5c0-27.6-15.2-26.6-15.2-26.6h-9.1v12.9s.5 15.2-15 15.2H52.8s-14.5-.2-14.5 14v23.4s-2.2 14.2 26.3 14.2zM79 110.2c-2.6 0-4.7-2.1-4.7-4.7s2.1-4.7 4.7-4.7 4.7 2.1 4.7 4.7-2.1 4.7-4.7 4.7z"
      />
    </svg>
  );
}

export function TailwindIcon() {
  return (
    <svg viewBox="0 0 54 33" className="w-9 h-9 text-[#06B6D4] dark:text-[#38BDF8]" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
      />
    </svg>
  );
}

export function BootstrapIcon() {
  const gradId = useId();

  return (
    <svg viewBox="0 0 118 94" className="w-9 h-9" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="10" y1="0" x2="108" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9013FE" />
          <stop offset="100%" stopColor="#6610F2" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M24.507 12.172C24.28 5.654 29.366 0 36.197 0h45.611c6.83 0 11.917 5.654 11.69 12.172-.218 6.265.066 14.377 2.11 20.99 2.05 6.633 5.51 10.824 11.17 11.363v4.95c-5.66.539-9.12 4.73-11.17 11.363-2.044 6.613-2.328 14.725-2.11 20.99.227 6.518-4.86 12.172-11.69 12.172H36.197c-6.83 0-11.916-5.654-11.69-12.172.218-6.265-.066-14.377-2.11-20.99-2.05-6.633-5.51-10.824-11.17-11.363v-4.95c5.66-.539 9.12-4.73 11.17-11.363 2.044-6.613 2.328-14.725 2.11-20.99z"
      />
      <path
        fill="#FFFFFF"
        d="M61.62 67.388c8.81 0 14.12-4.324 14.12-11.464 0-5.401-3.798-9.318-9.422-9.95v-.226c4.132-.677 7.367-4.014 7.367-8.338 0-6.133-4.85-10.141-12.248-10.141H44.784v40.12h16.836zM51.14 32.39h8.627c4.696 0 7.367 2.094 7.367 5.885 0 4.036-3.106 6.29-8.737 6.29h-7.257V32.39zm0 29.88V49.33h8.572c6.133 0 9.318 2.253 9.318 6.447 0 4.194-3.095 6.492-8.943 6.492H51.14z"
      />
    </svg>
  );
}

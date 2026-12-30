export default function DefaultAvatar({ className = '', ariaLabel = 'Default profile avatar' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={ariaLabel}
      className={`w-full h-full bg-[#7ECBA9] ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Classic two-circle silhouette (head + shoulders) */}
      <circle cx="50" cy="36" r="17" fill="#F3FAF7" />
      <circle cx="50" cy="90" r="33" fill="#F3FAF7" />
    </svg>
  );
}

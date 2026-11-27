const TONES = {
  info: "bg-sky-100 text-sky-800 border-sky-300",
  success: "bg-emerald-100 text-emerald-800 border-emerald-300",
  warning: "bg-amber-100 text-amber-800 border-amber-300",
};
export default function Badge({ variant = "info", children }) {
  return (
    <span
      className={`px-2 py-0.5 rounded text-xs font-semibold border-2 ${TONES[variant]}`}
    >
      {children}
    </span>
  );
}

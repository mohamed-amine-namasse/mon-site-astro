const STYLES = {
  primary: "bg-sky-800 text-white transition-colors border border-slate",
  secondary: "bg-white transition-colors border border-slate",
};
export default function Button({ variant = "primary", onClick, children }) {
  return (
    <button
      className={`px-3 py-2 rounded text-sm font-semibold cursor-pointer ${STYLES[variant]}`}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

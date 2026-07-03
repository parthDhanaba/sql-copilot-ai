export default function ToggleSwitch({
  checked,
  onChange,
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-14 rounded-full transition-all ${
        checked
          ? "bg-primary"
          : "bg-zinc-700"
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
          checked
            ? "left-8"
            : "left-1"
        }`}
      />
    </button>
  );
}
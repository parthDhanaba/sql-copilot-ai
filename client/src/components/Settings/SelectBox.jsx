export default function SelectBox({
  value,
  onChange,
  options,
}) {
  return (
    <select
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="
      rounded-xl
      border
      border-white/10
      bg-[#181818]
      px-4
      py-2
      text-white
      outline-none
      focus:border-primary
      "
    >
      {options.map((item) => (
        <option
          key={item}
          value={item}
        >
          {item}
        </option>
      ))}
    </select>
  );
}
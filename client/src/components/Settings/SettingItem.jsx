export default function SettingItem({
  title,
  description,
  children,
}) {
  return (
    <div className="flex items-center justify-between py-5 border-b border-white/10">

      <div>

        <h3 className="text-white font-medium">
          {title}
        </h3>

        <p className="text-sm text-zinc-500 mt-1">
          {description}
        </p>

      </div>

      {children}

    </div>
  );
}
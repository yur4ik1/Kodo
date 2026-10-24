import Icon from "./Icon";

const SIZES = {
  md: { bar: "h-8 gap-1.5 px-3", dot: "size-2.5", label: "text-[11px]" },
  lg: { bar: "h-9 gap-[7px] px-3.5", dot: "size-[11px]", label: "gap-1.5 text-[12px]" },
};

const LIGHTS = ["bg-[#ff5f57]", "bg-[#febc2e]", "bg-[#28c840]"];

/* Dark window chrome above a site screenshot, matching the code windows:
   traffic lights + the domain. */
export default function BrowserBar({
  label,
  size = "md",
  external = false,
}: {
  label: string;
  size?: keyof typeof SIZES;
  external?: boolean;
}) {
  const s = SIZES[size];
  return (
    <div className={`flex items-center border-b border-white/[.06] bg-[#1c2040] ${s.bar}`}>
      {LIGHTS.map((c) => (
        <span key={c} className={`rounded-full ${s.dot} ${c}`} />
      ))}
      <span className={`ml-auto inline-flex items-center text-[#a3a8cf] ${s.label}`}>
        {label}
        {external && <Icon name="arrow-up-right" className="size-3" />}
      </span>
    </div>
  );
}
